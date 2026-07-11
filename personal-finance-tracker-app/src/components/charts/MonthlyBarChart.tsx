import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Transaction } from "../../types";
import { formatCurrency, formatMonthLabel } from "../../utils/format";
import { BarChart3 } from "lucide-react";

interface MonthlyBarChartProps {
  transactions: Transaction[];
}

export function MonthlyBarChart({ transactions }: MonthlyBarChartProps) {
  const monthMap = new Map<string, { receitas: number; despesas: number }>();

  transactions.forEach((t) => {
    const monthKey = t.date.slice(0, 7);
    const entry = monthMap.get(monthKey) ?? { receitas: 0, despesas: 0 };
    if (t.type === "receita") entry.receitas += t.amount;
    else entry.despesas += t.amount;
    monthMap.set(monthKey, entry);
  });

  const data = Array.from(monthMap.entries())
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([month, values]) => ({
      month: formatMonthLabel(month),
      Receitas: Math.round(values.receitas * 100) / 100,
      Despesas: Math.round(values.despesas * 100) / 100,
    }));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <BarChart3 className="h-4 w-4 text-indigo-600" />
        <h3 className="text-sm font-semibold text-slate-700">Receitas vs Despesas por mês</h3>
      </div>
      {data.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-sm text-slate-400">Sem dados no período</div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} barGap={6}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `R$${Math.round(value / 1000)}k`}
            />
            <Tooltip formatter={((value: number) => formatCurrency(Number(value))) as (value: unknown) => string} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="Receitas" fill="#22c55e" radius={[6, 6, 0, 0]} maxBarSize={32} />
            <Bar dataKey="Despesas" fill="#f43f5e" radius={[6, 6, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
