"use client"

import {
  IconBuildingBank,
  IconChartLine,
  IconPigMoney,
} from "@tabler/icons-react"

import { formatCurrency } from "@/utils/currency.utils"

import type { AccountSummary } from "../../types/dashboard.types"
import { CardHeader, CardSubtitle, CardTitle, DashboardCard } from "../layout"
import {
  AccountBalance,
  AccountDot,
  AccountLeft,
  AccountMeta,
  AccountName,
  AccountRow,
  AccountsList,
  AccountType,
  TotalLabel,
  TotalRow,
  TotalValue,
} from "./accounts-widget.styles"

function getAccountIcon(type: AccountSummary["type"]) {
  if (type === "savings") return <IconPigMoney size={18} />

  if (type === "investment") return <IconChartLine size={18} />

  return <IconBuildingBank size={18} />
}

interface AccountsWidgetProps {
  accounts: AccountSummary[]
}

export function AccountsWidget({ accounts }: AccountsWidgetProps) {
  const total = accounts.reduce((acc, item) => acc + item.balance, 0)

  return (
    <DashboardCard>
      <CardHeader>
        <div>
          <CardTitle>Contas e corretoras</CardTitle>
          <CardSubtitle>Saldos consolidados</CardSubtitle>
        </div>
      </CardHeader>

      <AccountsList>
        {accounts.map((account) => (
          <AccountRow key={account.id}>
            <AccountLeft>
              <AccountDot $color={account.color}>
                {getAccountIcon(account.type)}
              </AccountDot>

              <AccountMeta>
                <AccountName>{account.name}</AccountName>
                <AccountType>{account.institution}</AccountType>
              </AccountMeta>
            </AccountLeft>

            <AccountBalance>{formatCurrency(account.balance)}</AccountBalance>
          </AccountRow>
        ))}
      </AccountsList>

      <TotalRow>
        <TotalLabel>Patrimônio total</TotalLabel>
        <TotalValue>{formatCurrency(total)}</TotalValue>
      </TotalRow>
    </DashboardCard>
  )
}
