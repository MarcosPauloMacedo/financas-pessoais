"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableCaption,
} from "@/components/ui/table";
import { Pencil, Trash2 } from "lucide-react";
import type { Transaction } from "@/interfaces/transaction";

interface TransactionTableProps {
  transactions: Transaction[];
  onEdit?: (transaction: Transaction) => void;
  onDelete?: (transaction: Transaction) => void;
}

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const formatTypeVariant = (type: string) => {
  return type === "income" ? "default" : "destructive";
};

const formatNatureVariant = (nature: string) => {
  return nature === "fixed" ? "secondary" : "outline";
};

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(date));
};

export function TransactionTable({
  transactions,
  onDelete,
  onEdit,
}: TransactionTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Data</TableHead>
          <TableHead>Descrição</TableHead>
          <TableHead>Categoria</TableHead>
          <TableHead>Tipo</TableHead>
          <TableHead>Natureza</TableHead>
          <TableHead className="text-right">Valor</TableHead>
          {onDelete ? (
            <TableHead className="text-right">Ações</TableHead>
          ) : null}
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((transaction) => (
          <TableRow key={transaction.id}>
            <TableCell>{formatDate(transaction.date)}</TableCell>
            <TableCell>{transaction.description}</TableCell>
            <TableCell>
              {transaction.category?.name ?? "Sem categoria"}
            </TableCell>
            <TableCell>
              <Badge variant={formatTypeVariant(transaction.type)}>
                {transaction.type === "income" ? "Receita" : "Despesa"}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge variant={formatNatureVariant(transaction.nature)}>
                {transaction.nature === "fixed" ? "Fixa" : "Variável"}
              </Badge>
            </TableCell>
            <TableCell className="text-right font-medium text-foreground">
              <span
                className={
                  transaction.type === "income"
                    ? "text-emerald-600"
                    : "text-destructive"
                }
              >
                {transaction.type === "expense" ? "-" : "+"}
                {currencyFormatter.format(transaction.amount)}
              </span>
            </TableCell>
            {onEdit || onDelete ? (
              <TableCell className="text-right space-x-1">
                {onEdit ? (
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => onEdit(transaction)}
                  >
                    <Pencil className="h-4 w-4" />
                    <span className="sr-only">Editar</span>
                  </Button>
                ) : null}
                {onDelete ? (
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => onDelete(transaction)}
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Excluir</span>
                  </Button>
                ) : null}
              </TableCell>
            ) : null}
          </TableRow>
        ))}
      </TableBody>
      <TableCaption>
        Mostrando {transactions.length} transação
        {transactions.length === 1 ? "" : "s"}.
      </TableCaption>
    </Table>
  );
}
