"use client"

import { IconEdit, IconTrash } from "@tabler/icons-react"
import { useState } from "react"

import { useCreateDrawer } from "@/providers/create-drawer"
import { formatCurrency } from "@/utils/currency.utils"

import { useDeleteCreditCardMutation } from "../../queries/credit-cards.mutations"
import type { CreditCard } from "../../types/credit-card.types"
import { CreditCardsForm } from "../credit-cards-form/credit-cards-form"
import {
  CardIdentity,
  CardInstitution,
  CardLastDigits,
  CardName,
  CardTopRow,
  CardWrapper,
  ConfirmActions,
  ConfirmButton,
  ConfirmOverlay,
  ConfirmText,
  CreditCardVisual,
  DatesMeta,
  FooterRow,
  InvoiceLabel,
  InvoiceSection,
  InvoiceValue,
  LimitFill,
  LimitFooter,
  LimitSection,
  LimitTrack,
  RowActionButton,
  RowActions,
} from "./credit-cards-item.styles"

interface CreditCardsItemProps {
  card: CreditCard
}

export function CreditCardsItem({ card }: CreditCardsItemProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  const { open, close } = useCreateDrawer()
  const deleteMutation = useDeleteCreditCardMutation()

  const color = card.color ?? "#111111"
  const limit = Number(card.limit)
  const invoiceAmount = Number(card.currentInvoice?.totalAmount ?? 0)
  const available = Math.max(0, limit - invoiceAmount)
  const usagePercent = limit > 0 ? (invoiceAmount / limit) * 100 : 0

  function handleEdit() {
    open(
      "Editar cartão",
      <CreditCardsForm creditCard={card} onSuccess={close} />,
    )
  }

  function handleConfirmDelete() {
    deleteMutation.mutate(card.id, {
      onSettled: () => setConfirmingDelete(false),
    })
  }

  return (
    <CardWrapper>
      <CreditCardVisual $color={color} $confirming={confirmingDelete}>
        {confirmingDelete && (
          <ConfirmOverlay>
            <ConfirmText>Excluir “{card.name}”?</ConfirmText>

            <ConfirmActions>
              <ConfirmButton
                type="button"
                $danger
                disabled={deleteMutation.isPending}
                onClick={handleConfirmDelete}
              >
                Sim
              </ConfirmButton>

              <ConfirmButton
                type="button"
                disabled={deleteMutation.isPending}
                onClick={() => setConfirmingDelete(false)}
              >
                Não
              </ConfirmButton>
            </ConfirmActions>
          </ConfirmOverlay>
        )}

        <CardTopRow>
          <CardIdentity>
            <CardName>{card.name}</CardName>
            <CardInstitution>{card.institution}</CardInstitution>
          </CardIdentity>

          <CardLastDigits>•••• {card.lastDigits}</CardLastDigits>
        </CardTopRow>

        <InvoiceSection>
          <InvoiceLabel>Fatura atual</InvoiceLabel>
          <InvoiceValue>{formatCurrency(invoiceAmount)}</InvoiceValue>
        </InvoiceSection>

        <LimitSection>
          <LimitTrack>
            <LimitFill $percent={usagePercent} />
          </LimitTrack>

          <LimitFooter>
            <span>Disponível: {formatCurrency(available)}</span>
            <span>Limite: {formatCurrency(limit)}</span>
          </LimitFooter>
        </LimitSection>
      </CreditCardVisual>

      <FooterRow>
        <DatesMeta>
          <span>
            Fecha dia <strong>{card.closingDay}</strong>
          </span>
          <span>·</span>
          <span>
            Vence dia <strong>{card.dueDay}</strong>
          </span>
        </DatesMeta>

        <RowActions>
          <RowActionButton
            type="button"
            onClick={handleEdit}
            aria-label={`Editar ${card.name}`}
          >
            <IconEdit size={15} />
          </RowActionButton>

          <RowActionButton
            type="button"
            $danger
            onClick={() => setConfirmingDelete(true)}
            disabled={deleteMutation.isPending}
            aria-label={`Remover ${card.name}`}
          >
            <IconTrash size={15} />
          </RowActionButton>
        </RowActions>
      </FooterRow>
    </CardWrapper>
  )
}
