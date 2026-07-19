"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Category } from "@/interfaces/category";

import { useCreateCategory, useUpdateCategory } from "../hooks/use-categories";
import {
  categorySchema,
  type CategoryFormValues,
} from "../schemas/category.schema";

interface CategoryFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category?: Category | null;
}

export function CategoryFormModal({
  open,
  onOpenChange,
  category,
}: CategoryFormModalProps) {
  const isEditing = !!category;
  const { mutateAsync: createCategory, isPending: isCreating } =
    useCreateCategory();
  const { mutateAsync: updateCategory, isPending: isUpdating } =
    useUpdateCategory();

  const isPending = isCreating || isUpdating;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
    },
  });

  // Populate form when editing
  React.useEffect(() => {
    if (category) {
      reset({ name: category.name });
    } else {
      reset({ name: "" });
    }
  }, [category, reset]);

  const onSubmit = async (values: CategoryFormValues) => {
    try {
      if (isEditing && category) {
        await updateCategory({ id: category.id, payload: values });
        toast.success("Categoria atualizada com sucesso!");
      } else {
        await createCategory(values);
        toast.success("Categoria criada com sucesso!");
      }
      onOpenChange(false);
      reset();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          `Erro ao ${isEditing ? "atualizar" : "criar"} categoria`,
      );
    }
  };

  const handleClose = () => {
    if (!isPending) {
      onOpenChange(false);
      reset();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-106.5">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>
              {isEditing ? "Editar Categoria" : "Nova Categoria"}
            </DialogTitle>
            <DialogDescription>
              {isEditing
                ? "Atualize os dados da categoria."
                : "Crie uma nova categoria para organizar suas transações."}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            <FormField error={errors.name?.message}>
              <Label htmlFor="name">Nome da Categoria</Label>
              <Input
                id="name"
                placeholder="Ex: Alimentação, Transporte, Lazer..."
                {...register("name")}
                disabled={isPending}
                autoFocus
              />
            </FormField>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              onClick={handleClose}
              disabled={isPending}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
