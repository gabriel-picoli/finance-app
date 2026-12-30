export const balanceAdjustmentsKeys = {
  all: ["balance-adjustments"] as const,
  lists: () => [...balanceAdjustmentsKeys.all, "list"] as const,
}
