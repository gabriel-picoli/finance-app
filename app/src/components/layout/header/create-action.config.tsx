"use client"

import { AccountForm } from "@/modules/accounts/components/account-form"
import { TransactionForm } from "@/modules/transactions/components/transactions-form"
// import { CategoryForm } from "@/modules/categories/components/category-form"
// import { TransactionForm } from "@/modules/transactions/components/transaction-form"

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
  // "/categories": {
  //   label: "Nova categoria",
  //   title: "Nova categoria",
  //   render: (onSuccess) => <CategoryForm onSuccess={onSuccess} />,
  // },
}
