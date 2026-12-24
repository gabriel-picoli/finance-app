import { apiClient } from "@/api"

import type {
  AuthenticatedUser,
  AuthMessageResponse,
  LoginInput,
  RegisterInput,
} from "../types/auth.types"

export const authService = {
  register: async (input: RegisterInput) => {
    const { data } = await apiClient.post<AuthMessageResponse>(
      "/auth/register",
      input,
    )

    return data
  },

  login: async (input: LoginInput) => {
    const { data } = await apiClient.post<AuthMessageResponse>(
      "/auth/login",
      input,
    )

    return data
  },

  me: async () => {
    const { data } = await apiClient.get<AuthenticatedUser>("/auth/me")

    return data
  },
}
