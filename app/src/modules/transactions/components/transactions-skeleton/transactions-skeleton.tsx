"use client"

import { Skeleton } from "@/components/skeleton-loading"

import {
  SkeletonActions,
  SkeletonBody,
  SkeletonBodyRow,
  SkeletonHeaderRow,
  SkeletonRightAlign,
  SkeletonTableCard,
} from "./transactions-skeleton.styles"

const SKELETON_ROWS = ["r1", "r2", "r3", "r4", "r5", "r6"]

export function TransactionsSkeleton() {
  return (
    <SkeletonTableCard>
      <SkeletonHeaderRow>
        <Skeleton width="42px" height="12px" />
        <Skeleton width="72px" height="12px" />
        <Skeleton width="68px" height="12px" />
        <Skeleton width="68px" height="12px" />
        <Skeleton width="48px" height="12px" />
        <SkeletonRightAlign>
          <Skeleton width="40px" height="12px" />
        </SkeletonRightAlign>
        <Skeleton width="0px" height="0px" />
      </SkeletonHeaderRow>

      <SkeletonBody>
        {SKELETON_ROWS.map((id) => (
          <SkeletonBodyRow key={id}>
            <Skeleton width="56px" height="14px" />
            <Skeleton width="75%" height="14px" />
            <Skeleton width="84px" height="14px" />
            <Skeleton width="76px" height="14px" />
            <Skeleton width="88px" height="14px" />
            <SkeletonRightAlign>
              <Skeleton width="72px" height="14px" />
            </SkeletonRightAlign>
            <SkeletonActions>
              <Skeleton width="24px" height="24px" radius="6px" />
              <Skeleton width="24px" height="24px" radius="6px" />
            </SkeletonActions>
          </SkeletonBodyRow>
        ))}
      </SkeletonBody>
    </SkeletonTableCard>
  )
}
