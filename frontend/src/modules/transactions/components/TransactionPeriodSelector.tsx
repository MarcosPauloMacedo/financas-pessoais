"use client"

import type { ChangeEvent } from "react"

interface TransactionPeriodSelectorProps {
  period: string
  options: Array<{ value: string; label: string }>
  onChange: (value: string) => void
}

export function TransactionPeriodSelector({ period, options, onChange }: TransactionPeriodSelectorProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
      <label htmlFor="transaction-period" className="text-sm font-medium text-muted-foreground">
        Período
      </label>
      <select
        id="transaction-period"
        value={period}
        onChange={(event: ChangeEvent<HTMLSelectElement>) => onChange(event.target.value)}
        className="max-w-xs rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/50 dark:bg-input dark:text-foreground"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
