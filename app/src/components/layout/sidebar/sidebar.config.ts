import {
  IconCashBanknoteDollar,
  IconChartPie,
  IconLayoutDashboard,
  IconWallet,
} from "@tabler/icons-react"

export const sidebarNavItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: IconLayoutDashboard,
  },
  {
    label: "Transações",
    href: "/transactions",
    icon: IconCashBanknoteDollar,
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
