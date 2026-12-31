"use client"

import { type PointerEvent, useRef, useState } from "react"
import { useTheme } from "styled-components"

import { Skeleton } from "@/components/skeleton-loading"
import { useCreditCardsQuery } from "@/modules/credit-cards/queries/credit-cards.queries"
import { formatCurrency } from "@/utils/currency.utils"

import { EmptyContent } from "../dashboard-state.styles"
import { CardHeader, CardSubtitle, CardTitle, DashboardCard } from "../layout"
import {
  CardIdentity,
  CardInstitution,
  CardLastDigits,
  CardName,
  CardSlide,
  CardTopRow,
  CarouselViewport,
  CreditCardVisual,
  DatesMeta,
  Dot,
  Dots,
  FooterRow,
  InvoiceLabel,
  InvoiceSection,
  InvoiceValue,
  LimitFill,
  LimitFooter,
  LimitSection,
  LimitTrack,
} from "./credit-cards-widget.styles"

export function CreditCardsWidget() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const theme = useTheme()
  const { data: cards = [], isLoading, isError } = useCreditCardsQuery()

  const viewportRef = useRef<HTMLDivElement>(null)

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
  })

  const currentCard = cards[activeIndex] ?? cards[0]

  function getSlideStep() {
    const el = viewportRef.current

    if (!el || el.children.length < 2) return el?.clientWidth ?? 0

    const first = el.children[0] as HTMLElement
    const second = el.children[1] as HTMLElement

    return second.offsetLeft - first.offsetLeft
  }

  function handleScroll() {
    const el = viewportRef.current

    const step = getSlideStep()

    if (!el || step <= 0) return

    const nextIndex = Math.max(
      0,
      Math.min(Math.round(el.scrollLeft / step), cards.length - 1),
    )

    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex)
    }
  }

  function scrollToIndex(index: number) {
    const el = viewportRef.current

    const step = getSlideStep()

    if (!el || step <= 0) return

    const clamped = Math.max(0, Math.min(index, cards.length - 1))

    el.scrollTo({
      left: clamped * step,
      behavior: "smooth",
    })

    setActiveIndex(clamped)
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return

    const el = viewportRef.current

    if (!el || cards.length <= 1) return

    dragStateRef.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: el.scrollLeft,
    }

    setIsDragging(true)

    el.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragStateRef.current.active) return

    const el = viewportRef.current

    if (!el) return

    const deltaX = event.clientX - dragStateRef.current.startX

    el.scrollLeft = dragStateRef.current.startScrollLeft - deltaX
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!dragStateRef.current.active) return

    const el = viewportRef.current

    const step = getSlideStep()

    dragStateRef.current.active = false

    setIsDragging(false)

    if (el?.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId)
    }

    if (el && step > 0) {
      const targetIndex = Math.max(
        0,
        Math.min(Math.round(el.scrollLeft / step), cards.length - 1),
      )

      scrollToIndex(targetIndex)
    }
  }

  return (
    <DashboardCard>
      <CardHeader>
        <div>
          <CardTitle>Cartões de crédito</CardTitle>
          <CardSubtitle>Faturas abertas</CardSubtitle>
        </div>
      </CardHeader>

      {isLoading ? (
        <Skeleton height="172px" width="100%" />
      ) : isError ? (
        <EmptyContent>Não foi possível carregar os cartões.</EmptyContent>
      ) : cards.length === 0 ? (
        <EmptyContent>Nenhum cartão cadastrado.</EmptyContent>
      ) : (
        <>
          <CarouselViewport
            ref={viewportRef}
            $dragging={isDragging}
            onScroll={handleScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {cards.map((card) => {
              const limit = Number(card.limit)
              const invoiceAmount = Number(
                card.currentInvoice?.totalAmount ?? 0,
              )
              const usedPercent = limit > 0 ? (invoiceAmount / limit) * 100 : 0
              const available = Math.max(limit - invoiceAmount, 0)

              return (
                <CardSlide key={card.id} $isSingle={cards.length === 1}>
                  <CreditCardVisual $color={card.color ?? theme.colors.primary}>
                    <CardTopRow>
                      <CardIdentity>
                        <CardName>{card.name}</CardName>
                        <CardInstitution>{card.institution}</CardInstitution>
                      </CardIdentity>

                      <CardLastDigits>•••• {card.lastDigits}</CardLastDigits>
                    </CardTopRow>

                    <InvoiceSection>
                      <InvoiceLabel>Fatura atual</InvoiceLabel>
                      <InvoiceValue>
                        {formatCurrency(invoiceAmount)}
                      </InvoiceValue>
                    </InvoiceSection>

                    <LimitSection>
                      <LimitTrack>
                        <LimitFill $percent={usedPercent} />
                      </LimitTrack>

                      <LimitFooter>
                        <span>{usedPercent.toFixed(0)}% usado</span>
                        <span>Disp. {formatCurrency(available)}</span>
                      </LimitFooter>
                    </LimitSection>
                  </CreditCardVisual>
                </CardSlide>
              )
            })}
          </CarouselViewport>

          <FooterRow>
            {currentCard && (
              <DatesMeta>
                <span>
                  Fecha <strong>dia {currentCard.closingDay}</strong>
                </span>
                <span>·</span>
                <span>
                  Vence <strong>dia {currentCard.dueDay}</strong>
                </span>
              </DatesMeta>
            )}

            {cards.length > 1 && (
              <Dots role="tablist" aria-label="Selecionar cartão">
                {cards.map((card, index) => (
                  <Dot
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={index === activeIndex}
                    aria-label={`Ver cartão ${card.name}`}
                    $active={index === activeIndex}
                    onClick={() => scrollToIndex(index)}
                  />
                ))}
              </Dots>
            )}
          </FooterRow>
        </>
      )}
    </DashboardCard>
  )
}
