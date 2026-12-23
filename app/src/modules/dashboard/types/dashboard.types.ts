export type TransactionType = "income" | "expense" | "investment"

export interface DashboardKpi {
  label: string
  value: number
  previousValue: number
  changePercent: number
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
  percentage: number
  color: string
}

export interface PortfolioSlice {
  id: string
  name: string
  amount: number
  percentage: number
  color: string
}

export interface GoalItem {
  id: string
  name: string
  current: number
  target: number
  group: "short" | "long"
  color: string
}

export interface AccountSummary {
  id: string
  name: string
  institution: string
  type: "checking" | "savings" | "investment"
  balance: number
  color: string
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
  monthLabel: string
  totalBalance: number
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
