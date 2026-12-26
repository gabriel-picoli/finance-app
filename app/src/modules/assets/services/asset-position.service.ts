import { apiClient } from "@/api"

import type { CreateAssetPositionInput } from "../types/asset.types"

export const assetPositionsService = {
  create: async (assetId: string, input: CreateAssetPositionInput) => {
    const { data } = await apiClient.post(`/assets/${assetId}/positions`, input)

    return data
  },

  remove: async (assetId: string, id: string) => {
    await apiClient.delete(`/assets/${assetId}/positions/${id}`)
  },
}
