import {
  IconChartPie,
  IconLayoutDashboard,
  IconReceipt2,
  IconWallet,
} from "@tabler/icons-react"

export const sidebarNavItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: IconLayoutDashboard,
  },
  {
    label: "Fluxo de caixa",
    href: "/cash-flow",
    icon: IconReceipt2,
  },
  {
    label: "Contas e caixinhas",
    href: "/accounts",
    icon: IconWallet,
  },
  {
    label: "Investimentos",
    href: "/investments",
    icon: IconChartPie,
  },
] as const
