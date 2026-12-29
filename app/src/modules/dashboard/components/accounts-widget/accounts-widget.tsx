"use client"

import {
  IconBuildingBank,
  IconCash,
  IconChartLine,
  IconChevronDown,
  IconChevronUp,
  IconPigMoney,
} from "@tabler/icons-react"
import { useState } from "react"
import { useTheme } from "styled-components"

import { Tooltip } from "@/components/tooltip/tooltip"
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
  ToggleButton,
  TotalLabel,
  TotalRow,
  TotalValue,
} from "./accounts-widget.styles"

const MAX_VISIBLE_ACCOUNTS = 4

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
  const [expanded, setExpanded] = useState(false)

  const total = accounts.reduce((acc, item) => acc + item.balance, 0)

  const hasOverflow = accounts.length > MAX_VISIBLE_ACCOUNTS

  const visibleAccounts = expanded
    ? accounts
    : accounts.slice(0, MAX_VISIBLE_ACCOUNTS)

  const hiddenCount = accounts.length - MAX_VISIBLE_ACCOUNTS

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
          {visibleAccounts.map((account) => (
            <AccountRow key={account.id}>
              <AccountLeft>
                <AccountDot $color={account.color ?? theme.colors.primary}>
                  {getAccountIcon(account.type)}
                </AccountDot>

                <AccountMeta>
                  <Tooltip content={account.name} onlyWhenTruncated>
                    <AccountName>{account.name}</AccountName>
                  </Tooltip>
                  <AccountType>{account.institution}</AccountType>
                </AccountMeta>
              </AccountLeft>

              <AccountBalance>{formatCurrency(account.balance)}</AccountBalance>
            </AccountRow>
          ))}

          {hasOverflow && (
            <ToggleButton
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? (
                <>
                  Mostrar menos
                  <IconChevronUp size={14} />
                </>
              ) : (
                <>
                  Ver mais {hiddenCount}{" "}
                  {hiddenCount === 1 ? "conta" : "contas"}
                  <IconChevronDown size={14} />
                </>
              )}
            </ToggleButton>
          )}
        </AccountsList>
      )}

      <TotalRow>
        <TotalLabel>Total das contas</TotalLabel>
        <TotalValue>{formatCurrency(total)}</TotalValue>
      </TotalRow>
    </DashboardCard>
  )
}
