"use client"

import { IconPlus } from "@tabler/icons-react"
import { useTheme } from "styled-components"

import { Button } from "@/components/button"
import { GroupedList } from "@/components/grouped-list"
import { useCreateDrawer } from "@/providers/create-drawer"

import { useDeleteCategoryMutation } from "../../queries/categories.mutations"
import { useCategoriesQuery } from "../../queries/categories.queries"
import type { Category } from "../../types/category.types"
import { CategoryForm } from "../category-form/category-form"
import { Container } from "./category-manager.styles"

export function CategoryManager() {
  const theme = useTheme()

  const { data: categories } = useCategoriesQuery()

  const deleteMutation = useDeleteCategoryMutation()

  const { open } = useCreateDrawer()

  const incomeCategories =
    categories
      ?.filter((c) => c.type === "INCOME")
      .map((c) => ({ ...c, label: c.name })) ?? []

  const expenseCategories =
    categories
      ?.filter((c) => c.type === "EXPENSE")
      .map((c) => ({ ...c, label: c.name })) ?? []

  function handleBackToManager() {
    open("Categorias", <CategoryManager />)
  }

  function handleCreate() {
    open("Nova categoria", <CategoryForm onSuccess={handleBackToManager} />)
  }

  function handleEdit(category: Category) {
    open(
      "Editar categoria",
      <CategoryForm category={category} onSuccess={handleBackToManager} />,
    )
  }

  return (
    <Container>
      <Button
        variant="secondary"
        size="sm"
        type="button"
        onClick={handleCreate}
      >
        <IconPlus size={16} stroke={2} />
        Nova categoria
      </Button>

      <GroupedList
        title="Entradas"
        dotColor={theme.colors.transaction.INCOME.color}
        items={incomeCategories}
        emptyMessage="Nenhuma categoria cadastrada."
        confirmDeleteText="Remover esta categoria?"
        onEdit={handleEdit}
        onDelete={(category) => deleteMutation.mutate(category.id)}
      />

      <GroupedList
        title="Saídas"
        dotColor={theme.colors.transaction.EXPENSE.color}
        items={expenseCategories}
        emptyMessage="Nenhuma categoria cadastrada."
        confirmDeleteText="Remover esta categoria?"
        onEdit={handleEdit}
        onDelete={(category) => deleteMutation.mutate(category.id)}
      />
    </Container>
  )
}
