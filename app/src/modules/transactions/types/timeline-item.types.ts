import type { Transfer } from "@/modules/transfers/types/transfer.types"

import type { Transaction } from "./transaction.types"

export type TimelineItem =
  | { kind: "transaction"; data: Transaction }
  | { kind: "transfer"; data: Transfer }

export function getTimelineDate(item: TimelineItem): string {
  return item.kind === "transaction" ? item.data.date : item.data.date
}
