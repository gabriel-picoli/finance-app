import { useQuery } from "@tanstack/react-query"

import {
  type TransfersFilter,
  transfersService,
} from "../services/transfers.service"
import { transfersKeys } from "./transfers.keys"

export function useTransfersQuery(filter?: TransfersFilter) {
  return useQuery({
    queryKey: transfersKeys.list(filter),
    queryFn: () => transfersService.findAll(filter),
  })
}
