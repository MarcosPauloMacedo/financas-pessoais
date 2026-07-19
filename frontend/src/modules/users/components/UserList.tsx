"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { User } from "@/interfaces/user"
import { Eye } from "lucide-react"

interface UserListProps {
  users: User[]
  onView: (user: User) => void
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

export function UserList({ users, onView }: UserListProps) {
  if (!users.length) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
        Nenhum usuário encontrado.
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nome</TableHead>
          <TableHead>E-mail</TableHead>
          <TableHead>Função</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Ações</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>{user.name}</TableCell>
            <TableCell className="text-muted-foreground">{user.email}</TableCell>
            <TableCell>
              <Badge variant={roleVariant(user.role)}>
                {user.role ? user.role.toUpperCase() : "SEM ROLE"}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge variant={statusVariant(user.status)}>
                {user.status ? user.status.toUpperCase() : "SEM STATUS"}
              </Badge>
            </TableCell>
            <TableCell className="text-right">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => onView(user)}
                aria-label={`Ver ${user.name}`}
              >
                <Eye className="h-4 w-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableCaption>
        {users.length} usuário{users.length === 1 ? "" : "s"} carregado{users.length === 1 ? "" : "s"}.
      </TableCaption>
    </Table>
  )
}
