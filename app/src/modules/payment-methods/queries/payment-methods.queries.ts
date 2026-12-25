import { useQuery } from "@tanstack/react-query"

import { paymentMethodsService } from "../services/payment-methods.service"
import { paymentMethodsKeys } from "./payment-methods.keys"

export function usePaymentMethodsQuery() {
  return useQuery({
    queryKey: paymentMethodsKeys.lists(),
    queryFn: paymentMethodsService.findAll,
  })
}
