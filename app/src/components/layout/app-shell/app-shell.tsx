import type { PropsWithChildren } from "react"
import { Header } from "../header/header"
import { Sidebar } from "../sidebar"
import { ContentColumn, MainContent, ShellContainer } from "./app-shell.styles"

export function AppShell({ children }: PropsWithChildren) {
  return (
    <ShellContainer>
      <Sidebar />

      <ContentColumn>
        <Header />
        
        <MainContent>{children}</MainContent>
      </ContentColumn>
    </ShellContainer>
  )
}
