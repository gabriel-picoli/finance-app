import { apiClient } from "@/api"

import type { CreateTransferInput, Transfer } from "../types/transfer.types"

function normalizeTransfer(raw: Transfer): Transfer {
  return {
    ...raw,
    amount: Number(raw.amount),
  }
}

export const transfersService = {
  findAll: async () => {
    const { data } = await apiClient.get<Transfer[]>("/transfers")
    
    return data.map(normalizeTransfer)
  },

  create: async (input: CreateTransferInput) => {
    const { data } = await apiClient.post<Transfer>("/transfers", input)

    return normalizeTransfer(data)
  },

  remove: async (id: string) => {
    await apiClient.delete(`/transfers/${id}`)
  },
}
