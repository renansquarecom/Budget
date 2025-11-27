import React from 'react';
import { Hammer, HardHat } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-900 text-white py-4 px-6 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500 p-2 rounded-lg">
            <HardHat size={24} className="text-slate-900" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Budget</h1>
            <p className="text-xs text-slate-400">Otimizador de Materiais</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 text-sm text-slate-300">
          <Hammer size={16} className="text-amber-500" />
          <span>Construa com inteligência</span>
        </div>
      </div>
    </header>
  );
};