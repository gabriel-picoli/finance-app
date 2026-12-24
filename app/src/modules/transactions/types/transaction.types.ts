import type { TransactionType } from "../../categories/types/category.types"

export type { TransactionType }

export type Transaction = {
  id: string
  userId: string
  accountId: string
  categoryId: string
  type: TransactionType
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
  category?: {
    id: string
    name: string
    type: TransactionType
  }
}

export type CreateTransactionInput = {
  accountId: string
  categoryId: string
  type: TransactionType
  description: string
  amount: number
  date: string
}

export type UpdateTransactionInput = Partial<CreateTransactionInput>
