import { useMutation, useQueryClient } from "@tanstack/react-query"

import { accountsService } from "../services/accounts.service"
import type {
  CreateAccountInput,
  UpdateAccountInput,
} from "../types/account.types"
import { accountsKeys } from "./accounts.keys"

export function useCreateAccountMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateAccountInput) => accountsService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: accountsKeys.lists() })
    },
  })
}

export function useUpdateAccountMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateAccountInput }) =>
      accountsService.update(id, input),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: accountsKeys.lists() })
      queryClient.invalidateQueries({ queryKey: accountsKeys.detail(id) })
    },
  })
}

export function useDeleteAccountMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => accountsService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: accountsKeys.lists() })
    },
  })
}
