import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { Transaction } from "../types";
import { formatCurrency, formatDate } from "./format";
import { getCategoryInfo } from "../data/categories";

function rows(transactions: Transaction[]) {
  return transactions.map((t) => ({
    Data: formatDate(t.date),
    Tipo: t.type === "receita" ? "Receita" : "Despesa",
    Categoria: getCategoryInfo(t.type, t.category).label,
    Descrição: t.description,
    Valor: t.amount,
  }));
}

export function exportToExcel(transactions: Transaction[], filename = "orcamento") {
  const data = rows(transactions);
  const worksheet = XLSX.utils.json_to_sheet(data);
  worksheet["!cols"] = [{ wch: 12 }, { wch: 10 }, { wch: 16 }, { wch: 32 }, { wch: 14 }];

  const totalReceitas = transactions.filter((t) => t.type === "receita").reduce((s, t) => s + t.amount, 0);
  const totalDespesas = transactions.filter((t) => t.type === "despesa").reduce((s, t) => s + t.amount, 0);

  XLSX.utils.sheet_add_aoa(
    worksheet,
    [[], ["Total Receitas", totalReceitas], ["Total Despesas", totalDespesas], ["Saldo", totalReceitas - totalDespesas]],
    { origin: -1 },
  );

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Transações");
  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

export function exportToPDF(transactions: Transaction[], filename = "orcamento") {
  const doc = new jsPDF();
  const totalReceitas = transactions.filter((t) => t.type === "receita").reduce((s, t) => s + t.amount, 0);
  const totalDespesas = transactions.filter((t) => t.type === "despesa").reduce((s, t) => s + t.amount, 0);
  const saldo = totalReceitas - totalDespesas;

  doc.setFontSize(18);
  doc.setTextColor(30, 41, 59);
  doc.text("Relatório de Orçamento", 14, 18);

  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text(`Gerado em ${new Date().toLocaleDateString("pt-BR")}`, 14, 25);

  doc.setFontSize(11);
  doc.setTextColor(22, 163, 74);
  doc.text(`Receitas: ${formatCurrency(totalReceitas)}`, 14, 34);
  doc.setTextColor(220, 38, 38);
  doc.text(`Despesas: ${formatCurrency(totalDespesas)}`, 80, 34);
  doc.setTextColor(saldo >= 0 ? 22 : 220, saldo >= 0 ? 163 : 38, saldo >= 0 ? 74 : 38);
  doc.text(`Saldo: ${formatCurrency(saldo)}`, 145, 34);

  autoTable(doc, {
    startY: 40,
    head: [["Data", "Tipo", "Categoria", "Descrição", "Valor"]],
    body: transactions.map((t) => [
      formatDate(t.date),
      t.type === "receita" ? "Receita" : "Despesa",
      getCategoryInfo(t.type, t.category).label,
      t.description,
      formatCurrency(t.amount),
    ]),
    headStyles: { fillColor: [79, 70, 229] },
    styles: { fontSize: 9 },
    columnStyles: { 4: { halign: "right" } },
  });

  doc.save(`${filename}.pdf`);
}
