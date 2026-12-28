"use client"

import {
  IconBuildingBank,
  IconCash,
  IconChartLine,
  IconPigMoney,
} from "@tabler/icons-react"
import { useTheme } from "styled-components"

import { formatCurrency } from "@/utils/currency.utils"

import type { AccountSummary } from "../../types/dashboard.types"
import { EmptyContent } from "../dashboard-state.styles"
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
  if (type === "SAVINGS_BOX") return <IconPigMoney size={18} />

  if (type === "BROKERAGE") return <IconChartLine size={18} />

  if (type === "CASH") return <IconCash size={18} />
  return <IconBuildingBank size={18} />
}

interface AccountsWidgetProps {
  accounts: AccountSummary[]
}

export function AccountsWidget({ accounts }: AccountsWidgetProps) {
  const theme = useTheme()
  const total = accounts.reduce((acc, item) => acc + item.balance, 0)

  return (
    <DashboardCard>
      <CardHeader>
        <div>
          <CardTitle>Contas e corretoras</CardTitle>
          <CardSubtitle>Saldos atuais</CardSubtitle>
        </div>
      </CardHeader>

      {accounts.length === 0 ? (
        <EmptyContent>Nenhuma conta cadastrada.</EmptyContent>
      ) : (
        <AccountsList>
          {accounts.map((account) => (
            <AccountRow key={account.id}>
              <AccountLeft>
                <AccountDot $color={account.color ?? theme.colors.primary}>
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
      )}

      <TotalRow>
        <TotalLabel>Total das contas</TotalLabel>
        <TotalValue>{formatCurrency(total)}</TotalValue>
      </TotalRow>
    </DashboardCard>
  )
}
