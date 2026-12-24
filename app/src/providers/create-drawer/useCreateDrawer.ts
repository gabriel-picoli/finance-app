import { useContext } from "react"

import { CreateDrawerContext } from "./create-drawer.context"

export function useCreateDrawer() {
  const context = useContext(CreateDrawerContext)

  if (!context) {
    throw new Error(
      "useCreateDrawer deve ser usado dentro de CreateDrawerProvider",
    )
  }

  return context
}
