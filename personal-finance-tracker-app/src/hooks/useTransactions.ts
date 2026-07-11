import { useEffect, useMemo, useState } from "react";
import { v4 as uuid } from "uuid";
import type { Transaction } from "../types";
import { buildSeedTransactions } from "../data/seed";

const STORAGE_KEY = "orcamento-app-transactions";

function loadInitial(): Transaction[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Transaction[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore parse errors and fall back to seed data
  }
  return buildSeedTransactions();
}

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(loadInitial);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (data: Omit<Transaction, "id">) => {
    setTransactions((prev) => [{ ...data, id: uuid() }, ...prev]);
  };

  const updateTransaction = (id: string, data: Omit<Transaction, "id">) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...data, id } : t)));
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const clearAll = () => {
    setTransactions([]);
  };

  const restoreSeed = () => {
    setTransactions(buildSeedTransactions());
  };

  const sorted = useMemo(
    () => [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1)),
    [transactions],
  );

  return {
    transactions: sorted,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    clearAll,
    restoreSeed,
  };
}
