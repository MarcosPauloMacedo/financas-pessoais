import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

interface LoadingStateProps {
  message?: string
  className?: string
}

export function LoadingState({
  message = "Carregando...",
  className,
}: LoadingStateProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-6 text-center text-sm text-muted-foreground",
        className,
      )}
    >
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted/50 text-muted-foreground">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
      <p className="font-medium text-foreground">{message}</p>
    </div>
  )
}
