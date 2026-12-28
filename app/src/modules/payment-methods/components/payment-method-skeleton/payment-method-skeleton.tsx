"use client"

import { Skeleton } from "@/components/skeleton-loading"

import { Container } from "../payment-methods-manager/payment-methods-manager.styles"
import {
  SkeletonActions,
  SkeletonGroup,
  SkeletonItem,
  SkeletonList,
} from "./payment-method-skeleton.styles"

const SKELETON_ITEMS = ["p1", "p2", "p3", "p4"]

export function PaymentMethodSkeleton() {
  return (
    <Container>
      <SkeletonGroup>
        <Skeleton width="140px" height="14px" />

        <SkeletonList>
          {SKELETON_ITEMS.map((id) => (
            <SkeletonItem key={id}>
              <Skeleton width="45%" height="14px" />

              <SkeletonActions>
                <Skeleton width="24px" height="24px" radius="6px" />
                <Skeleton width="24px" height="24px" radius="6px" />
              </SkeletonActions>
            </SkeletonItem>
          ))}
        </SkeletonList>
      </SkeletonGroup>
    </Container>
  )
}
