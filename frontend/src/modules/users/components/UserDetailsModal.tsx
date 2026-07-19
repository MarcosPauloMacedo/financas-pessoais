"use client"

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { User } from "@/interfaces/user"

interface UserDetailsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  user?: User | null
}

const roleVariant = (role?: string) => {
  switch (role) {
    case "admin":
      return "secondary"
    default:
      return "default"
  }
}

const statusVariant = (status?: string) => {
  switch (status) {
    case "active":
      return "default"
    case "inactive":
      return "destructive"
    default:
      return "outline"
  }
}

export function UserDetailsModal({ open, onOpenChange, user }: UserDetailsModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg min-w-150">
        <DialogHeader>
          <DialogTitle>Detalhes do Usuário</DialogTitle>
          <DialogDescription>
            Veja as informações básicas do usuário.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1 rounded-xl border border-border bg-card p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Nome
              </p>
              <p className="text-sm font-medium">{user?.name ?? "-"}</p>
            </div>
            <div className="space-y-1 rounded-xl border border-border bg-card p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                E-mail
              </p>
              <p className="text-sm font-medium">{user?.email ?? "-"}</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1 rounded-xl border border-border bg-card p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Função
              </p>
              <Badge variant={roleVariant(user?.role)}>
                {user?.role ? user.role.toUpperCase() : "sem role"}
              </Badge>
            </div>
            <div className="space-y-1 rounded-xl border border-border bg-card p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Status
              </p>
              <Badge variant={statusVariant(user?.status)}>
                {user?.status ? user.status.toUpperCase() : "SEM STATUS"}
              </Badge>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1 rounded-xl border border-border bg-card p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Criado em
              </p>
              <p className="text-sm font-medium">
                {user ? new Date(user.createdAt).toLocaleString("pt-BR") : "-"}
              </p>
            </div>
            <div className="space-y-1 rounded-xl border border-border bg-card p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Atualizado em
              </p>
              <p className="text-sm font-medium">
                {user ? new Date(user.updatedAt).toLocaleString("pt-BR") : "-"}
              </p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Fechar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
