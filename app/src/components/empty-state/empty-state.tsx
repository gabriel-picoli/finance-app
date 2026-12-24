import type { ReactNode } from "react"

import {
  ActionWrapper,
  Container,
  Description,
  IllustrationWrapper,
  TextWrapper,
  Title,
} from "./empty-state.styles"

type EmptyStateProps = {
  illustration: ReactNode
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

export function EmptyState({
  illustration,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <Container className={className} role="status" aria-live="polite">
      <IllustrationWrapper aria-hidden="true">
        {illustration}
      </IllustrationWrapper>

      <TextWrapper>
        <Title>{title}</Title>
        {description && <Description>{description}</Description>}
      </TextWrapper>

      {action && <ActionWrapper>{action}</ActionWrapper>}
    </Container>
  )
}
