import { apiClient } from "@/api"

import type {
  CreatePaymentMethodInput,
  PaymentMethod,
  UpdatePaymentMethodInput,
} from "../types/payment-method.types"

export const paymentMethodsService = {
  findAll: async () => {
    const { data } = await apiClient.get<PaymentMethod[]>("/payment-methods")

    return data
  },

  create: async (input: CreatePaymentMethodInput) => {
    const { data } = await apiClient.post<PaymentMethod>(
      "/payment-methods",
      input,
    )

    return data
  },

  update: async (id: string, input: UpdatePaymentMethodInput) => {
    const { data } = await apiClient.patch<PaymentMethod>(
      `/payment-methods/${id}`,
      input,
    )

    return data
  },

  remove: async (id: string) => {
    await apiClient.delete(`/payment-methods/${id}`)
  },
}
