import { useQuery } from "@tanstack/react-query"

import {
  type TransactionsFilter,
  transactionsService,
} from "../services/transactions.service"
import { transactionsKeys } from "./transactions.keys"

export function useTransactionsQuery(filter?: TransactionsFilter) {
  return useQuery({
    queryKey: transactionsKeys.list(filter),
    queryFn: () => transactionsService.findAll(filter),
  })
}

export function useTransactionQuery(id: string) {
  return useQuery({
    queryKey: transactionsKeys.detail(id),
    queryFn: () => transactionsService.findOne(id),
    enabled: Boolean(id),
  })
}
