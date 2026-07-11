import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Transaction } from "../../types";
import { formatCurrency, formatMonthLabel } from "../../utils/format";
import { TrendingUp } from "lucide-react";

interface BalanceLineChartProps {
  transactions: Transaction[];
}

export function BalanceLineChart({ transactions }: BalanceLineChartProps) {
  const monthMap = new Map<string, number>();

  transactions.forEach((t) => {
    const monthKey = t.date.slice(0, 7);
    const delta = t.type === "receita" ? t.amount : -t.amount;
    monthMap.set(monthKey, (monthMap.get(monthKey) ?? 0) + delta);
  });

  let running = 0;
  const data = Array.from(monthMap.entries())
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([month, delta]) => {
      running += delta;
      return { month: formatMonthLabel(month), Saldo: Math.round(running * 100) / 100 };
    });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <TrendingUp className="h-4 w-4 text-violet-600" />
        <h3 className="text-sm font-semibold text-slate-700">Evolução do saldo acumulado</h3>
      </div>
      {data.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-sm text-slate-400">Sem dados no período</div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="saldoGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `R$${Math.round(value / 1000)}k`}
            />
            <Tooltip formatter={((value: number) => formatCurrency(Number(value))) as (value: unknown) => string} />
            <Area type="monotone" dataKey="Saldo" stroke="#6366f1" strokeWidth={2.5} fill="url(#saldoGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
