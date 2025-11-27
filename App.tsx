import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ResultsView } from './components/ResultsView';
import { BudgetItem, OptimizationSummary, LoadingState } from './types';
import { analyzeBudget } from './services/geminiService';

const App: React.FC = () => {
  const [items, setItems] = useState<BudgetItem[]>([]);
  const [location, setLocation] = useState<string>('');
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);
  const [results, setResults] = useState<OptimizationSummary | null>(null);

  const handleAnalyze = async () => {
    if (items.length === 0 || !location) return;

    setStatus(LoadingState.LOADING);
    setResults(null);

    try {
      const data = await analyzeBudget(items, location);
      setResults(data);
      setStatus(LoadingState.SUCCESS);
    } catch (error) {
      console.error(error);
      setStatus(LoadingState.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(LoadingState.IDLE);
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      <Header />
      
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input */}
        <div className="lg:col-span-5 h-full">
          <InputForm 
            items={items}
            setItems={setItems}
            location={location}
            setLocation={setLocation}
            onAnalyze={handleAnalyze}
            isLoading={status === LoadingState.LOADING}
          />
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-7 h-[600px] lg:h-auto min-h-[500px]">
          <ResultsView 
            status={status}
            results={results}
            onReset={handleReset}
          />
        </div>
      </main>

      {/* Disclaimer */}
      <footer className="p-4 text-center text-slate-400 text-xs">
        <p>Os preços e a disponibilidade são estimativas geradas por IA com base no mercado local e podem variar nas lojas físicas reais.</p>
      </footer>
    </div>
  );
};

export default App;