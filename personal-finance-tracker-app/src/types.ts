export type TransactionType = "receita" | "despesa";

export interface Transaction {
  id: string;
  type: TransactionType;
  description: string;
  category: string;
  amount: number;
  date: string; // ISO string yyyy-MM-dd
  notes?: string;
}

export interface CategoryInfo {
  label: string;
  color: string;
}

export interface FiltersState {
  type: "todos" | TransactionType;
  category: string;
  startDate: string;
  endDate: string;
  search: string;
}
