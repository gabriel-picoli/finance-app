"use client"

import { IconSettings } from "@tabler/icons-react"
import { useCallback, useState } from "react"

import { isApiError } from "@/api"
import { ErrorState } from "@/components/error-state"
import { PageHeader } from "@/components/layout/page-header"
import { PeriodFilter } from "@/modules/dashboard/components/period-filter"
import type { DashboardFilter } from "@/modules/dashboard/types/dashboard.types"
import { SettingsManager } from "@/modules/settings/components/settings-manager/settings-manager"
import { useCreateDrawer } from "@/providers/create-drawer"
import { getSaoPauloDateString } from "@/utils/date.utils"

import { TransactionsSkeleton } from "../components/transactions-skeleton/transactions-skeleton"
import { TransactionsTable } from "../components/transactions-table"
import { useTransactionsQuery } from "../queries/transactions.queries"
import type { TransactionsFilter } from "../services/transactions.service"
import { ManageCategoriesButton } from "./transactions-page.styles"

function getMonthFilter(period: "current-month" | "previous-month") {
  const [year, month] = getSaoPauloDateString()
    .split("-")
    .map(Number)
  const monthStart = new Date(
    Date.UTC(year, month - 1 + (period === "previous-month" ? -1 : 0), 1),
  )
  const targetYear = monthStart.getUTCFullYear()
  const targetMonth = monthStart.getUTCMonth() + 1
  const lastDay = new Date(Date.UTC(targetYear, targetMonth, 0)).getUTCDate()
  const formattedMonth = targetMonth.toString().padStart(2, "0")

  return {
    from: `${targetYear}-${formattedMonth}-01`,
    to: `${targetYear}-${formattedMonth}-${lastDay.toString().padStart(2, "0")}`,
  }
}

export default function TransactionsPage() {
  const [filter, setFilter] = useState<TransactionsFilter>(() =>
    getMonthFilter("current-month"),
  )

  const onFilterChange = useCallback((nextFilter: DashboardFilter) => {
    if (
      nextFilter.period === "custom" &&
      (!nextFilter.from || !nextFilter.to)
    ) {
      return
    }

    const nextRange =
      nextFilter.period === "custom"
        ? { from: nextFilter.from, to: nextFilter.to }
        : getMonthFilter(nextFilter.period)

    setFilter((current) =>
      current.from === nextRange.from && current.to === nextRange.to
        ? current
        : nextRange,
    )
  }, [])

  const {
    data: transactions,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useTransactionsQuery(filter)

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
          <>
            <PeriodFilter onChange={onFilterChange} />
            <ManageCategoriesButton
              type="button"
              onClick={handleManageSettings}
            >
              <IconSettings size={16} />
              Categorias e pagamentos
            </ManageCategoriesButton>
          </>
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

      {!isLoading && !isError && transactions && (
        <TransactionsTable filter={filter} />
      )}
    </>
  )
}
