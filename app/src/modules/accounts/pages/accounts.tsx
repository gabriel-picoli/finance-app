"use client"

import { IconWallet } from "@tabler/icons-react"
import Image from "next/image"
import { useMemo } from "react"

import { isApiError } from "@/api"
import { EmptyState } from "@/components/empty-state"
import { ErrorState } from "@/components/error-state"
import { PageHeader } from "@/components/layout/page-header"
import { formatCurrency } from "@/utils/currency.utils"

import { AccountCard } from "../components/account-card"
import { AccountsSkeleton } from "../components/accounts-skeleton"
import { useAccountsQuery } from "../queries/accounts.queries"
import { AccountType } from "../types/account.types"
import {
  AccountSection,
  AccountsGrid,
  SectionCount,
  SectionHeader,
  SectionSubtotal,
  SectionsContainer,
  SectionTitle,
  SectionTitleGroup,
  TotalIconBox,
  TotalInfo,
  TotalLabel,
  TotalSummary,
  TotalValue,
} from "./accounts-page.styles"

const ACCOUNT_TYPE_LABELS: Record<AccountType, string> = {
  CHECKING: "Contas correntes",
  SAVINGS_BOX: "Caixinhas e reservas",
  BROKERAGE: "Corretoras e investimentos",
  CASH: "Dinheiro em mãos",
}

const ACCOUNT_TYPE_ORDER: AccountType[] = [
  "CHECKING",
  "SAVINGS_BOX",
  "BROKERAGE",
  "CASH",
]

export default function AccountsPage() {
  const {
    data: accounts,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAccountsQuery()

  const total =
    accounts?.reduce((sum, account) => sum + account.balance, 0) ?? 0

  const sections = useMemo(() => {
    if (!accounts || accounts.length === 0) return []

    const grouped = accounts.reduce<Record<string, typeof accounts>>(
      (acc, account) => {
        const key = account.type

        if (!acc[key]) acc[key] = []

        acc[key].push(account)

        return acc
      },
      {},
    )

    return ACCOUNT_TYPE_ORDER.filter((type) => grouped[type]?.length).map(
      (type) => {
        const items = grouped[type]
        const subtotal = items.reduce(
          (sum, account) => sum + account.balance,
          0,
        )

        return {
          type,
          title: ACCOUNT_TYPE_LABELS[type],
          items,
          subtotal,
        }
      },
    )
  }, [accounts])

  return (
    <>
      <PageHeader
        title="Contas e caixinhas"
        subtitle="Acompanhe onde seu dinheiro está, banco por banco."
        actions={
          !isError &&
          accounts &&
          accounts.length > 0 && (
            <TotalSummary>
              <TotalIconBox>
                <IconWallet size={18} />
              </TotalIconBox>

              <TotalInfo>
                <TotalLabel>Patrimônio total:</TotalLabel>
                <TotalValue>{formatCurrency(total)}</TotalValue>
              </TotalInfo>
            </TotalSummary>
          )
        }
      />

      {isLoading && <AccountsSkeleton />}

      {isError && (
        <ErrorState
          title="Não foi possível carregar suas contas"
          description={
            isApiError(error)
              ? error.message
              : "Ocorreu um erro inesperado ao buscar suas contas. Tente novamente."
          }
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      )}

      {!isLoading && !isError && accounts && accounts.length === 0 && (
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

      {!isLoading && !isError && sections.length > 0 && (
        <SectionsContainer>
          {sections.map((section) => (
            <AccountSection key={section.type}>
              <SectionHeader>
                <SectionTitleGroup>
                  <SectionTitle>{section.title}</SectionTitle>
                  <SectionCount>{section.items.length}</SectionCount>
                </SectionTitleGroup>

                <SectionSubtotal>
                  {formatCurrency(section.subtotal)}
                </SectionSubtotal>
              </SectionHeader>

              <AccountsGrid>
                {section.items.map((account) => (
                  <AccountCard key={account.id} account={account} />
                ))}
              </AccountsGrid>
            </AccountSection>
          ))}
        </SectionsContainer>
      )}
    </>
  )
}
