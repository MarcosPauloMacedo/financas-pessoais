"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface TransactionSummaryProps {
  income: number
  expense: number
  balance: number
}

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
})

export function TransactionSummary({ income, expense, balance }: TransactionSummaryProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Receita</CardTitle>
          <CardDescription>Entradas do período</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-4">
            <div className="text-2xl font-semibold text-foreground">
              {currencyFormatter.format(income)}
            </div>
            <Badge variant="default">+ {income ? "" : "0"}</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Despesa</CardTitle>
          <CardDescription>Saídas do período</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-4">
            <div className="text-2xl font-semibold text-destructive">
              {currencyFormatter.format(expense)}
            </div>
            <Badge variant="destructive">-</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Saldo</CardTitle>
          <CardDescription>Resultado do período</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-4">
            <div className="text-2xl font-semibold text-foreground">
              {currencyFormatter.format(balance)}
            </div>
            <Badge variant={balance >= 0 ? "default" : "destructive"}>
              {balance >= 0 ? "Positivo" : "Negativo"}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
