export type BalanceAdjustment = {
  id: string
  userId: string
  accountId: string
  amount: number
  reason: string | null
  date: string
  createdAt: string
  account?: {
    id: string
    name: string
    institution: string
  }
}

export type CreateBalanceAdjustmentInput = {
  accountId: string
  amount: number
  reason?: string
  date: string
}
