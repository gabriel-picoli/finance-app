"use client"

import { IconSettings } from "@tabler/icons-react"

import { PageHeader } from "@/components/layout/page-header"
import { SettingsManager } from "@/modules/settings/components/settings-manager/settings-manager"
import { useCreateDrawer } from "@/providers/create-drawer"

import { TransactionsSkeleton } from "../components/transactions-skeleton/transactions-skeleton"
import { TransactionsTable } from "../components/transactions-table"
import { useTransactionsQuery } from "../queries/transactions.queries"
import {
  LoadingState,
  ManageCategoriesButton,
} from "./transactions-page.styles"

export default function TransactionsPage() {
  const { data: transactions, isLoading } = useTransactionsQuery()

  const { open } = useCreateDrawer()

  function handleManageSettings() {
    open("Categorias e formas de pagamento", <SettingsManager />)
  }

  return (
    <>
      <PageHeader
        title="Transações"
        subtitle="Entradas, saídas e contas fixas do mês."
        actions={
          <ManageCategoriesButton type="button" onClick={handleManageSettings}>
            <IconSettings size={16} />
            Categorias e pagamentos
          </ManageCategoriesButton>
        }
      />

      {isLoading && <TransactionsSkeleton />}

      {!isLoading && transactions && <TransactionsTable />}
    </>
  )
}
