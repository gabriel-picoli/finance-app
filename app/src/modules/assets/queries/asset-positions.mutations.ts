import { useMutation, useQueryClient } from "@tanstack/react-query"

import { accountsKeys } from "@/modules/accounts/queries/accounts.keys"
import { dashboardKeys } from "@/modules/dashboard/queries/dashboard.keys"

import { assetPositionsService } from "../services/asset-position.service"
import type { CreateAssetPositionInput } from "../types/asset.types"
import { assetsKeys } from "./assets.keys"

export function useCreateAssetPositionMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      assetId,
      input,
    }: {
      assetId: string
      input: CreateAssetPositionInput
    }) => assetPositionsService.create(assetId, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: accountsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: assetsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: assetsKeys.portfolioSummary() })
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all })
    },
  })
}

export function useDeleteAssetPositionMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ assetId, id }: { assetId: string; id: string }) =>
      assetPositionsService.remove(assetId, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: accountsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: assetsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: assetsKeys.portfolioSummary() })
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all })
    },
  })
}
