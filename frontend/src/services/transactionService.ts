import api from "./api";
import {
  Transaction,
  TransactionPayload,
  UpdateTransactionPayload,
  TransactionSummary,
  CategorySummary,
} from "@/interfaces/transaction";

export const getTransactions = async (
  userId: string,
): Promise<Transaction[]> => {
  const { data } = await api.get(`/transactions/user/${userId}`);
  return data;
};

export const createTransaction = async (
  payload: TransactionPayload,
): Promise<Transaction> => {
  const { data } = await api.post('/transactions', payload);
  return data;
};

export const updateTransaction = async (
  id: string,
  payload: UpdateTransactionPayload,
): Promise<Transaction> => {
  const { data } = await api.patch(`/transactions/${id}`, payload);
  return data;
};

export const deleteTransaction = async (id: string): Promise<void> => {
  await api.delete(`/transactions/${id}`);
};

export const getTransactionSummary = async (
  userId: string,
  year?: number,
  month?: number,
): Promise<TransactionSummary> => {
  const query = new URLSearchParams()
  if (year !== undefined) query.append('year', String(year))
  if (month !== undefined) query.append('month', String(month))

  const path = `/transactions/summary/${userId}${query.toString() ? `?${query.toString()}` : ''}`
  const { data } = await api.get(path)
  return data
}

export const getCategories = async (): Promise<string[]> => {
  const { data } = await api.get('/categories');
  return data;
};

export const getCategorySummary = async (
  userId: string,
  categoryName: string,
  year?: number,
  month?: number,
): Promise<CategorySummary> => {
  const query = new URLSearchParams({ name: categoryName });
  if (year !== undefined) query.append('year', String(year));
  if (month !== undefined) query.append('month', String(month));

  const { data } = await api.get(
    `/transactions/category-summary/${userId}?${query.toString()}`,
  );

  return data;
};
