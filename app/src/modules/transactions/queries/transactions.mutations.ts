import { useMutation, useQueryClient } from "@tanstack/react-query"

import { accountsKeys } from "@/modules/accounts/queries/accounts.keys"
import { dashboardKeys } from "@/modules/dashboard/queries/dashboard.keys"

import { transactionsService } from "../services/transactions.service"
import type {
  CreateTransactionInput,
  UpdateTransactionInput,
} from "../types/transaction.types"
import { transactionsKeys } from "./transactions.keys"

export function useCreateTransactionMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateTransactionInput) =>
      transactionsService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: transactionsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: accountsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all })
    },
  })
}

export function useUpdateTransactionMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string
      input: UpdateTransactionInput
    }) => transactionsService.update(id, input),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: transactionsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: transactionsKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: accountsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all })
    },
  })
}

export function useDeleteTransactionMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => transactionsService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: transactionsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: accountsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all })
    },
  })
}
