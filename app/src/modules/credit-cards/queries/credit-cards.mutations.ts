import { useMutation, useQueryClient } from "@tanstack/react-query"

import { paymentMethodsKeys } from "@/modules/payment-methods/queries/payment-methods.keys"

import { creditCardsService } from "../services/credit-cards.service"
import type {
  CreateCreditCardPayload,
  UpdateCreditCardPayload,
} from "../types/credit-card.types"
import { creditCardsKeys } from "./credit-cards.keys"

export function useCreateCreditCardMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateCreditCardPayload) =>
      creditCardsService.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: creditCardsKeys.all })
      queryClient.invalidateQueries({ queryKey: paymentMethodsKeys.all })
    },
  })
}

export function useUpdateCreditCardMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: UpdateCreditCardPayload
    }) => creditCardsService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: creditCardsKeys.all })
      queryClient.invalidateQueries({ queryKey: paymentMethodsKeys.all })
    },
  })
}

export function useDeleteCreditCardMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => creditCardsService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: creditCardsKeys.all })
      queryClient.invalidateQueries({ queryKey: paymentMethodsKeys.all })
    },
  })
}
