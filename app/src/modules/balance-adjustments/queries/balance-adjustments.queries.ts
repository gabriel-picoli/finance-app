import { useQuery } from "@tanstack/react-query"

import { balanceAdjustmentsService } from "../services/balance-adjustments.service"
import { balanceAdjustmentsKeys } from "./balance-adjustments.keys"

export function useBalanceAdjustmentsQuery() {
  return useQuery({
    queryKey: balanceAdjustmentsKeys.lists(),
    queryFn: balanceAdjustmentsService.findAll,
  })
}
