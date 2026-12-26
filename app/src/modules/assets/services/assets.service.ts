import { apiClient } from "@/api"

import type {
  Asset,
  CreateAssetInput,
  PortfolioSummary,
  UpdateAssetInput,
} from "../types/asset.types"

function normalizeAsset(raw: Asset): Asset {
  return {
    ...raw,
    totalQuantity: Number(raw.totalQuantity),
    averagePrice: Number(raw.averagePrice),
    totalInvested: Number(raw.totalInvested),
    positions: raw.positions.map((p) => ({
      ...p,
      quantity: Number(p.quantity),
      avgPrice: Number(p.avgPrice),
    })),
  }
}

export const assetsService = {
  findAll: async () => {
    const { data } = await apiClient.get<Asset[]>("/assets")

    return data.map(normalizeAsset)
  },

  getPortfolioSummary: async () => {
    const { data } = await apiClient.get<PortfolioSummary>(
      "/assets/portfolio-summary",
    )

    return data
  },

  create: async (input: CreateAssetInput) => {
    const { data } = await apiClient.post<Asset>("/assets", input)

    return normalizeAsset(data)
  },

  update: async (id: string, input: UpdateAssetInput) => {
    const { data } = await apiClient.patch<Asset>(`/assets/${id}`, input)

    return normalizeAsset(data)
  },

  remove: async (id: string) => {
    await apiClient.delete(`/assets/${id}`)
  },
}
