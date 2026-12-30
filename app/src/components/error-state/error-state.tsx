"use client"

import { IconRefresh } from "@tabler/icons-react"
import Image from "next/image"
import type { ReactNode } from "react"

import { Button } from "@/components/button" // ajuste para o caminho do seu Button

import {
  ActionWrapper,
  Container,
  Description,
  IllustrationWrapper,
  Title,
} from "./error-state.styles"

interface ErrorStateProps {
  title?: string
  description?: string
  illustration?: ReactNode
  retryLabel?: string
  onRetry?: () => void
  isRetrying?: boolean
}

export function ErrorState({
  title = "Não foi possível carregar os dados",
  description = "Ocorreu um erro inesperado. Tente novamente em instantes.",
  illustration,
  retryLabel = "Tentar novamente",
  onRetry,
  isRetrying = false,
}: ErrorStateProps) {
  return (
    <Container role="alert">
      <IllustrationWrapper>
        {illustration ?? (
          <Image
            src="/illustrations/error-state.svg"
            alt=""
            width={220}
            height={180}
          />
        )}
      </IllustrationWrapper>

      <Title>{title}</Title>
      <Description>{description}</Description>

      {onRetry && (
        <ActionWrapper>
          <Button
            type="button"
            variant="secondary"
            onClick={onRetry}
            isLoading={isRetrying}
          >
            {!isRetrying && <IconRefresh size={16} />}

            {retryLabel}
          </Button>
        </ActionWrapper>
      )}
    </Container>
  )
}
