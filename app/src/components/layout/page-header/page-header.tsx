"use client"

import type { ReactNode } from "react"

import {
  ActionsSlot,
  HeaderContainer,
  PageSubtitle,
  PageTitle,
  TitleGroup,
} from "./page-header.styles"

interface PageHeaderProps {
  title: string
  subtitle?: string
  actions?: ReactNode
}

export function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <HeaderContainer>
      <TitleGroup>
        <PageTitle>{title}</PageTitle>
        {subtitle && <PageSubtitle>{subtitle}</PageSubtitle>}
      </TitleGroup>

      {actions && <ActionsSlot>{actions}</ActionsSlot>}
    </HeaderContainer>
  )
}
