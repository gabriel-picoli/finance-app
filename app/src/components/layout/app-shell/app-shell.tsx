import type { PropsWithChildren } from "react"
import { Sidebar } from "../sidebar"
import { MainContent, ShellContainer } from "./app-shell.styles"

export function AppShell({ children }: PropsWithChildren) {
  return (
    <ShellContainer>
      <Sidebar />

      <MainContent>{children}</MainContent>
    </ShellContainer>
  )
}
