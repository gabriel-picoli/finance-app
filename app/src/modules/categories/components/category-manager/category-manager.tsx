"use client"

import { useTheme } from "styled-components"

import { Button } from "@/components/button"
import { DrawerFooter } from "@/components/drawer"
import { GroupedList } from "@/components/grouped-list"
import { SettingsManager } from "@/modules/settings/components/settings-manager/settings-manager"
import { useCreateDrawer } from "@/providers/create-drawer"

import { useDeleteCategoryMutation } from "../../queries/categories.mutations"
import { useCategoriesQuery } from "../../queries/categories.queries"
import type { Category } from "../../types/category.types"
import { CategoriesSkeleton } from "../categories-skeleton/categories-skeleton"
import { CategoryForm } from "../category-form/category-form"
import { Container } from "./category-manager.styles"

export function CategoryManager() {
  const theme = useTheme()

  const { data: categories, isLoading } = useCategoriesQuery()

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
    open("Categorias", <SettingsManager />)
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
    <>
      {isLoading ? (
        <CategoriesSkeleton />
      ) : (
        <Container>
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
      )}

      <DrawerFooter>
        <Button type="button" onClick={handleCreate} fullWidth>
          Nova categoria
        </Button>
      </DrawerFooter>
    </>
  )
}
