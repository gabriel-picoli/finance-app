"use client"

import Image from "next/image"
import { EmptyState } from "@/components/empty-state"
import { formatCurrency } from "@/utils/currency.utils"
import { AccountCard } from "../accounts/components/account-card"
import { useAccountsQuery } from "../accounts/queries/accounts.queries"
import {
  AccountsGrid,
  LoadingState,
  PageHeader,
  PageSubtitle,
  PageTitle,
  TotalBadge,
} from "./accounts-page.styles"

export default function AccountsPage() {
  const { data: accounts, isLoading } = useAccountsQuery()

  const total =
    accounts?.reduce((sum, account) => sum + account.balance, 0) ?? 0

  return (
    <div>
      <PageHeader>
        <div>
          <PageTitle>Contas e caixinhas</PageTitle>

          <PageSubtitle>
            Acompanhe onde seu dinheiro está, banco por banco.
          </PageSubtitle>
        </div>

        {accounts && accounts.length > 0 && (
          <TotalBadge>Patrimônio total: {formatCurrency(total)}</TotalBadge>
        )}
      </PageHeader>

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
    </div>
  )
}
