import type { ReactNode } from "react"

export interface BaseFieldProps {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}
