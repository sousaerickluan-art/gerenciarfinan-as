import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Transaction, TransactionType } from "../types";
import { getCategories } from "../data/categories";
import { format } from "date-fns";

interface TransactionFormProps {
  initial?: Transaction | null;
  onClose: () => void;
  onSave: (data: Omit<Transaction, "id">) => void;
}

const emptyForm = {
  type: "despesa" as TransactionType,
  description: "",
  category: "alimentacao",
  amount: "",
  date: format(new Date(), "yyyy-MM-dd"),
  notes: "",
};

export function TransactionForm({ initial, onClose, onSave }: TransactionFormProps) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initial) {
      setForm({
        type: initial.type,
        description: initial.description,
        category: initial.category,
        amount: String(initial.amount),
        date: initial.date,
        notes: initial.notes ?? "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [initial]);

  const categories = getCategories(form.type);

  const handleTypeChange = (type: TransactionType) => {
    const firstCategory = Object.keys(getCategories(type))[0];
    setForm((prev) => ({ ...prev, type, category: firstCategory }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountValue = Number(form.amount.toString().replace(",", "."));
    if (!form.description.trim()) {
      setError("Informe uma descrição.");
      return;
    }
    if (!amountValue || amountValue <= 0) {
      setError("Informe um valor válido maior que zero.");
      return;
    }
    if (!form.date) {
      setError("Informe uma data.");
      return;
    }
    onSave({
      type: form.type,
      description: form.description.trim(),
      category: form.category,
      amount: amountValue,
      date: form.date,
      notes: form.notes.trim() || undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {initial ? "Editar transação" : "Nova transação"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleTypeChange("receita")}
              className={`rounded-xl border-2 px-3 py-2.5 text-sm font-semibold transition ${
                form.type === "receita"
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                  : "border-slate-200 text-slate-500 hover:border-slate-300"
              }`}
            >
              Receita
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange("despesa")}
              className={`rounded-xl border-2 px-3 py-2.5 text-sm font-semibold transition ${
                form.type === "despesa"
                  ? "border-rose-500 bg-rose-50 text-rose-700"
                  : "border-slate-200 text-slate-500 hover:border-slate-300"
              }`}
            >
              Despesa
            </button>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Descrição</label>
            <input
              type="text"
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Ex: Salário, Supermercado..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Valor (R$)</label>
              <input
                type="text"
                inputMode="decimal"
                value={form.amount}
                onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
                placeholder="0,00"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Data</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Categoria</label>
            <select
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            >
              {Object.entries(categories).map(([key, info]) => (
                <option key={key} value={key}>
                  {info.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Observações (opcional)</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
              rows={2}
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {error && <p className="text-sm font-medium text-rose-600">{error}</p>}

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:brightness-110"
            >
              {initial ? "Salvar alterações" : "Adicionar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
