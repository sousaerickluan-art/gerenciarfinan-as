import { ArrowUpCircle, ArrowDownCircle, PiggyBank, Percent } from "lucide-react";
import { formatCurrency } from "../utils/format";

interface SummaryCardsProps {
  totalReceitas: number;
  totalDespesas: number;
}

export function SummaryCards({ totalReceitas, totalDespesas }: SummaryCardsProps) {
  const saldo = totalReceitas - totalDespesas;
  const taxaEconomia = totalReceitas > 0 ? (saldo / totalReceitas) * 100 : 0;

  const cards = [
    {
      label: "Total de Receitas",
      value: formatCurrency(totalReceitas),
      icon: ArrowUpCircle,
      accent: "text-emerald-600 bg-emerald-50",
    },
    {
      label: "Total de Despesas",
      value: formatCurrency(totalDespesas),
      icon: ArrowDownCircle,
      accent: "text-rose-600 bg-rose-50",
    },
    {
      label: "Saldo do Período",
      value: formatCurrency(saldo),
      icon: PiggyBank,
      accent: saldo >= 0 ? "text-indigo-600 bg-indigo-50" : "text-orange-600 bg-orange-50",
    },
    {
      label: "Taxa de Economia",
      value: `${taxaEconomia.toFixed(1)}%`,
      icon: Percent,
      accent: "text-violet-600 bg-violet-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{card.label}</p>
            <p className="mt-1.5 text-xl font-bold text-slate-900">{card.value}</p>
          </div>
          <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.accent}`}>
            <card.icon className="h-5 w-5" />
          </div>
        </div>
      ))}
    </div>
  );
}
