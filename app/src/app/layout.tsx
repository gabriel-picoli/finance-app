import type { Metadata } from "next"
import { Sora } from "next/font/google"
import { ReactNode } from "react"
import { QueryProvider } from "@/providers/QueryProvider"
import StyledComponentsRegistry from "@/styles/registry"

const sora = Sora({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: "Finance App",
  description: "Gerenciamento financeiro pessoal",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={sora.variable}>
        <QueryProvider>
          <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
        </QueryProvider>
      </body>
    </html>
  )
}
