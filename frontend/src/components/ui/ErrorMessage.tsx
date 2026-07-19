import * as React from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

interface ErrorMessageProps {
  title?: string
  message: string
  className?: string
}

export function ErrorMessage({
  title = "Algo deu errado",
  message,
  className,
}: ErrorMessageProps) {
  return (
    <Alert className={cn("rounded-xl border-destructive/20 bg-destructive/10 text-destructive", className)}>
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-1 h-5 w-5" />
        <div className="min-w-0">
          <AlertTitle>{title}</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </div>
      </div>
    </Alert>
  )
}
