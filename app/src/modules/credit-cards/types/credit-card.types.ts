export type InvoiceStatus = "OPEN" | "CLOSED" | "PAID"

export type Invoice = {
  id: string
  creditCardId: string
  referenceMonth: number
  referenceYear: number
  closingDate: string
  dueDate: string
  status: InvoiceStatus
  totalAmount: string
  paidAt: string | null
}

export type CreditCard = {
  id: string
  name: string
  institution: string
  lastDigits: string
  color: string | null
  limit: string
  closingDay: number
  dueDay: number
  currentInvoice: Invoice
}

export type CreateCreditCardPayload = {
  name: string
  institution: string
  lastDigits: string
  color?: string
  limit: number
  closingDay: number
  dueDay: number
}

export type UpdateCreditCardPayload = Partial<CreateCreditCardPayload>
