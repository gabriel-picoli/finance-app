export type TransactionType = "INCOME" | "EXPENSE"

export type Category = {
  id: string
  userId: string
  name: string
  type: TransactionType
  icon: string | null
}

export type CreateCategoryInput = {
  name: string
  type: TransactionType
  icon?: string
}

export type UpdateCategoryInput = Partial<CreateCategoryInput>
