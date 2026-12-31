import {
  IconCashBanknoteDollar,
  IconChartPie,
  IconCreditCard,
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
    label: "Cartões de crédito",
    href: "/credit-cards",
    icon: IconCreditCard,
  },
  {
    label: "Investimentos",
    href: "/investments",
    icon: IconChartPie,
  },
] as const
