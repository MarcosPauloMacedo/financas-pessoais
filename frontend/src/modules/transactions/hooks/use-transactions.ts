import type {
  CategorySummary,
  Transaction,
  TransactionPayload,
  TransactionSummary,
  UpdateTransactionPayload,
} from "@/interfaces/transaction";
import {
  createTransaction,
  deleteTransaction,
  getCategorySummary,
  getTransactions,
  getTransactionSummary,
  updateTransaction,
} from "@/services/transactionService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useTransactions(userId: string) {
  return useQuery<Transaction[]>({
    queryKey: ["transactions", userId],
    queryFn: () => getTransactions(userId),
    enabled: !!userId,
  });
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: TransactionPayload) => createTransaction(payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["transactions", variables.userId],
      });
    },
  });
}

export function useUpdateTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateTransactionPayload;
    }) => updateTransaction(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
}

export function useDeleteTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteTransaction(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["transactions-summary"] });
    },
  });
}

export function useTransactionSummary(
  userId: string,
  year?: number,
  month?: number,
) {
  return useQuery<TransactionSummary>({
    queryKey: ["transactions-summary", userId, year, month],
    queryFn: () => getTransactionSummary(userId, year, month),
    enabled: !!userId,
  });
}

export function useCategorySummary(
  userId: string,
  categoryName: string,
  year?: number,
  month?: number,
) {
  return useQuery<CategorySummary>({
    queryKey: ["category-summary", userId, categoryName, year, month],
    queryFn: () => getCategorySummary(userId, categoryName, year, month),
    enabled: !!userId && !!categoryName,
  });
}
