import { apiClient } from "@/api"

import type {
  Category,
  CreateCategoryInput,
  UpdateCategoryInput,
} from "../types/category.types"

export const categoriesService = {
  findAll: async () => {
    const { data } = await apiClient.get<Category[]>("/categories")
    return data
  },

  create: async (input: CreateCategoryInput) => {
    const { data } = await apiClient.post<Category>("/categories", input)
    return data
  },

  update: async (id: string, input: UpdateCategoryInput) => {
    const { data } = await apiClient.patch<Category>(`/categories/${id}`, input)
    return data
  },

  remove: async (id: string) => {
    await apiClient.delete(`/categories/${id}`)
  },
}
