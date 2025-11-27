import React from 'react';
import { OptimizationSummary, LoadingState } from '../types';
import { Store, TrendingDown, DollarSign, MapPin, AlertCircle, ShoppingCart } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

interface ResultsViewProps {
  status: LoadingState;
  results: OptimizationSummary | null;
  onReset: () => void;
}

const COLORS = ['#f59e0b', '#3b82f6', '#10b981', '#ef4444', '#8b5cf6'];

export const ResultsView: React.FC<ResultsViewProps> = ({ status, results, onReset }) => {
  if (status === LoadingState.IDLE) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400 bg-slate-50/50 rounded-xl border-2 border-dashed border-slate-200">
        <ShoppingCart size={48} className="mb-4 text-slate-300" />
        <h3 className="text-lg font-medium text-slate-600">Aguardando orçamento</h3>
        <p className="max-w-xs mt-2">Adicione materiais e defina sua localização para encontrar os melhores preços.</p>
      </div>
    );
  }

  if (status === LoadingState.ERROR) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-red-50 rounded-xl border border-red-100">
        <AlertCircle size={48} className="mb-4 text-red-500" />
        <h3 className="text-lg font-medium text-red-700">Ocorreu um erro</h3>
        <p className="max-w-xs mt-2 text-red-600">Não conseguimos processar sua solicitação. Por favor, tente novamente.</p>
        <button onClick={onReset} className="mt-4 text-red-700 underline font-medium">Tentar novamente</button>
      </div>
    );
  }

  if (!results) return null;

  const chartData = results.storeBreakdown.map(store => ({
    name: store.storeName,
    value: store.totalSpend
  }));

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
          <TrendingDown className="text-amber-400" />
          Resultado da Otimização
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
            <p className="text-xs text-slate-300 uppercase tracking-wider">Total Estimado</p>
            <p className="text-2xl font-bold text-white flex items-center">
              <DollarSign size={20} className="text-amber-400" />
              {results.totalEstimatedCost.toLocaleString()}
            </p>
          </div>
          <div className="bg-amber-500/20 p-3 rounded-lg backdrop-blur-sm border border-amber-500/30">
            <p className="text-xs text-amber-200 uppercase tracking-wider">Economia Potencial</p>
            <p className="text-2xl font-bold text-amber-400 flex items-center">
              <DollarSign size={20} />
              {results.potentialSavings.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Chart Section */}
        <div className="h-64 w-full">
            <h3 className="text-sm font-semibold text-slate-700 mb-2">Distribuição de Gastos por Loja</h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
        </div>

        {/* Detailed Breakdown */}
        <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
                <Store size={18} className="text-slate-500" />
                Recomendações de Compra
            </h3>
            <div className="space-y-4">
                {results.recommendations.map((item, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h4 className="font-bold text-slate-800 text-lg">{item.itemName}</h4>
                                <p className="text-sm text-slate-500">Qtd: {item.quantity}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-slate-900 text-lg">${item.totalPrice.toLocaleString()}</p>
                                <p className="text-xs text-slate-400">${item.unitPrice.toLocaleString()} / u</p>
                            </div>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-3 mt-3 pt-3 border-t border-slate-200">
                             <div className="flex-1 flex items-start gap-2">
                                <Store size={16} className="text-amber-600 mt-1 shrink-0" />
                                <div>
                                    <p className="text-sm font-bold text-slate-800">{item.bestStore}</p>
                                    <p className="text-xs text-slate-500 flex items-center gap-1">
                                        <MapPin size={10} />
                                        {item.storeAddress || "Localização na região"}
                                    </p>
                                </div>
                             </div>
                             <div className="flex-1">
                                <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                                    {item.savingsMessage}
                                </span>
                             </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};