export type AccountType = "CHECKING" | "SAVINGS_BOX" | "BROKERAGE" | "CASH"

export type Account = {
  id: string
  userId: string
  name: string
  institution: string
  type: AccountType
  balance: number
  targetAmount: number | null
  color: string | null
  createdAt: string
  updatedAt: string
}

export type CreateAccountInput = {
  name: string
  institution: string
  type: AccountType
  color?: string
  initialBalance?: number
  targetAmount?: number
}

export type UpdateAccountInput = Partial<CreateAccountInput>
