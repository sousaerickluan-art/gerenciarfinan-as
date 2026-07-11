import { useMemo, useState } from "react";
import { LayoutDashboard, ListChecks } from "lucide-react";
import { Header } from "./components/Header";
import { SummaryCards } from "./components/SummaryCards";
import { Filters } from "./components/Filters";
import { TransactionForm } from "./components/TransactionForm";
import { TransactionTable } from "./components/TransactionTable";
import { CategoryPieChart } from "./components/charts/CategoryPieChart";
import { MonthlyBarChart } from "./components/charts/MonthlyBarChart";
import { BalanceLineChart } from "./components/charts/BalanceLineChart";
import { useTransactions } from "./hooks/useTransactions";
import { exportToExcel, exportToPDF } from "./utils/exporters";
import type { FiltersState, Transaction } from "./types";
import { getCategoryInfo } from "./data/categories";

const DEFAULT_FILTERS: FiltersState = {
  type: "todos",
  category: "todas",
  startDate: "",
  endDate: "",
  search: "",
};

export default function App() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useTransactions();
  const [filters, setFilters] = useState<FiltersState>(DEFAULT_FILTERS);
  const [tab, setTab] = useState<"dashboard" | "transacoes">("dashboard");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      if (filters.type !== "todos" && t.type !== filters.type) return false;
      if (filters.category !== "todas" && t.category !== filters.category) return false;
      if (filters.startDate && t.date < filters.startDate) return false;
      if (filters.endDate && t.date > filters.endDate) return false;
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const label = getCategoryInfo(t.type, t.category).label.toLowerCase();
        if (!t.description.toLowerCase().includes(query) && !label.includes(query)) return false;
      }
      return true;
    });
  }, [transactions, filters]);

  const totalReceitas = filteredTransactions
    .filter((t) => t.type === "receita")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalDespesas = filteredTransactions
    .filter((t) => t.type === "despesa")
    .reduce((sum, t) => sum + t.amount, 0);

  const openNew = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (transaction: Transaction) => {
    setEditing(transaction);
    setFormOpen(true);
  };

  const handleSave = (data: Omit<Transaction, "id">) => {
    if (editing) {
      updateTransaction(editing.id, data);
    } else {
      addTransaction(data);
    }
    setFormOpen(false);
    setEditing(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir esta transação?")) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <Header
        onAdd={openNew}
        onExportExcel={() => exportToExcel(filteredTransactions)}
        onExportPDF={() => exportToPDF(filteredTransactions)}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SummaryCards totalReceitas={totalReceitas} totalDespesas={totalDespesas} />

        <Filters filters={filters} onChange={setFilters} onReset={() => setFilters(DEFAULT_FILTERS)} />

        <div className="flex gap-1 rounded-xl bg-slate-100 p-1 sm:w-fit">
          <button
            onClick={() => setTab("dashboard")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === "dashboard" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            Painel
          </button>
          <button
            onClick={() => setTab("transacoes")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === "transacoes" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <ListChecks className="h-4 w-4" />
            Transações ({filteredTransactions.length})
          </button>
        </div>

        {tab === "dashboard" ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <MonthlyBarChart transactions={filteredTransactions} />
              <BalanceLineChart transactions={filteredTransactions} />
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <CategoryPieChart transactions={filteredTransactions} type="despesa" />
              <CategoryPieChart transactions={filteredTransactions} type="receita" />
            </div>
          </div>
        ) : (
          <TransactionTable transactions={filteredTransactions} onEdit={openEdit} onDelete={handleDelete} />
        )}
      </main>

      {formOpen && (
        <TransactionForm
          initial={editing}
          onClose={() => {
            setFormOpen(false);
            setEditing(null);
          }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
