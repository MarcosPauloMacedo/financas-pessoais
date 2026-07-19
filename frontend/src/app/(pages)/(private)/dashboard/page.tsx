"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownRight, DollarSign, TrendingUp } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import {
  useCategorySummary,
  useTransactionSummary,
  useTransactions,
} from "@/modules/transactions"

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
  })

export default function DashboardPage() {
  const userId = useAuth((state) => state.authState?.user?.id ?? "")
  const today = new Date()
  const summaryYear = today.getFullYear()
  const summaryMonth = today.getMonth() + 1

  const {
    data: transactionSummary,
    isLoading: isLoadingSummary,
    error: summaryError,
  } = useTransactionSummary(userId, summaryYear, summaryMonth)

  const {
    data: recentTransactions,
    isLoading: isLoadingTransactions,
    error: transactionsError,
  } = useTransactions(userId)

  const {
    data: investmentsSummary,
    isLoading: isLoadingInvestments,
    error: investmentsError,
  } = useCategorySummary(userId, "Investimentos", summaryYear, summaryMonth)

  const stats = React.useMemo(
    () => [
      {
        title: "Receitas",
        value: formatCurrency(transactionSummary?.income ?? 0),
        description: "Receitas do mês atual",
        icon: ArrowUpRight,
        trend: "up",
      },
      {
        title: "Despesas",
        value: formatCurrency(transactionSummary?.expense ?? 0),
        description: "Despesas do mês atual",
        icon: ArrowDownRight,
        trend: "down",
      },
      {
        title: "Saldo Total",
        value: formatCurrency(transactionSummary?.balance ?? 0),
        description: "Saldo calculado no mês atual",
        icon: DollarSign,
        trend: (transactionSummary?.balance ?? 0) >= 0 ? "up" : "down",
      },
      {
        title: "Investimentos",
        value: formatCurrency(investmentsSummary?.amount ?? 0),
        description: "Investimentos identificados por categoria",
        icon: TrendingUp,
        trend: "up",
      },
    ],
    [transactionSummary, investmentsSummary],
  )

  const recentActivity = React.useMemo(
    () => recentTransactions?.slice(0, 4) ?? [],
    [recentTransactions],
  )

  const investmentsList = React.useMemo(
    () =>
      investmentsSummary
        ? [
            {
              name: investmentsSummary.categoryName,
              amount: formatCurrency(investmentsSummary.amount),
              percentage: investmentsSummary.percentage,
            },
          ]
        : [],
    [investmentsSummary],
  )

  const isLoading =
    isLoadingSummary || isLoadingTransactions || isLoadingInvestments

  const hasError = summaryError || transactionsError || investmentsError

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">
          Visão geral das suas finanças
        </p>
      </div>

      {hasError ? (
        <Card>
          <CardContent>
            <p className="text-sm text-destructive">
              Não foi possível carregar os dados do dashboard. Tente novamente.
            </p>
          </CardContent>
        </Card>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon
                  className={
                    stat.trend === "up"
                      ? "h-4 w-4 text-green-600"
                      : "h-4 w-4 text-red-600"
                  }
                />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Transações Recentes</CardTitle>
            <CardDescription>
              {isLoading
                ? "Carregando transações..."
                : `Últimas ${recentActivity.length} transações`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isLoading ? (
                <p className="text-sm text-muted-foreground">Carregando …</p>
              ) : recentActivity.length > 0 ? (
                recentActivity.map((transaction) => (
                  <div key={transaction.id} className="flex items-center">
                    <div className="ml-4 space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {transaction.description}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(transaction.date)} • {transaction.category.name}
                      </p>
                    </div>
                    <div
                      className={`ml-auto font-medium ${
                        transaction.amount >= 0
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {transaction.amount >= 0
                        ? `+${formatCurrency(transaction.amount)}`
                        : formatCurrency(transaction.amount)}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  Nenhuma transação recente encontrada.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Investimentos</CardTitle>
            <CardDescription>
              Resumo por categoria para o mês atual
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isLoading ? (
                <p className="text-sm text-muted-foreground">Carregando …</p>
              ) : investmentsList.length > 0 ? (
                investmentsList.map((item) => (
                  <div key={item.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.amount}
                      </p>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted">
                      <div
                        className="h-2 rounded-full bg-primary"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  Nenhum investimento registrado no período.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
