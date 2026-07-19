"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, UserPlus } from "lucide-react"
import { useUsers } from "@/modules/users/hooks/use-users"
import { UserDetailsModal, UserList } from "@/modules/users"
import type { User } from "@/interfaces/user"

export default function UsersPage() {
  const { data: users, isLoading, error } = useUsers()
  const [search, setSearch] = React.useState("")
  const [selectedUser, setSelectedUser] = React.useState<User | null>(null)
  const [detailsOpen, setDetailsOpen] = React.useState(false)

  const filteredUsers = React.useMemo(() => {
    if (!users) return []
    const query = search.trim().toLowerCase()
    if (!query) return users

    return users.filter((user) => {
      return (
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
      )
    })
  }, [search, users])

  const handleView = (user: User) => {
    setSelectedUser(user)
    setDetailsOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Usuários</h2>
          <p className="text-muted-foreground">
            Visualize os usuários do sistema e acesse detalhes rápidos.
          </p>
        </div>
        <Button variant="default" onClick={() => {}}>
          <UserPlus className="mr-2 h-4 w-4" />
          Novo Usuário
        </Button>
      </div>

      <div className="grid w-full max-w-sm gap-1">
        <Label htmlFor="search">Buscar usuário</Label>
        <Input
          id="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Nome ou e-mail"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Usuários</CardTitle>
          <CardDescription>
            Acesse os perfis e visualize informações sem editar neste momento.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : error ? (
            <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-sm text-destructive">
              Não foi possível carregar os usuários.
            </div>
          ) : (
            <UserList users={filteredUsers} onView={handleView} />
          )}
        </CardContent>
      </Card>

      <UserDetailsModal
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        user={selectedUser}
      />
    </div>
  )
}