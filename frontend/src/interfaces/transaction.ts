import { TransactionNature, TransactionType } from "@/types/transaction";

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  nature: TransactionNature;
  date: string;
  userId: string;
  categoryId: string;
  category: Category;
}

export interface TransactionPayload {
  description: string;
  amount: number;
  type: TransactionType;
  nature: TransactionNature;
  date: string;
  userId: string;
  categoryId: string;
}

export interface UpdateTransactionPayload extends Partial<TransactionPayload> {}

export interface TransactionSummary {
  year?: number;
  month?: number;
  income: number;
  expense: number;
  balance: number;
  transactions: Transaction[];
}

export interface CategorySummary {
  categoryName: string;
  amount: number;
  total: number;
  percentage: number;
  transactions: Transaction[];
}

export interface Category {
  id: string;
  name: string;
}
