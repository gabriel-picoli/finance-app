import { apiClient } from "@/api"

import type {
  BalanceAdjustment,
  CreateBalanceAdjustmentInput,
} from "../types/balance-adjustment.types"

export type BalanceAdjustmentsFilter = {
  from?: string
  to?: string
}

export const balanceAdjustmentsService = {
  findAll: async (filter?: BalanceAdjustmentsFilter) => {
    const { data } = await apiClient.get<BalanceAdjustment[]>(
      "/balance-adjustments",
      {
        params: {
          from: filter?.from,
          to: filter?.to,
        },
      },
    )
    return data
  },

  create: async (input: CreateBalanceAdjustmentInput) => {
    const { data } = await apiClient.post<BalanceAdjustment>(
      "/balance-adjustments",
      input,
    )
    return data
  },

  remove: async (id: string) => {
    await apiClient.delete(`/balance-adjustments/${id}`)
  },
}
