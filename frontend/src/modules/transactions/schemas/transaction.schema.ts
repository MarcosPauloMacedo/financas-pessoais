import * as z from "zod"
import { TransactionNature, TransactionType } from "@/types/transaction"

export const transactionSchema = z.object({
  description: z.string().min(3, "Descrição obrigatória"),
  amount: z.number().positive("O valor deve ser maior que zero"),
  type: z.nativeEnum({ income: "income", expense: "expense" } as const),
  nature: z.nativeEnum({ fixed: "fixed", variable: "variable" } as const),
  date: z.string().min(1, "Data obrigatória"),
  categoryId: z.string().min(1, "Categoria obrigatória"),
})

export type TransactionFormValues = z.infer<typeof transactionSchema>
