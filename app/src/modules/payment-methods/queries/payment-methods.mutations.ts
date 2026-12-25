import { useMutation, useQueryClient } from "@tanstack/react-query"

import { paymentMethodsService } from "../services/payment-methods.service"
import type {
  CreatePaymentMethodInput,
  UpdatePaymentMethodInput,
} from "../types/payment-method.types"
import { paymentMethodsKeys } from "./payment-methods.keys"

export function useCreatePaymentMethodMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreatePaymentMethodInput) =>
      paymentMethodsService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentMethodsKeys.lists() })
    },
  })
}

export function useUpdatePaymentMethodMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string
      input: UpdatePaymentMethodInput
    }) => paymentMethodsService.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentMethodsKeys.lists() })
    },
  })
}

export function useDeletePaymentMethodMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => paymentMethodsService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentMethodsKeys.lists() })
    },
  })
}
