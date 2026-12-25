"use client"

import Image from "next/image"

import { EmptyState } from "@/components/empty-state"
import { PageHeader } from "@/components/layout/page-header"
import { formatCurrency } from "@/utils/currency.utils"

import { AccountCard } from "../components/account-card"
import { useAccountsQuery } from "../queries/accounts.queries"
import { AccountsGrid, LoadingState, TotalBadge } from "./accounts-page.styles"

export default function AccountsPage() {
  const { data: accounts, isLoading } = useAccountsQuery()

  const total =
    accounts?.reduce((sum, account) => sum + account.balance, 0) ?? 0

  return (
    <>
      <PageHeader
        title="Contas e caixinhas"
        subtitle="Acompanhe onde seu dinheiro está, banco por banco."
        actions={
          accounts &&
          accounts.length > 0 && (
            <TotalBadge>Patrimônio total: {formatCurrency(total)}</TotalBadge>
          )
        }
      />

      {isLoading && <LoadingState>Carregando contas...</LoadingState>}

      {!isLoading && accounts && accounts.length === 0 && (
        <EmptyState
          illustration={
            <Image
              src="/illustrations/empty-state.svg"
              alt=""
              width={280}
              height={238}
            />
          }
          title="Nenhuma conta cadastrada"
          description='Você ainda não tem nenhuma conta cadastrada. Clique em "Nova conta" para começar.'
        />
      )}

      {!isLoading && accounts && accounts.length > 0 && (
        <AccountsGrid>
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </AccountsGrid>
      )}
    </>
  )
}
