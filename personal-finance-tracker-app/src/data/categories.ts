import type { CategoryInfo, TransactionType } from "../types";

export const INCOME_CATEGORIES: Record<string, CategoryInfo> = {
  salario: { label: "Salário", color: "#22c55e" },
  freelance: { label: "Freelance", color: "#06b6d4" },
  investimentos: { label: "Investimentos", color: "#6366f1" },
  vendas: { label: "Vendas", color: "#eab308" },
  presente: { label: "Presente", color: "#f472b6" },
  outros_receita: { label: "Outros", color: "#94a3b8" },
};

export const EXPENSE_CATEGORIES: Record<string, CategoryInfo> = {
  moradia: { label: "Moradia", color: "#f97316" },
  alimentacao: { label: "Alimentação", color: "#ef4444" },
  transporte: { label: "Transporte", color: "#3b82f6" },
  saude: { label: "Saúde", color: "#ec4899" },
  educacao: { label: "Educação", color: "#8b5cf6" },
  lazer: { label: "Lazer", color: "#14b8a6" },
  compras: { label: "Compras", color: "#f59e0b" },
  contas: { label: "Contas", color: "#64748b" },
  assinaturas: { label: "Assinaturas", color: "#a855f7" },
  outros_despesa: { label: "Outros", color: "#78716c" },
};

export function getCategories(type: TransactionType): Record<string, CategoryInfo> {
  return type === "receita" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
}

export function getCategoryInfo(type: TransactionType, key: string): CategoryInfo {
  const categories = getCategories(type);
  return categories[key] ?? { label: key, color: "#94a3b8" };
}

export function getAllCategories(): Record<string, CategoryInfo> {
  return { ...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES };
}
