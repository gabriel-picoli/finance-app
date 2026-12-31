"use client"

import Image from "next/image"

import { isApiError } from "@/api"
import { EmptyState } from "@/components/empty-state"
import { ErrorState } from "@/components/error-state"
import { PageHeader } from "@/components/layout/page-header"

import { CreditCardSkeleton } from "../components/credit-card-skeleton/"
import { CreditCardsItem } from "../components/credit-cards-item/credit-cards-item"
import { useCreditCardsQuery } from "../queries/credit-cards.queries"
import { CardsGrid } from "./credit-cards.styles"

export default function CreditCardsPage() {
  const {
    data: cards,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useCreditCardsQuery()

  return (
    <>
      <PageHeader
        title="Cartões de crédito"
        subtitle="Gerencie seus cartões, limites e faturas em aberto."
      />

      {isLoading && (
        <CardsGrid>
          {[0, 1, 2].map((item) => (
            <CreditCardSkeleton key={item} />
          ))}
        </CardsGrid>
      )}

      {!isLoading && isError && (
        <ErrorState
          title="Não foi possível carregar seus cartões"
          description={
            isApiError(error)
              ? error.message
              : "Ocorreu um erro inesperado ao buscar seus cartões. Tente novamente."
          }
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
      )}

      {!isLoading && !isError && cards && cards.length === 0 && (
        <EmptyState
          illustration={
            <Image
              src="/illustrations/empty-state.svg"
              alt=""
              width={260}
              height={220}
            />
          }
          title="Nenhum cartão cadastrado"
          description='Adicione seu primeiro cartão clicando em "Novo cartão" para acompanhar limites e faturas.'
        />
      )}

      {!isLoading && !isError && cards && cards.length > 0 && (
        <CardsGrid>
          {cards.map((card) => (
            <CreditCardsItem key={card.id} card={card} />
          ))}
        </CardsGrid>
      )}
    </>
  )
}
