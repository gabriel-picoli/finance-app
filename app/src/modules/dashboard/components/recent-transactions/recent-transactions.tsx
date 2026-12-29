"use client"

import {
  IconArrowBackUp,
  IconArrowDownLeft,
  IconArrowUpRight,
} from "@tabler/icons-react"

import { Tooltip } from "@/components/tooltip/tooltip"
import { formatCurrency } from "@/utils/currency.utils"
import { formatDateShort } from "@/utils/date.utils"

import type { RecentTransaction } from "../../types/dashboard.types"
import { EmptyContent } from "../dashboard-state.styles"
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

  if (type === "REFUND") return <IconArrowBackUp size={16} />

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

      {transactions.length === 0 ? (
        <EmptyContent>Nenhuma transação no período selecionado.</EmptyContent>
      ) : (
        <TransactionsList>
          {transactions.map((tx) => (
            <TransactionRow key={tx.id}>
              <TransactionLeft>
                <TypeIcon $type={tx.type}>
                  {getTransactionIcon(tx.type)}
                </TypeIcon>

                <TransactionMeta>
                  <Tooltip content={tx.title} onlyWhenTruncated>
                    <TransactionTitle>{tx.title}</TransactionTitle>
                  </Tooltip>

                  <TransactionDetails>
                    {tx.category} · {formatDateShort(tx.date)}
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
      )}
    </DashboardCard>
  )
}
