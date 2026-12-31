import { useQuery } from "@tanstack/react-query"

import {
  type BalanceAdjustmentsFilter,
  balanceAdjustmentsService,
} from "../services/balance-adjustments.service"
import { balanceAdjustmentsKeys } from "./balance-adjustments.keys"

export function useBalanceAdjustmentsQuery(
  filter?: BalanceAdjustmentsFilter,
) {
  return useQuery({
    queryKey: balanceAdjustmentsKeys.list(filter),
    queryFn: () => balanceAdjustmentsService.findAll(filter),
  })
}
