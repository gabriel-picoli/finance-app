import type { TransfersFilter } from "../services/transfers.service"

export const transfersKeys = {
  all: ["transfers"] as const,
  lists: () => [...transfersKeys.all, "list"] as const,
  list: (filter?: TransfersFilter) =>
    [...transfersKeys.lists(), filter ?? {}] as const,
}
