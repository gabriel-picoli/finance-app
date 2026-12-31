"use client"

import { useMemo } from "react"

import { useBalanceAdjustmentsQuery } from "@/modules/balance-adjustments/queries/balance-adjustments.queries"
import { useTransfersQuery } from "@/modules/transfers/queries/transfers.queries"

import { useTransactionsQuery } from "../queries/transactions.queries"
import type { TransactionsFilter } from "../services/transactions.service"
import type { TimelineItem } from "../types/timeline-item.types"

export function useTimeline(filter?: TransactionsFilter) {
  const transactionsQuery = useTransactionsQuery(filter)
  const transfersQuery = useTransfersQuery(filter)
  const adjustmentsQuery = useBalanceAdjustmentsQuery(filter)

  const items = useMemo<TimelineItem[]>(() => {
    const transactionItems: TimelineItem[] = (transactionsQuery.data ?? []).map(
      (data) => ({ kind: "transaction", data }),
    )

    const transferItems: TimelineItem[] = (transfersQuery.data ?? []).map(
      (data) => ({ kind: "transfer", data }),
    )

    const adjustmentItems: TimelineItem[] = (adjustmentsQuery.data ?? []).map(
      (data) => ({ kind: "adjustment", data }),
    )

    return [...transactionItems, ...transferItems, ...adjustmentItems].sort(
      (a, b) =>
        new Date(b.data.date).getTime() - new Date(a.data.date).getTime(),
    )
  }, [transactionsQuery.data, transfersQuery.data, adjustmentsQuery.data])

  return {
    items,
    isLoading:
      transactionsQuery.isLoading ||
      transfersQuery.isLoading ||
      adjustmentsQuery.isLoading,
  }
}
