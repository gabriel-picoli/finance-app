import axios, { type AxiosError } from "axios"

import { type ApiErrorResponse, createApiError } from "./errors.api"

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080",
  withCredentials: true,
})

apiClient.interceptors.response.use(
  (response) => response,

  (error: AxiosError<ApiErrorResponse>) => {
    if (error.response?.data) {
      const apiError = createApiError(error.response.data)

      if (apiError.isUnauthorized && typeof window !== "undefined") {
        if (!window.location.pathname.startsWith("/login")) {
          window.location.href = "/login"
        }
      }

      if (error.response.status >= 500) {
        return Promise.reject(
          createApiError({
            ...error.response.data,
            message:
              "Tivemos um problema no servidor. Tente novamente em instantes.",
          }),
        )
      }

      return Promise.reject(apiError)
    }

    return Promise.reject(
      createApiError({
        message:
          "Não foi possível conectar ao servidor. Verifique sua internet e tente novamente.",
        error: "NetworkError",
        statusCode: 0,
      }),
    )
  },
)
