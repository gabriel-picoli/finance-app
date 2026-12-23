export interface ApiErrorResponse {
  message: string | string[]
  error: string
  statusCode: number
}

export interface ApiError {
  message: string
  messages: string[]
  errorType: string
  statusCode: number
  isValidationError: boolean
  isUnauthorized: boolean
  isForbidden: boolean
  isNotFound: boolean
  isConflict: boolean
}

export function createApiError(response: ApiErrorResponse): ApiError {
  const messages = Array.isArray(response.message)
    ? response.message
    : [response.message]

  const statusCode = response.statusCode

  return {
    message: messages[0],
    messages,
    errorType: response.error,
    statusCode,
    isValidationError: statusCode === 400,
    isUnauthorized: statusCode === 401,
    isForbidden: statusCode === 403,
    isNotFound: statusCode === 404,
    isConflict: statusCode === 409,
  }
}

export function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === "object" &&
    error !== null &&
    "statusCode" in error &&
    "message" in error &&
    "messages" in error &&
    typeof (error as ApiError).statusCode === "number"
  )
}
