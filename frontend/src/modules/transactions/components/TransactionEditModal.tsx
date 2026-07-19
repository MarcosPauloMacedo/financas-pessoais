"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import * as React from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FormField } from "@/components/ui/form-field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

import { useCategories } from "@/modules/categories"
import { useUpdateTransaction } from "../hooks/use-transactions"
import {
  transactionSchema,
  type TransactionFormValues,
} from "../schemas/transaction.schema"
import type { Transaction } from "@/interfaces/transaction"

interface TransactionEditModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  transaction: Transaction | null
}

export function TransactionEditModal({
  open,
  onOpenChange,
  transaction,
}: TransactionEditModalProps) {
  const [step, setStep] = React.useState(1)
  const {
    data: categories,
    isLoading: isLoadingCategories,
    error: categoriesError,
  } = useCategories()
  const { mutateAsync: updateTransaction, isPending } = useUpdateTransaction()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    trigger,
    watch,
    setValue,
  } = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      description: transaction?.description ?? "",
      amount: transaction?.amount ?? 0,
      type: transaction?.type ?? "expense",
      nature: transaction?.nature ?? "variable",
      date: transaction?.date?.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
      categoryId: transaction?.categoryId ?? "",
    },
  })

  const typeValue = watch("type")
  const natureValue = watch("nature")

  React.useEffect(() => {
    if (transaction) {
      reset({
        description: transaction.description,
        amount: transaction.amount,
        type: transaction.type,
        nature: transaction.nature,
        date: transaction.date.slice(0, 10),
        categoryId: transaction.categoryId,
      })
      setStep(1)
    }
  }, [transaction, reset])

  const handleNext = async () => {
    const stepFields = step === 1 ? ["description", "amount", "date"] : ["type", "nature"]
    const valid = await trigger(stepFields as Array<keyof TransactionFormValues>)
    if (valid) {
      setStep((current) => Math.min(current + 1, 3))
    }
  }

  const handleBack = () => {
    setStep((current) => Math.max(current - 1, 1))
  }

  const onSubmit = async (values: TransactionFormValues) => {
    if (!transaction) return

    try {
      await updateTransaction({
        id: transaction.id,
        payload: values,
      })

      toast.success("Transação atualizada com sucesso!")
      onOpenChange(false)
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Não foi possível atualizar a transação.",
      )
    }
  }

  const handleClose = () => {
    if (!isPending) {
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-130">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Editar Transação</DialogTitle>
            <DialogDescription>
              Atualize os dados da transação e mantenha o seu controle em dia.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="rounded-lg bg-muted/50 p-3 text-sm text-muted-foreground">
              Passo {step} de 3
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <FormField error={errors.description?.message?.toString()}>
                  <Label htmlFor="description">Descrição</Label>
                  <Input
                    id="description"
                    placeholder="Ex: Salário, Conta de luz, Mercado..."
                    {...register("description")}
                    disabled={isPending}
                    autoFocus
                  />
                </FormField>

                <FormField error={errors.amount?.message?.toString()}>
                  <Label htmlFor="amount">Valor</Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    {...register("amount", { valueAsNumber: true })}
                    disabled={isPending}
                  />
                </FormField>

                <FormField error={errors.date?.message?.toString()}>
                  <Label htmlFor="date">Data</Label>
                  <Input
                    id="date"
                    type="date"
                    {...register("date")}
                    disabled={isPending}
                  />
                </FormField>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <input type="hidden" {...register("type")} />
                <input type="hidden" {...register("nature")} />

                <FormField error={errors.type?.message?.toString()}>
                  <Label>Tipo</Label>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      className={cn(
                        "rounded-lg border p-4 text-left transition enabled:hover:border-primary enabled:hover:bg-primary/5",
                        typeValue === "income"
                          ? "border-primary bg-primary/10"
                          : "border-input bg-transparent",
                      )}
                      onClick={() => setValue("type", "income")}
                      disabled={isPending}
                    >
                      <p className="font-medium">Receita</p>
                      <p className="text-sm text-muted-foreground">Valor positivo</p>
                    </button>
                    <button
                      type="button"
                      className={cn(
                        "rounded-lg border p-4 text-left transition enabled:hover:border-destructive enabled:hover:bg-destructive/5",
                        typeValue === "expense"
                          ? "border-destructive bg-destructive/10"
                          : "border-input bg-transparent",
                      )}
                      onClick={() => setValue("type", "expense")}
                      disabled={isPending}
                    >
                      <p className="font-medium">Despesa</p>
                      <p className="text-sm text-muted-foreground">Valor negativo</p>
                    </button>
                  </div>
                </FormField>

                <FormField error={errors.nature?.message?.toString()}>
                  <Label>Natureza</Label>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      className={cn(
                        "rounded-lg border p-4 text-left transition enabled:hover:border-primary enabled:hover:bg-primary/5",
                        natureValue === "fixed"
                          ? "border-primary bg-primary/10"
                          : "border-input bg-transparent",
                      )}
                      onClick={() => setValue("nature", "fixed")}
                      disabled={isPending}
                    >
                      <p className="font-medium">Fixa</p>
                      <p className="text-sm text-muted-foreground">
                        Gasto ou receita recorrente
                      </p>
                    </button>
                    <button
                      type="button"
                      className={cn(
                        "rounded-lg border p-4 text-left transition enabled:hover:border-primary enabled:hover:bg-primary/5",
                        natureValue === "variable"
                          ? "border-primary bg-primary/10"
                          : "border-input bg-transparent",
                      )}
                      onClick={() => setValue("nature", "variable")}
                      disabled={isPending}
                    >
                      <p className="font-medium">Variável</p>
                      <p className="text-sm text-muted-foreground">
                        Valor depende do mês
                      </p>
                    </button>
                  </div>
                </FormField>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <FormField error={errors.categoryId?.message?.toString()}>
                  <Label htmlFor="categoryId">Categoria</Label>
                  <select
                    id="categoryId"
                    className="h-9 w-full rounded-md border border-input bg-background px-2.5 py-1 text-base text-foreground transition focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input dark:text-foreground"
                    {...register("categoryId")}
                    disabled={isPending || isLoadingCategories}
                  >
                    <option value="">Selecione uma categoria</option>
                    {categories?.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </FormField>

                {categoriesError && (
                  <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">
                    Erro ao carregar categorias.
                  </div>
                )}
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              onClick={handleClose}
              disabled={isPending}
            >
              Cancelar
            </Button>
            {step > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                disabled={isPending}
              >
                Voltar
              </Button>
            )}
            {step < 3 ? (
              <Button type="button" onClick={handleNext} disabled={isPending}>
                Próximo
              </Button>
            ) : (
              <Button type="submit" disabled={isPending || !Boolean(categories?.length)}>
                {isPending ? "Salvando..." : "Salvar"}
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
