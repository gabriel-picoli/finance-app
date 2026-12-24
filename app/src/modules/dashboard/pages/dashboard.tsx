"use client"

import { PageHeader } from "@/components/layout/page-header"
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
import { dashboardMock } from "../mocks/dashboard.mock"

export default function DashboardPage() {
  const data = dashboardMock

  const userName = "Gabriel"
  const today = formatFullDate()

  return (
    <>
      <PageHeader
        title={`Olá, ${userName}`}
        subtitle={`${today} · Aqui está o resumo do seu mês`}
      />

      <DashboardGrid>
        <MainColumn>
          <BalanceOverview
            monthLabel={data.monthLabel}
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
          <AccountsWidget accounts={data.accounts} />

          <RecentTransactions
            transactions={data.recentTransactions}
            onViewAll={() => {
              // navegar para /transactions quando a rota estiver pronta
            }}
          />
        </SideColumn>
      </DashboardGrid>
    </>
  )
}
