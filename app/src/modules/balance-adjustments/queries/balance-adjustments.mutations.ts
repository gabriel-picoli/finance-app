import { useMutation, useQueryClient } from "@tanstack/react-query"

import { accountsKeys } from "@/modules/accounts/queries/accounts.keys"

import { balanceAdjustmentsService } from "../services/balance-adjustments.service"
import type { CreateBalanceAdjustmentInput } from "../types/balance-adjustment.types"
import { balanceAdjustmentsKeys } from "./balance-adjustments.keys"

export function useCreateBalanceAdjustmentMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateBalanceAdjustmentInput) =>
      balanceAdjustmentsService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: accountsKeys.lists() })
      queryClient.invalidateQueries({
        queryKey: balanceAdjustmentsKeys.lists(),
      })
    },
  })
}

export function useDeleteBalanceAdjustmentMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => balanceAdjustmentsService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: accountsKeys.lists() })
      queryClient.invalidateQueries({
        queryKey: balanceAdjustmentsKeys.lists(),
      })
    },
  })
}
