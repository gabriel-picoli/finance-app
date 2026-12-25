"use client"

import {
  IconArrowDownLeft,
  IconArrowUpRight,
  IconTrendingUp,
} from "@tabler/icons-react"

import { formatCurrency } from "@/utils/currency.utils"

import type { RecentTransaction } from "../../types/dashboard.types"
import { CardHeader, CardSubtitle, CardTitle, DashboardCard } from "../layout"
import {
  TransactionAmount,
  TransactionDetails,
  TransactionLeft,
  TransactionMeta,
  TransactionRow,
  TransactionsList,
  TransactionTitle,
  TypeIcon,
  ViewAllButton,
} from "./recent-transactions.styles"

interface RecentTransactionsProps {
  transactions: RecentTransaction[]
  onViewAll?: () => void
}

function getTransactionIcon(type: RecentTransaction["type"]) {
  if (type === "INCOME") return <IconArrowDownLeft size={16} />

  if (type === "INVESTMENT") return <IconTrendingUp size={16} />

  return <IconArrowUpRight size={16} />
}

export function RecentTransactions({
  transactions,
  onViewAll,
}: RecentTransactionsProps) {
  return (
    <DashboardCard>
      <CardHeader>
        <div>
          <CardTitle>Últimas transações</CardTitle>
          <CardSubtitle>Movimentações recentes</CardSubtitle>
        </div>

        <ViewAllButton type="button" onClick={onViewAll}>
          Ver todas
        </ViewAllButton>
      </CardHeader>

      <TransactionsList>
        {transactions.map((tx) => (
          <TransactionRow key={tx.id}>
            <TransactionLeft>
              <TypeIcon $type={tx.type}>{getTransactionIcon(tx.type)}</TypeIcon>

              <TransactionMeta>
                <TransactionTitle>{tx.title}</TransactionTitle>
                <TransactionDetails>
                  {tx.category} · {tx.date}
                </TransactionDetails>
              </TransactionMeta>
            </TransactionLeft>

            <TransactionAmount $type={tx.type}>
              {tx.amount > 0 ? "+" : ""}
              {formatCurrency(tx.amount)}
            </TransactionAmount>
          </TransactionRow>
        ))}
      </TransactionsList>
    </DashboardCard>
  )
}
