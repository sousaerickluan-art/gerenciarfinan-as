import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { Transaction, TransactionType } from "../../types";
import { getCategoryInfo } from "../../data/categories";
import { formatCurrency } from "../../utils/format";
import { PieChart as PieIcon } from "lucide-react";

interface CategoryPieChartProps {
  transactions: Transaction[];
  type: TransactionType;
}

export function CategoryPieChart({ transactions, type }: CategoryPieChartProps) {
  const filtered = transactions.filter((t) => t.type === type);
  const totals = new Map<string, number>();
  filtered.forEach((t) => {
    totals.set(t.category, (totals.get(t.category) ?? 0) + t.amount);
  });

  const data = Array.from(totals.entries())
    .map(([category, value]) => ({
      name: getCategoryInfo(type, category).label,
      value,
      color: getCategoryInfo(type, category).color,
    }))
    .sort((a, b) => b.value - a.value);

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-1 flex items-center gap-2">
        <PieIcon className={`h-4 w-4 ${type === "receita" ? "text-emerald-600" : "text-rose-600"}`} />
        <h3 className="text-sm font-semibold text-slate-700">
          {type === "receita" ? "Receitas por categoria" : "Despesas por categoria"}
        </h3>
      </div>
      {data.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-sm text-slate-400">Sem dados no período</div>
      ) : (
        <div className="flex flex-col items-center sm:flex-row">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={2}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="white" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip
                formatter={((value: number) => formatCurrency(Number(value ?? 0))) as (value: unknown) => string}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
      {data.length > 0 && (
        <div className="mt-2 max-h-36 space-y-1.5 overflow-y-auto pr-1">
          {data.map((entry) => (
            <div key={entry.name} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                <span className="text-slate-600">{entry.name}</span>
              </div>
              <div className="flex items-center gap-2 font-medium text-slate-700">
                <span>{formatCurrency(entry.value)}</span>
                <span className="w-10 text-right text-slate-400">
                  {total > 0 ? ((entry.value / total) * 100).toFixed(0) : 0}%
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
