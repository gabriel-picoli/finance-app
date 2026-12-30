import { useMutation, useQueryClient } from "@tanstack/react-query"

import { accountsKeys } from "@/modules/accounts/queries/accounts.keys"
import { dashboardKeys } from "@/modules/dashboard/queries/dashboard.keys"

import { transfersService } from "../services/transfers.service"
import type { CreateTransferInput } from "../types/transfer.types"
import { transfersKeys } from "./transfers.keys"

export function useCreateTransferMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateTransferInput) => transfersService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: transfersKeys.lists() })
      queryClient.invalidateQueries({ queryKey: accountsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all })
    },
  })
}

export function useDeleteTransferMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => transfersService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: transfersKeys.lists() })
      queryClient.invalidateQueries({ queryKey: accountsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all })
    },
  })
}
