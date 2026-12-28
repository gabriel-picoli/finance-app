import { useQuery } from "@tanstack/react-query"

import { transfersService } from "../services/transfers.service"
import { transfersKeys } from "./transfers.keys"

export function useTransfersQuery() {
  return useQuery({
    queryKey: transfersKeys.lists(),
    queryFn: transfersService.findAll,
  })
}
