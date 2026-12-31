import type { TransactionType as CategoryTransactionType } from "../../categories/types/category.types"

export type TransactionNecessity = "ESSENTIAL" | "NON_ESSENTIAL"
export type TransactionType = CategoryTransactionType | "REFUND"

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
  originalTransactionId: string | null
  refunds?: { amount: number }[]
  createdAt: string
  account?: {
    id: string
    name: string
    institution: string
    color: string | null
  }
  category: { id: string; name: string; type: CategoryTransactionType }
  paymentMethod: { id: string; name: string }
}

export type CreateTransactionInput = {
  accountId?: string
  categoryId?: string
  paymentMethodId?: string
  type: TransactionType
  originalTransactionId?: string
  necessity?: TransactionNecessity
  description: string
  amount: number
  date: string
  isRecurring?: boolean
  recurringMonths?: number
}

export type UpdateTransactionInput = Partial<CreateTransactionInput>
