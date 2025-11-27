import React, { useState } from 'react';
import { Plus, Trash2, Search, MapPin } from 'lucide-react';
import { BudgetItem } from '../types';

interface InputFormProps {
  items: BudgetItem[];
  setItems: React.Dispatch<React.SetStateAction<BudgetItem[]>>;
  location: string;
  setLocation: (loc: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ 
  items, setItems, location, setLocation, onAnalyze, isLoading 
}) => {
  const [newItemName, setNewItemName] = useState('');
  const [newItemQuantity, setNewItemQuantity] = useState<number>(1);
  const [newItemUnit, setNewItemUnit] = useState('unid');

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    const newItem: BudgetItem = {
      id: crypto.randomUUID(),
      name: newItemName,
      quantity: newItemQuantity,
      unit: newItemUnit,
    };

    setItems([...items, newItem]);
    setNewItemName('');
    setNewItemQuantity(1);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden h-full flex flex-col">
      <div className="p-6 bg-slate-50 border-b border-slate-200">
        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          1. Sua Lista de Materiais
        </h2>
        <p className="text-sm text-slate-500 mt-1">Informe o que você precisa e onde.</p>
      </div>

      <div className="p-6 flex-1 flex flex-col gap-6 overflow-y-auto">
        {/* Location Input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Localização do Projeto</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Ex: São Paulo, Centro"
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>

        {/* Add Item Form */}
        <form onSubmit={addItem} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Adicionar Material</label>
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-6 sm:col-span-6">
              <input
                type="text"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                placeholder="Ex: Cimento"
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-amber-500 focus:border-amber-500 outline-none"
              />
            </div>
            <div className="col-span-3 sm:col-span-3">
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={newItemQuantity}
                onChange={(e) => setNewItemQuantity(parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-amber-500 focus:border-amber-500 outline-none"
              />
            </div>
            <div className="col-span-3 sm:col-span-3">
              <select
                value={newItemUnit}
                onChange={(e) => setNewItemUnit(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-amber-500 focus:border-amber-500 outline-none bg-white"
              >
                <option value="unid">Unid</option>
                <option value="kg">Kg</option>
                <option value="m">m</option>
                <option value="m²">m²</option>
                <option value="m³">m³</option>
                <option value="saco">Saco</option>
                <option value="litro">Litro</option>
              </select>
            </div>
            <div className="col-span-12 mt-2">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white py-2 rounded-md text-sm font-medium transition-colors"
              >
                <Plus size={16} /> Adicionar à lista
              </button>
            </div>
          </div>
        </form>

        {/* List */}
        <div className="flex-1">
          <h3 className="text-sm font-medium text-slate-700 mb-3">Itens ({items.length})</h3>
          {items.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-lg">
              Sua lista está vazia
            </div>
          ) : (
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item.id} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-lg shadow-sm hover:border-amber-200 transition-colors">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-slate-800">{item.quantity} {item.unit}</span>
                    <span className="text-slate-600">{item.name}</span>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-slate-400 hover:text-red-500 p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="p-6 border-t border-slate-200 bg-white">
        <button
          onClick={onAnalyze}
          disabled={items.length === 0 || !location.trim() || isLoading}
          className={`w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-white font-bold text-lg shadow-lg transition-all transform active:scale-95 ${
            items.length === 0 || !location.trim() || isLoading
              ? 'bg-slate-300 cursor-not-allowed shadow-none'
              : 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 hover:shadow-xl'
          }`}
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Analisando Preços...
            </>
          ) : (
            <>
              <Search size={20} />
              Buscar Melhores Preços
            </>
          )}
        </button>
      </div>
    </div>
  );
};