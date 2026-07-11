import { v4 as uuid } from "uuid";
import { format, subMonths } from "date-fns";
import type { Transaction } from "../types";

function d(monthsAgo: number, day: number) {
  const date = subMonths(new Date(), monthsAgo);
  date.setDate(day);
  return format(date, "yyyy-MM-dd");
}

export function buildSeedTransactions(): Transaction[] {
  const items: Omit<Transaction, "id">[] = [
    // 3 months ago
    { type: "receita", description: "Salário mensal", category: "salario", amount: 5200, date: d(3, 5) },
    { type: "receita", description: "Projeto freelance", category: "freelance", amount: 850, date: d(3, 12) },
    { type: "despesa", description: "Aluguel", category: "moradia", amount: 1500, date: d(3, 6) },
    { type: "despesa", description: "Supermercado", category: "alimentacao", amount: 680, date: d(3, 10) },
    { type: "despesa", description: "Combustível", category: "transporte", amount: 320, date: d(3, 15) },
    { type: "despesa", description: "Academia", category: "saude", amount: 120, date: d(3, 8) },
    { type: "despesa", description: "Cinema", category: "lazer", amount: 90, date: d(3, 20) },
    // 2 months ago
    { type: "receita", description: "Salário mensal", category: "salario", amount: 5200, date: d(2, 5) },
    { type: "receita", description: "Dividendos", category: "investimentos", amount: 210, date: d(2, 18) },
    { type: "despesa", description: "Aluguel", category: "moradia", amount: 1500, date: d(2, 6) },
    { type: "despesa", description: "Supermercado", category: "alimentacao", amount: 720, date: d(2, 9) },
    { type: "despesa", description: "Plano de saúde", category: "saude", amount: 380, date: d(2, 11) },
    { type: "despesa", description: "Curso online", category: "educacao", amount: 199, date: d(2, 14) },
    { type: "despesa", description: "Netflix + Spotify", category: "assinaturas", amount: 65, date: d(2, 2) },
    { type: "despesa", description: "Uber", category: "transporte", amount: 140, date: d(2, 22) },
    // 1 month ago
    { type: "receita", description: "Salário mensal", category: "salario", amount: 5350, date: d(1, 5) },
    { type: "receita", description: "Venda de produto usado", category: "vendas", amount: 300, date: d(1, 16) },
    { type: "despesa", description: "Aluguel", category: "moradia", amount: 1500, date: d(1, 6) },
    { type: "despesa", description: "Supermercado", category: "alimentacao", amount: 650, date: d(1, 9) },
    { type: "despesa", description: "Roupas novas", category: "compras", amount: 280, date: d(1, 19) },
    { type: "despesa", description: "Conta de luz", category: "contas", amount: 210, date: d(1, 7) },
    { type: "despesa", description: "Conta de água", category: "contas", amount: 90, date: d(1, 7) },
    { type: "despesa", description: "Restaurante", category: "lazer", amount: 150, date: d(1, 24) },
    // current month
    { type: "receita", description: "Salário mensal", category: "salario", amount: 5350, date: d(0, 5) },
    { type: "receita", description: "Projeto freelance", category: "freelance", amount: 1100, date: d(0, 10) },
    { type: "despesa", description: "Aluguel", category: "moradia", amount: 1550, date: d(0, 6) },
    { type: "despesa", description: "Supermercado", category: "alimentacao", amount: 410, date: d(0, 8) },
    { type: "despesa", description: "Combustível", category: "transporte", amount: 260, date: d(0, 12) },
    { type: "despesa", description: "Assinaturas", category: "assinaturas", amount: 65, date: d(0, 2) },
  ];

  return items.map((item) => ({ ...item, id: uuid() }));
}
