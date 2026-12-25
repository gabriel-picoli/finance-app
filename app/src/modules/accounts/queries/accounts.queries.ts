import { useQuery } from "@tanstack/react-query"

import { accountsService } from "../services/accounts.service"
import { accountsKeys } from "./accounts.keys"

export function useAccountsQuery() {
  return useQuery({
    queryKey: accountsKeys.lists(),
    queryFn: accountsService.findAll,
  })
}

export function useAccountQuery(id: string) {
  return useQuery({
    queryKey: accountsKeys.detail(id),
    queryFn: () => accountsService.findOne(id),
    enabled: Boolean(id),
  })
}
