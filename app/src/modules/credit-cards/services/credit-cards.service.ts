import { apiClient } from "@/api"

import type {
  CreateCreditCardPayload,
  CreditCard,
  UpdateCreditCardPayload,
} from "../types/credit-card.types"

export const creditCardsService = {
  async findAll() {
    const { data } = await apiClient.get<CreditCard[]>("/credit-cards")

    return data
  },

  async findOne(id: string) {
    const { data } = await apiClient.get<CreditCard>(`/credit-cards/${id}`)

    return data
  },

  async create(payload: CreateCreditCardPayload) {
    const { data } = await apiClient.post<CreditCard>("/credit-cards", payload)

    return data
  },

  async update(id: string, payload: UpdateCreditCardPayload) {
    const { data } = await apiClient.patch<CreditCard>(
      `/credit-cards/${id}`,
      payload,
    )

    return data
  },

  async remove(id: string) {
    await apiClient.delete(`/credit-cards/${id}`)
  },
}
