"use client"

import { useMemo } from "react"

import { useTransfersQuery } from "@/modules/transfers/queries/transfers.queries"

import { useTransactionsQuery } from "../queries/transactions.queries"
import type { TimelineItem } from "../types/timeline-item.types"

export function useTimeline() {
  const transactionsQuery = useTransactionsQuery()
  const transfersQuery = useTransfersQuery()

  const items = useMemo<TimelineItem[]>(() => {
    const transactionItems: TimelineItem[] = (transactionsQuery.data ?? []).map(
      (data) => ({ kind: "transaction", data }),
    )

    const transferItems: TimelineItem[] = (transfersQuery.data ?? []).map(
      (data) => ({ kind: "transfer", data }),
    )

    return [...transactionItems, ...transferItems].sort(
      (a, b) =>
        new Date(b.data.date).getTime() - new Date(a.data.date).getTime(),
    )
  }, [transactionsQuery.data, transfersQuery.data])

  return {
    items,
    isLoading: transactionsQuery.isLoading || transfersQuery.isLoading,
  }
}
