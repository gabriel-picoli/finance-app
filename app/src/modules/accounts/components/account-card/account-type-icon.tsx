import {
  IconBuildingBank,
  IconCash,
  IconChartLine,
  IconPigMoney,
} from "@tabler/icons-react"

import type { AccountType } from "../../types/account.types"

const typeIcons: Record<AccountType, typeof IconBuildingBank> = {
  CHECKING: IconBuildingBank,
  SAVINGS_BOX: IconPigMoney,
  BROKERAGE: IconChartLine,
  CASH: IconCash,
}

const typeLabels: Record<AccountType, string> = {
  CHECKING: "Conta corrente",
  SAVINGS_BOX: "Caixinha",
  BROKERAGE: "Corretora",
  CASH: "Dinheiro em espécie",
}

type AccountTypeIconProps = {
  type: AccountType
  color: string
}

export function AccountTypeIcon({ type, color }: AccountTypeIconProps) {
  const Icon = typeIcons[type]
  return <Icon size={20} stroke={1.75} color={color} />
}

export function getAccountTypeLabel(type: AccountType) {
  return typeLabels[type]
}
