import { apiClient } from "@/api"

import type {
  Account,
  CreateAccountInput,
  UpdateAccountInput,
} from "../types/account.types"

function normalizeAccount(raw: Account): Account {
  return {
    ...raw,
    balance: Number(raw.balance),
    targetAmount: raw.targetAmount !== null ? Number(raw.targetAmount) : null,
  }
}

export const accountsService = {
  findAll: async () => {
    const { data } = await apiClient.get<Account[]>("/accounts")

    return data.map(normalizeAccount)
  },

  findOne: async (id: string) => {
    const { data } = await apiClient.get<Account>(`/accounts/${id}`)

    return normalizeAccount(data)
  },

  create: async (input: CreateAccountInput) => {
    const { data } = await apiClient.post<Account>("/accounts", input)

    return normalizeAccount(data)
  },

  update: async (id: string, input: UpdateAccountInput) => {
    const { data } = await apiClient.patch<Account>(`/accounts/${id}`, input)

    return normalizeAccount(data)
  },

  remove: async (id: string) => {
    await apiClient.delete(`/accounts/${id}`)
  },
}
