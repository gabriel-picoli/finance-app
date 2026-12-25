export type PaymentMethod = {
  id: string
  userId: string
  name: string
}

export type CreatePaymentMethodInput = {
  name: string
}

export type UpdatePaymentMethodInput = Partial<CreatePaymentMethodInput>
