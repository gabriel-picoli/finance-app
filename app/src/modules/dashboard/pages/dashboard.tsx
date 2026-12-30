"use client"

import { useRouter } from "next/navigation"
import { useCallback, useState } from "react"
import { useTheme } from "styled-components"

import { isApiError } from "@/api"
import { ErrorState } from "@/components/error-state"
import { PageHeader } from "@/components/layout/page-header"
import { Skeleton } from "@/components/skeleton-loading"
import { formatFullDate } from "@/utils/date.utils"

import {
  AccountsWidget,
  BalanceOverview,
  BottomCardsRow,
  CategoryBreakdown,
  DashboardGrid,
  GoalsTracker,
  MainColumn,
  MonthlyLimit,
  PortfolioSummary,
  RecentTransactions,
  SideColumn,
} from "../components"
import { CreditCardsWidget } from "../components/credit-cards-widget/credit-cards-widget"
import {
  EmptyContent,
  LoadingCards,
} from "../components/dashboard-state.styles"
import { PeriodFilter } from "../components/period-filter"
import { useDashboardSummaryQuery } from "../queries/dashboard.queries"
import type {
  DashboardFilter,
  DashboardSummary,
} from "../types/dashboard.types"

function DashboardLoading() {
  const theme = useTheme()

  const height = theme.spacing["6"]

  const cardHeight = theme.spacing["24"]

  return (
    <LoadingCards role="status" aria-label="Carregando dashboard">
      {[0, 1, 2, 3].map((item) => (
        <Skeleton key={item} height={cardHeight} width="100%" />
      ))}
      <Skeleton height={height} width="100%" />
    </LoadingCards>
  )
}

export default function DashboardPage() {
  const [filter, setFilter] = useState<DashboardFilter>({
    period: "current-month",
  })
  const onFilterChange = useCallback((nextFilter: DashboardFilter) => {
    setFilter((current) =>
      current.period === nextFilter.period &&
      current.from === nextFilter.from &&
      current.to === nextFilter.to
        ? current
        : nextFilter,
    )
  }, [])

  const isCustomRangeReady =
    filter.period !== "custom" || Boolean(filter.from && filter.to)

  const { data, isLoading, isError, error, refetch, isFetching } =
    useDashboardSummaryQuery(filter, isCustomRangeReady)
  const today = formatFullDate()

  return (
    <>
      <PageHeader
        title="Visão geral"
        subtitle={`${today}${data ? ` · ${data.period.label}` : ""}`}
        actions={<PeriodFilter onChange={onFilterChange} />}
      />

      {isLoading && <DashboardLoading />}

      {isError && (
        <ErrorState
          title="Não foi possível carregar o dashboard"
          description={
            isApiError(error)
              ? error.message
              : "Ocorreu um erro inesperado ao buscar seus dados. Tente novamente."
          }
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      )}

      {filter.period === "custom" && !isCustomRangeReady && (
        <EmptyContent>
          Selecione as datas inicial e final do intervalo.
        </EmptyContent>
      )}

      {!isLoading && !isError && data && <DashboardContent data={data} />}
    </>
  )
}

function DashboardContent({ data }: { data: DashboardSummary }) {
  const router = useRouter()

  return (
    <DashboardGrid>
      <MainColumn>
        <BalanceOverview
          totalBalance={data.totalBalance}
          cashflow={data.cashflow}
          kpis={data.kpis}
        />

        <MonthlyLimit
          spent={data.monthlyLimit.spent}
          limit={data.monthlyLimit.limit}
        />

        <BottomCardsRow>
          <CategoryBreakdown categories={data.categories} />

          <PortfolioSummary
            total={data.portfolio.total}
            savedPercent={data.portfolio.savedPercent}
            slices={data.portfolio.slices}
          />

          <GoalsTracker goals={data.goals} />
        </BottomCardsRow>
      </MainColumn>

      <SideColumn>
        <CreditCardsWidget />

        <AccountsWidget accounts={data.accounts} />

        <RecentTransactions
          transactions={data.recentTransactions}
          onViewAll={() => router.push("/transactions")}
        />
      </SideColumn>
    </DashboardGrid>
  )
}
