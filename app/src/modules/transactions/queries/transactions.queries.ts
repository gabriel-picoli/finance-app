import { useQuery } from "@tanstack/react-query"

import { transactionsService } from "../services/transactions.service"
import { transactionsKeys } from "./transactions.keys"

export function useTransactionsQuery() {
  return useQuery({
    queryKey: transactionsKeys.lists(),
    queryFn: transactionsService.findAll,
  })
}

export function useTransactionQuery(id: string) {
  return useQuery({
    queryKey: transactionsKeys.detail(id),
    queryFn: () => transactionsService.findOne(id),
    enabled: Boolean(id),
  })
}
