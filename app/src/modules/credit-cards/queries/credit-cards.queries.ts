import { useQuery } from "@tanstack/react-query"

import { creditCardsService } from "../services/credit-cards.service"
import { creditCardsKeys } from "./credit-cards.keys"

export function useCreditCardsQuery() {
  return useQuery({
    queryKey: creditCardsKeys.all,
    queryFn: creditCardsService.findAll,
  })
}

export function useCreditCardQuery(id: string) {
  return useQuery({
    queryKey: creditCardsKeys.detail(id),
    queryFn: () => creditCardsService.findOne(id),
    enabled: Boolean(id),
  })
}
