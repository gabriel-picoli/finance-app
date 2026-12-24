export type AccountType = "CHECKING" | "SAVINGS_BOX" | "BROKERAGE" | "CASH"

export type Account = {
  id: string
  userId: string
  name: string
  institution: string
  type: AccountType
  balance: number
  color: string | null
  createdAt: string
  updatedAt: string
}

export type CreateAccountInput = {
  name: string
  institution: string
  type: AccountType
  color?: string
}

export type UpdateAccountInput = Partial<CreateAccountInput>
