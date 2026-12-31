import { apiClient } from "@/api"

import type {
  CreateTransactionInput,
  Transaction,
  UpdateTransactionInput,
} from "../types/transaction.types"

export type TransactionsFilter = {
  from?: string
  to?: string
}

function normalizeTransaction(raw: Transaction): Transaction {
  return {
    ...raw,
    amount: Number(raw.amount),
    refunds: raw.refunds?.map((refund) => ({
      amount: Number(refund.amount),
    })),
  }
}

export const transactionsService = {
  findAll: async (filter?: TransactionsFilter) => {
    const { data } = await apiClient.get<Transaction[]>("/transactions", {
      params: {
        from: filter?.from,
        to: filter?.to,
      },
    })

    return data.map(normalizeTransaction)
  },

  findOne: async (id: string) => {
    const { data } = await apiClient.get<Transaction>(`/transactions/${id}`)

    return normalizeTransaction(data)
  },

  create: async (input: CreateTransactionInput) => {
    const { data } = await apiClient.post<Transaction>("/transactions", input)

    return normalizeTransaction(data)
  },

  update: async (id: string, input: UpdateTransactionInput) => {
    const { data } = await apiClient.patch<Transaction>(
      `/transactions/${id}`,
      input,
    )

    return normalizeTransaction(data)
  },

  remove: async (id: string) => {
    await apiClient.delete(`/transactions/${id}`)
  },
}
