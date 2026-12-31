import type { BalanceAdjustmentsFilter } from "../services/balance-adjustments.service"

export const balanceAdjustmentsKeys = {
  all: ["balance-adjustments"] as const,
  lists: () => [...balanceAdjustmentsKeys.all, "list"] as const,
  list: (filter?: BalanceAdjustmentsFilter) =>
    [...balanceAdjustmentsKeys.lists(), filter ?? {}] as const,
}
