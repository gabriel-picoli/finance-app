"use client"

import { AppShell } from "@/components/layout/app-shell"
import { CreateDrawerProvider } from "@/providers/create-drawer"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <CreateDrawerProvider>
      <AppShell>{children}</AppShell>
    </CreateDrawerProvider>
  )
}
