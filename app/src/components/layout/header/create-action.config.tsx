"use client"

import { AccountForm } from "@/modules/accounts/components/account-form"
import { AssetForm } from "@/modules/assets/components/asset-form/asset-form"
import { TransactionForm } from "@/modules/transactions/components/transactions-form"
// import { CategoryForm } from "@/modules/categories/components/category-form"

export const createActionsByRoute: Record<
  string,
  {
    label: string
    title: string
    render: (onSuccess: () => void) => React.ReactNode
  }
> = {
  "/accounts": {
    label: "Nova conta",
    title: "Nova conta",
    render: (onSuccess) => <AccountForm onSuccess={onSuccess} />,
  },
  "/transactions": {
    label: "Nova transação",
    title: "Nova transação",
    render: (onSuccess) => <TransactionForm onSuccess={onSuccess} />,
  },
  "/investments": {
    label: "Novo ativo",
    title: "Novo ativo",
    render: (onSuccess) => <AssetForm onSuccess={onSuccess} />,
  },
}
