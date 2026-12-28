export type Transfer = {
  id: string
  userId: string
  fromAccountId: string
  toAccountId: string
  amount: number
  description: string | null
  date: string
  createdAt: string
  fromAccount?: {
    id: string
    name: string
    institution: string
  }
  toAccount?: {
    id: string
    name: string
    institution: string
  }
}

export type CreateTransferInput = {
  fromAccountId: string
  toAccountId: string
  amount: number
  description?: string
  date: string
}
