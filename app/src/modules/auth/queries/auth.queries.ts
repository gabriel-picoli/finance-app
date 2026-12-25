import { useQuery } from "@tanstack/react-query"

import { authService } from "../services/auth.service"
import { authKeys } from "./auth.keys"

export function useCurrentUserQuery() {
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: authService.me,
    retry: false,
    // nao deixa o react-query tratar 401 como erro "fatal" pra UI,
    // pq "nao logado" eh um estado normal, nao uma falha
    throwOnError: false,
  })
}
