import { Pencil, Trash2, Inbox } from "lucide-react";
import type { Transaction } from "../types";
import { formatCurrency, formatDate } from "../utils/format";
import { getCategoryInfo } from "../data/categories";

interface TransactionTableProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

export function TransactionTable({ transactions, onEdit, onDelete }: TransactionTableProps) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
        <Inbox className="mb-3 h-10 w-10 text-slate-300" />
        <p className="font-medium text-slate-500">Nenhuma transação encontrada</p>
        <p className="text-sm text-slate-400">Ajuste os filtros ou adicione uma nova transação.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <th className="px-4 py-3 font-semibold">Data</th>
              <th className="px-4 py-3 font-semibold">Descrição</th>
              <th className="px-4 py-3 font-semibold">Categoria</th>
              <th className="px-4 py-3 font-semibold">Tipo</th>
              <th className="px-4 py-3 text-right font-semibold">Valor</th>
              <th className="px-4 py-3 text-right font-semibold">Ações</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => {
              const category = getCategoryInfo(t.type, t.category);
              return (
                <tr key={t.id} className="border-b border-slate-50 transition hover:bg-slate-50/70 last:border-0">
                  <td className="whitespace-nowrap px-4 py-3 text-slate-500">{formatDate(t.date)}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">
                    {t.description}
                    {t.notes && <p className="text-xs font-normal text-slate-400">{t.notes}</p>}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
                      style={{ backgroundColor: `${category.color}1a`, color: category.color }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: category.color }} />
                      {category.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        t.type === "receita" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      {t.type === "receita" ? "Receita" : "Despesa"}
                    </span>
                  </td>
                  <td
                    className={`whitespace-nowrap px-4 py-3 text-right font-semibold ${
                      t.type === "receita" ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {t.type === "receita" ? "+" : "-"} {formatCurrency(t.amount)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onEdit(t)}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
                        aria-label="Editar"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(t.id)}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                        aria-label="Excluir"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
