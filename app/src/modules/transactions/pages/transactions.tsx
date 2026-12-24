"use client"

import { IconSettings } from "@tabler/icons-react"

import { PageHeader } from "@/components/layout/page-header"
import { CategoryManager } from "@/modules/categories/components/category-manager"
import { useCreateDrawer } from "@/providers/create-drawer"

import { TransactionsTable } from "../components/transactions-table"
import { useTransactionsQuery } from "../queries/transactions.queries"
import {
  LoadingState,
  ManageCategoriesButton,
} from "./transactions-page.styles"

export default function TransactionsPage() {
  const { data: transactions, isLoading } = useTransactionsQuery()

  const { open } = useCreateDrawer()

  function handleManageCategories() {
    open("Categorias", <CategoryManager />)
  }

  return (
    <>
      <PageHeader
        title="Transações"
        subtitle="Entradas, saídas e contas fixas do mês."
        actions={
          <ManageCategoriesButton
            type="button"
            onClick={handleManageCategories}
          >
            <IconSettings size={16} stroke={1.75} />
            Categorias
          </ManageCategoriesButton>
        }
      />

      {isLoading && <LoadingState>Carregando transações...</LoadingState>}

      {!isLoading && transactions && (
        <TransactionsTable transactions={transactions} />
      )}
    </>
  )
}
