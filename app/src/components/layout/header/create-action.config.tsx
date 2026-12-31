"use client"

import type { ReactNode } from "react"

import { AccountForm } from "@/modules/accounts/components/account-form"
import { AssetForm } from "@/modules/assets/components/asset-form/asset-form"
import { CreditCardsForm } from "@/modules/credit-cards/components/credit-cards-form/credit-cards-form"
import { TransactionForm } from "@/modules/transactions/components/transactions-form"
import { TransferForm } from "@/modules/transfers/components/transfer-form"
// import { CategoryForm } from "@/modules/categories/components/category-form"

export type CreateActionOption = {
  id: string
  label: string
  title: string
  render: (onSuccess: () => void) => ReactNode
}

export const createActionsByRoute: Record<string, CreateActionOption[]> = {
  "/accounts": [
    {
      id: "new-account",
      label: "Nova conta",
      title: "Nova conta",
      render: (onSuccess) => <AccountForm onSuccess={onSuccess} />,
    },
  ],
  "/credit-cards": [
    {
      id: "new-credit-card",
      label: "Novo cartão",
      title: "Novo cartão",
      render: (onSuccess) => <CreditCardsForm onSuccess={onSuccess} />,
    },
  ],
  "/transactions": [
    {
      id: "new-transaction",
      label: "Nova transação",
      title: "Nova transação",
      render: (onSuccess) => <TransactionForm onSuccess={onSuccess} />,
    },
    {
      id: "new-transfer",
      label: "Nova transferência",
      title: "Nova transferência",
      render: (onSuccess) => <TransferForm onSuccess={onSuccess} />,
    },
  ],
  "/investments": [
    {
      id: "new-asset",
      label: "Novo ativo",
      title: "Novo ativo",
      render: (onSuccess) => <AssetForm onSuccess={onSuccess} />,
    },
  ],
}
