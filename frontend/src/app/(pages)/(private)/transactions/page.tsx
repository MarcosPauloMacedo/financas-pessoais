"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ConfirmationDialog } from "@/components/ui/ConfirmationDialog";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { LoadingState } from "@/components/ui/LoadingState";
import { useAuth } from "@/hooks/useAuth";
import type { Transaction } from "@/interfaces/transaction";
import {
  TransactionPeriodSelector,
  TransactionRegisterModal,
  TransactionEditModal,
  TransactionSummary,
  TransactionTable,
  useDeleteTransaction,
} from "@/modules/transactions";
import { useTransactions, useTransactionSummary } from "@/modules/transactions/hooks/use-transactions";
import { Plus } from "lucide-react";
import * as React from "react";
import { toast } from "sonner";

const formatMonthValue = (date: Date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${month}`;
};

const formatMonthLabel = (date: Date) => {
  return new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(date);
};

const buildPeriods = () => {
  const today = new Date();
  return Array.from({ length: 12 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() - index, 1);
    return {
      value: formatMonthValue(date),
      label: formatMonthLabel(date),
    };
  });
};

export default function TransactionsPage() {
  const userId = useAuth((state) => state.authState?.user?.id ?? "");
  const { data: transactions, isLoading, error } = useTransactions(userId);
  const { mutateAsync: deleteTransaction, isPending: isDeleting } =
    useDeleteTransaction();
  const periodOptions = React.useMemo(() => buildPeriods(), []);
  const [period, setPeriod] = React.useState(periodOptions[0]?.value ?? "");
  const [isRegisterOpen, setIsRegisterOpen] = React.useState(false);
  const [transactionToEdit, setTransactionToEdit] =
    React.useState<Transaction | null>(null);
  const [transactionToDelete, setTransactionToDelete] =
    React.useState<Transaction | null>(null);
  const [deleteError, setDeleteError] = React.useState<string | null>(null);

  const filteredTransactions = React.useMemo(() => {
    if (!transactions) return [];
    return transactions.filter(
      (transaction) => transaction.date.slice(0, 7) === period,
    );
  }, [transactions, period]);

  const [summaryYear, summaryMonth] = React.useMemo(() => {
    const [year, month] = period.split("-").map(Number);
    return [year, month] as const;
  }, [period]);

  const { data: transactionSummary } = useTransactionSummary(
    userId,
    summaryYear,
    summaryMonth,
  );

  const summaryValues = React.useMemo(() => {
    if (transactionSummary) {
      return transactionSummary;
    }

    const income = filteredTransactions.reduce(
      (sum, transaction) =>
        sum + (transaction.type === "income" ? transaction.amount : 0),
      0,
    );

    const expense = filteredTransactions.reduce(
      (sum, transaction) =>
        sum + (transaction.type === "expense" ? transaction.amount : 0),
      0,
    );

    return {
      income,
      expense,
      balance: income - expense,
      transactions: filteredTransactions,
    };
  }, [transactionSummary, filteredTransactions]);

  const income = summaryValues.income;
  const expense = summaryValues.expense;
  const balance = summaryValues.balance;

  const handleDelete = (transaction: Transaction) => {
    setTransactionToDelete(transaction);
    setDeleteError(null);
  };

  const handleConfirmDelete = async () => {
    if (!transactionToDelete) return;

    try {
      await deleteTransaction(transactionToDelete.id);
      toast.success("Transação excluída com sucesso!");
      setTransactionToDelete(null);
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Não foi possível excluir a transação.";
      setDeleteError(message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Transações</h2>
          <p className="text-muted-foreground">
            Veja as transações do mês e controle suas finanças com clareza.
          </p>
        </div>
        <Button
          variant="default"
          onClick={() => setIsRegisterOpen(true)}
          disabled={!userId}
        >
          <Plus className="mr-2 h-4 w-4" />
          Nova Transação
        </Button>
      </div>
      <TransactionRegisterModal
        open={isRegisterOpen}
        onOpenChange={setIsRegisterOpen}
        userId={userId}
      />

      <TransactionPeriodSelector
        period={period}
        options={periodOptions}
        onChange={setPeriod}
      />

      <TransactionSummary income={income} expense={expense} balance={balance} />

      <Card>
        <CardHeader>
          <CardTitle>
            Transações de{" "}
            {periodOptions.find((item) => item.value === period)?.label}
          </CardTitle>
          <CardDescription>
            Mostrando as transações por mês com categoria, tipo e natureza.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <LoadingState message="Carregando transações..." />
          ) : error ? (
            <ErrorMessage message="Não foi possível carregar as transações." />
          ) : filteredTransactions.length === 0 ? (
            <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
              Nenhuma transação encontrada para este período.
            </div>
          ) : (
            <TransactionTable
              transactions={filteredTransactions}
              onEdit={setTransactionToEdit}
              onDelete={handleDelete}
            />
          )}
          {deleteError ? <ErrorMessage message={deleteError} /> : null}
        </CardContent>
      </Card>

      <TransactionEditModal
        open={Boolean(transactionToEdit)}
        onOpenChange={(open) => {
          if (!open) {
            setTransactionToEdit(null)
          }
        }}
        transaction={transactionToEdit}
      />

      <ConfirmationDialog
        open={Boolean(transactionToDelete)}
        onOpenChange={(open) => {
          if (!open) {
            setTransactionToDelete(null);
            setDeleteError(null);
          }
        }}
        title="Excluir transação"
        description={
          transactionToDelete
            ? `Deseja realmente excluir a transação "${transactionToDelete.description}"? Essa ação não pode ser desfeita.`
            : undefined
        }
        confirmLabel="Excluir"
        cancelLabel="Cancelar"
        confirmVariant="destructive"
        onConfirm={handleConfirmDelete}
        isLoading={isDeleting}
      />
    </div>
  );
}
