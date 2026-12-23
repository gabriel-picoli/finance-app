export interface RegisterInput {
  email: string
  password: string
  name: string
}

export interface LoginInput {
  email: string
  password: string
}

export interface AuthenticatedUser {
  userId: string
  email: string
}

export interface AuthMessageResponse {
  message: string
}
