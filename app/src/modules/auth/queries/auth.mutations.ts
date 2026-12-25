import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"

import { authService } from "../services/auth.service"
import type { LoginInput, RegisterInput } from "../types/auth.types"
import { authKeys } from "./auth.keys"

export function useRegisterMutation() {
  const router = useRouter()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: RegisterInput) => authService.register(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.me() })

      router.push("/dashboard")
    },
  })
}

export function useLoginMutation() {
  const router = useRouter()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: LoginInput) => authService.login(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.me() })

      router.push("/dashboard")
    },
  })
}
