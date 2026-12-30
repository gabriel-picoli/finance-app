"use client"

import { IconSettings } from "@tabler/icons-react"

import { isApiError } from "@/api"
import { ErrorState } from "@/components/error-state"
import { PageHeader } from "@/components/layout/page-header"
import { SettingsManager } from "@/modules/settings/components/settings-manager/settings-manager"
import { useCreateDrawer } from "@/providers/create-drawer"

import { TransactionsSkeleton } from "../components/transactions-skeleton/transactions-skeleton"
import { TransactionsTable } from "../components/transactions-table"
import { useTransactionsQuery } from "../queries/transactions.queries"
import { ManageCategoriesButton } from "./transactions-page.styles"

export default function TransactionsPage() {
  const {
    data: transactions,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useTransactionsQuery()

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

      {!isLoading && isError && (
        <ErrorState
          title="Não foi possível carregar suas transações"
          description={
            isApiError(error)
              ? error.message
              : "Ocorreu um erro inesperado ao buscar suas movimentações. Tente novamente."
          }
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      )}

      {!isLoading && !isError && transactions && <TransactionsTable />}
    </>
  )
}
