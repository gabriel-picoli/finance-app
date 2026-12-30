import type { BalanceAdjustment } from "@/modules/balance-adjustments/types/balance-adjustment.types"
import type { Transfer } from "@/modules/transfers/types/transfer.types"

import type { Transaction } from "./transaction.types"

export type TimelineItem =
  | { kind: "transaction"; data: Transaction }
  | { kind: "transfer"; data: Transfer }
  | { kind: "adjustment"; data: BalanceAdjustment }

export function getTimelineDate(item: TimelineItem): string {
  return item.data.date
}
