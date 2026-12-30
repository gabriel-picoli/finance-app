"use client"

import { Skeleton } from "@/components/skeleton-loading"

import {
  AccountSection,
  AccountsGrid,
  SectionHeader,
  SectionsContainer,
  SectionTitleGroup,
} from "../../pages/accounts-page.styles"

const SKELETON_SECTIONS = [
  { id: "checking", cards: ["c1", "c2", "c3"] },
  { id: "savings", cards: ["s1", "s2"] },
  { id: "brokerage", cards: ["b1"] },
]

export function AccountsSkeleton() {
  return (
    <SectionsContainer>
      {SKELETON_SECTIONS.map((section) => (
        <AccountSection key={section.id}>
          <SectionHeader>
            <SectionTitleGroup>
              <Skeleton width="140px" height="18px" />
              <Skeleton width="24px" height="18px" radius="9999px" />
            </SectionTitleGroup>

            <Skeleton width="90px" height="18px" />
          </SectionHeader>

          <AccountsGrid>
            {section.cards.map((cardId) => (
              <Skeleton key={cardId} height="132px" />
            ))}
          </AccountsGrid>
        </AccountSection>
      ))}
    </SectionsContainer>
  )
}
