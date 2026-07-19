"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FolderPlus } from "lucide-react"
import { CategoryFormModal, CategoryList } from "@/modules/categories"
import type { Category } from "@/interfaces/category"

export default function CategoriesPage() {
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [selectedCategory, setSelectedCategory] = React.useState<Category | null>(null)

  const handleOpenCreateModal = () => {
    setSelectedCategory(null)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (category: Category) => {
    setSelectedCategory(category)
    setIsModalOpen(true)
  }

  const handleCloseModal = (open: boolean) => {
    setIsModalOpen(open)
    if (!open) {
      setSelectedCategory(null)
    }
  }

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Categorias</h2>
            <p className="text-muted-foreground">
              Organize suas transações em categorias
            </p>
          </div>
          <Button onClick={handleOpenCreateModal}>
            <FolderPlus className="mr-2 h-4 w-4" />
            Nova Categoria
          </Button>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle>Suas Categorias</CardTitle>
            <CardDescription>
              Gerencie as categorias de receitas e despesas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CategoryList onEdit={handleOpenEditModal} />
          </CardContent>
        </Card>
      </div>

      {/* Modal */}
      <CategoryFormModal 
        open={isModalOpen} 
        onOpenChange={handleCloseModal}
        category={selectedCategory}
      />
    </>
  )
}