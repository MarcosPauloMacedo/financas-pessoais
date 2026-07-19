"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { Category } from "@/interfaces/category"
import { FolderOpen, Loader2, Pencil, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { useCategories, useDeleteCategory } from "../hooks/use-categories"

interface CategoryListProps {
  onEdit: (category: Category) => void
}

export function CategoryList({ onEdit }: CategoryListProps) {
  const { data: categories, isLoading, error } = useCategories()
  const { mutateAsync: deleteCategory } = useDeleteCategory()
  const [deletingId, setDeletingId] = React.useState<string | null>(null)

  const handleDelete = async (category: Category) => {
    const confirmed = window.confirm(
      `Tem certeza que deseja excluir a categoria "${category.name}"?`
    )

    if (!confirmed) {
      return
    }

    try {
      setDeletingId(category.id)
      await deleteCategory(category.id)
      toast.success("Categoria excluída com sucesso!")
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Erro ao excluir categoria"
      )
    } finally {
      setDeletingId(null)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-sm text-destructive">
          Erro ao carregar categorias
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {error instanceof Error ? error.message : "Tente novamente mais tarde"}
        </p>
      </div>
    )
  }

  if (!categories || categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <FolderOpen className="h-12 w-12 text-muted-foreground/50 mb-3" />
        <p className="text-sm font-medium text-muted-foreground">
          Nenhuma categoria cadastrada
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Clique em "Nova Categoria" para começar
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {categories.map((category) => (
        <Card key={category.id} className="group relative">
          <CardContent className="flex items-center justify-between p-4 relative">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <FolderOpen className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm">{category.name}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(category.createdAt).toLocaleDateString("pt-BR")}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-1 right-2">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => onEdit(category)}
                aria-label="Editar categoria"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="destructive"
                size="icon-sm"
                onClick={() => handleDelete(category)}
                disabled={deletingId === category.id}
                aria-label="Excluir categoria"
              >
                {deletingId === category.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
