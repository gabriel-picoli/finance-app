import type { AccountType } from "@/modules/accounts/types/account.types"
import type { AssetClass } from "@/modules/assets/types/asset.types"

export type TransactionType = "INCOME" | "EXPENSE" | "REFUND"

export type DashboardPeriod = "current-month" | "previous-month" | "custom"

export interface DashboardFilter {
  period: DashboardPeriod
  from?: string
  to?: string
}

export interface DashboardKpi {
  value: number
  previousValue: number
  changePercent: number | null
}

export interface CashflowPoint {
  label: string
  income: number
  expense: number
  saved: number
}

export interface CategorySlice {
  id: string
  name: string
  amount: number
  percentage: number | null
}

export interface PortfolioSlice {
  id: string
  name: string
  amount: number
  percentage: number
}

export interface GoalItem {
  id: string
  name: string
  current: number
  target: number
  group: "short" | "long"
  assetClass: AssetClass | null
}

export interface AccountSummary {
  id: string
  name: string
  institution: string
  type: AccountType
  balance: number
  color: string | null
}

export interface RecentTransaction {
  id: string
  title: string
  category: string
  date: string
  amount: number
  type: TransactionType
}

export interface DashboardSummary {
  period: {
    from: string
    to: string
    label: string
  }
  totalBalance: number
  accountsTotal: number
  kpis: {
    income: DashboardKpi
    expense: DashboardKpi
    saved: DashboardKpi
  }
  cashflow: CashflowPoint[]
  monthlyLimit: {
    spent: number
    limit: number
  }
  categories: CategorySlice[]
  portfolio: {
    total: number
    savedPercent: number
    slices: PortfolioSlice[]
  }
  goals: GoalItem[]
  accounts: AccountSummary[]
  recentTransactions: RecentTransaction[]
}
