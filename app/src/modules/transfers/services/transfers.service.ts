import { apiClient } from "@/api"

import type { CreateTransferInput, Transfer } from "../types/transfer.types"

export type TransfersFilter = {
  from?: string
  to?: string
}

function normalizeTransfer(raw: Transfer): Transfer {
  return {
    ...raw,
    amount: Number(raw.amount),
  }
}

export const transfersService = {
  findAll: async (filter?: TransfersFilter) => {
    const { data } = await apiClient.get<Transfer[]>("/transfers", {
      params: {
        from: filter?.from,
        to: filter?.to,
      },
    })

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
