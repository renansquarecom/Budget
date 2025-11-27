import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BudgetItem, OptimizationSummary } from "../types";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    totalEstimatedCost: { type: Type.NUMBER, description: "Custo total se comprado nas lojas recomendadas" },
    potentialSavings: { type: Type.NUMBER, description: "Economia estimada comparada ao preço médio de mercado" },
    storeBreakdown: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          storeName: { type: Type.STRING },
          itemCount: { type: Type.NUMBER },
          totalSpend: { type: Type.NUMBER },
        }
      }
    },
    recommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          itemName: { type: Type.STRING },
          quantity: { type: Type.NUMBER },
          bestStore: { type: Type.STRING, description: "Nome da loja com o melhor preço" },
          unitPrice: { type: Type.NUMBER, description: "Preço por unidade na moeda local" },
          totalPrice: { type: Type.NUMBER },
          savingsMessage: { type: Type.STRING, description: "Breve motivo do porquê é bom (ex: '15% mais barato aqui')" },
          storeAddress: { type: Type.STRING, description: "Rua aproximada ou área da loja" }
        }
      }
    }
  }
};

export const analyzeBudget = async (items: BudgetItem[], location: string): Promise<OptimizationSummary> => {
  if (!items.length) throw new Error("A lista está vazia");

  const itemsString = items.map(i => `- ${i.quantity} ${i.unit} de ${i.name}`).join('\n');

  const prompt = `
    Atue como um especialista em estimativa de custos de construção local em ${location}.
    Tenho a seguinte lista de materiais:
    ${itemsString}

    Sua tarefa é simular uma pesquisa de preços em lojas de ferragens, armazéns de materiais e home centers (ex: Leroy Merlin, Telhanorte, C&C, lojas locais famosas) na região de "${location}".

    Para CADA item, determine qual loja provavelmente oferece o melhor preço.
    Gere uma estimativa realista de preços na moeda local.
    Calcule o total e a economia potencial se eu comprar nesses locais recomendados em vez do preço médio de mercado.
    
    Retorne os dados estritamente em JSON e todos os textos em Português.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2, // Low temperature for consistent, realistic data
      }
    });

    const text = response.text;
    if (!text) throw new Error("Nenhuma resposta recebida do modelo.");
    
    return JSON.parse(text) as OptimizationSummary;
  } catch (error) {
    console.error("Error analyzing budget:", error);
    throw error;
  }
};