import type { ReactNode } from "react"

export type FieldSize = "sm" | "md"

export type BaseFieldProps = {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fieldSize?: FieldSize
}
