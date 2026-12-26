import { useMutation, useQueryClient } from "@tanstack/react-query"

import { assetsService } from "../services/assets.service"
import type { CreateAssetInput, UpdateAssetInput } from "../types/asset.types"
import { assetsKeys } from "./assets.keys"

function invalidateAll(queryClient: ReturnType<typeof useQueryClient>) {
  queryClient.invalidateQueries({ queryKey: assetsKeys.lists() })
  queryClient.invalidateQueries({ queryKey: assetsKeys.portfolioSummary() })
}

export function useCreateAssetMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateAssetInput) => assetsService.create(input),
    onSuccess: () => invalidateAll(queryClient),
  })
}

export function useUpdateAssetMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateAssetInput }) =>
      assetsService.update(id, input),
    onSuccess: () => invalidateAll(queryClient),
  })
}

export function useDeleteAssetMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => assetsService.remove(id),
    onSuccess: () => invalidateAll(queryClient),
  })
}
