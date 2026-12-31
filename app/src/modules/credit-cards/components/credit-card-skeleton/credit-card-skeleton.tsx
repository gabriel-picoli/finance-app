"use client"

import { Skeleton } from "@/components/skeleton-loading"

import {
  SkeletonCard,
  SkeletonInfoGrid,
  SkeletonInfoItem,
} from "./credit-card-skeleton.styles"

export function CreditCardSkeleton() {
  return (
    <SkeletonCard aria-hidden="true">
      <Skeleton height="120px" width="100%" />
      <Skeleton height="6px" width="100%" />

      <SkeletonInfoGrid>
        {[0, 1, 2, 3].map((item) => (
          <SkeletonInfoItem key={item}>
            <Skeleton height="12px" width="60%" />
            <Skeleton height="16px" width="80%" />
          </SkeletonInfoItem>
        ))}
      </SkeletonInfoGrid>
    </SkeletonCard>
  )
}
