import { QueryClient } from "@tanstack/react-query"

import { isApiError } from "@/api"

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minuto

      retry: (failureCount, error) => {
        if (isApiError(error)) {
          if (
            error.isUnauthorized ||
            error.isForbidden ||
            error.isValidationError ||
            error.isNotFound
          ) {
            return false
          }
        }

        return failureCount < 1
      },
    },

    mutations: {
      retry: false,
    },
  },
})
