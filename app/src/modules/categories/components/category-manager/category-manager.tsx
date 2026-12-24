"use client"

import { IconEdit, IconPlus, IconTrash } from "@tabler/icons-react"

import { useCreateDrawer } from "@/providers/create-drawer"

import { useDeleteCategoryMutation } from "../../queries/categories.mutations"
import { useCategoriesQuery } from "../../queries/categories.queries"
import type { Category } from "../../types/category.types"
import { CategoryForm } from "../category-form/category-form"
import {
  CategoryItem,
  CategoryItemActions,
  CategoryItemName,
  CategoryList,
  CreateNewButton,
  IconActionButton,
  SectionLabel,
} from "./category-manager.styles"

export function CategoryManager() {
  const { data: categories } = useCategoriesQuery()
  const deleteMutation = useDeleteCategoryMutation()
  const { open, close } = useCreateDrawer()

  const incomeCategories = categories?.filter((c) => c.type === "INCOME") ?? []
  const expenseCategories =
    categories?.filter((c) => c.type === "EXPENSE") ?? []

  function handleCreate() {
    open("Nova categoria", <CategoryForm onSuccess={close} />)
  }

  function handleEdit(category: Category) {
    open(
      "Editar categoria",
      <CategoryForm category={category} onSuccess={close} />,
    )
  }

  function handleDelete(id: string) {
    deleteMutation.mutate(id)
  }

  function renderGroup(title: string, items: Category[]) {
    return (
      <div>
        <SectionLabel>{title}</SectionLabel>
        <CategoryList>
          {items.map((category) => (
            <CategoryItem key={category.id}>
              <CategoryItemName>{category.name}</CategoryItemName>

              <CategoryItemActions>
                <IconActionButton
                  type="button"
                  onClick={() => handleEdit(category)}
                  aria-label="Editar categoria"
                >
                  <IconEdit size={15} stroke={1.75} />
                </IconActionButton>
                <IconActionButton
                  type="button"
                  $danger
                  onClick={() => handleDelete(category.id)}
                  aria-label="Excluir categoria"
                >
                  <IconTrash size={15} stroke={1.75} />
                </IconActionButton>
              </CategoryItemActions>
            </CategoryItem>
          ))}
        </CategoryList>
      </div>
    )
  }

  return (
    <div>
      <CreateNewButton type="button" onClick={handleCreate}>
        <IconPlus size={16} stroke={2} />
        Nova categoria
      </CreateNewButton>

      {renderGroup("Entradas", incomeCategories)}
      {renderGroup("Saídas", expenseCategories)}
    </div>
  )
}
