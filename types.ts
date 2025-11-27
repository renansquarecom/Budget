export interface BudgetItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

export interface OptimizationItem {
  itemName: string;
  quantity: number;
  bestStore: string;
  unitPrice: number;
  totalPrice: number;
  savingsMessage: string;
  storeAddress?: string; // Simulated address
}

export interface OptimizationSummary {
  totalEstimatedCost: number;
  potentialSavings: number;
  storeBreakdown: {
    storeName: string;
    itemCount: number;
    totalSpend: number;
  }[];
  recommendations: OptimizationItem[];
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}