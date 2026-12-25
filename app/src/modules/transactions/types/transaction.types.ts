import type { TransactionType } from "../../categories/types/category.types"

export type TransactionNecessity = "ESSENTIAL" | "NON_ESSENTIAL"

export type Transaction = {
  id: string
  userId: string
  accountId: string
  categoryId: string
  paymentMethodId: string
  type: TransactionType
  necessity: TransactionNecessity | null
  description: string
  amount: number
  date: string
  recurringId: string | null
  createdAt: string
  account?: {
    id: string
    name: string
    institution: string
    color: string | null
  }
  category: { id: string; name: string; type: TransactionType }
  paymentMethod: { id: string; name: string }
}

export type CreateTransactionInput = {
  accountId: string
  categoryId: string
  paymentMethodId: string
  type: TransactionType
  necessity?: TransactionNecessity
  description: string
  amount: number
  date: string
}

export type UpdateTransactionInput = Partial<CreateTransactionInput>
