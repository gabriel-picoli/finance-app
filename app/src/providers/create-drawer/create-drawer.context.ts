import type { ReactNode } from "react"
import { createContext } from "react"

export type CreateDrawerContextValue = {
  isOpen: boolean
  title: string
  content: ReactNode
  open: (title: string, content: ReactNode) => void
  close: () => void
}

export const CreateDrawerContext =
  createContext<CreateDrawerContextValue | null>(null)
