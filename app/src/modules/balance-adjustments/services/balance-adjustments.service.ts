import { apiClient } from "@/api"

import type {
  BalanceAdjustment,
  CreateBalanceAdjustmentInput,
} from "../types/balance-adjustment.types"

export const balanceAdjustmentsService = {
  findAll: async () => {
    const { data } = await apiClient.get<BalanceAdjustment[]>(
      "/balance-adjustments",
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
