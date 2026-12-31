import { TransactionsFilter } from "../services/transactions.service"

export const transactionsKeys = {
  all: ["transactions"] as const,
  lists: () => [...transactionsKeys.all, "list"] as const,
  list: (filter?: TransactionsFilter) =>
    [...transactionsKeys.lists(), filter ?? {}] as const,
  detail: (id: string) => [...transactionsKeys.all, "detail", id] as const,
}
