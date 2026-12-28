"use client"

import { Skeleton } from "@/components/skeleton-loading"

import { Container } from "../category-manager/category-manager.styles"
import {
  SkeletonActions,
  SkeletonGroup,
  SkeletonGroupHeader,
  SkeletonItem,
  SkeletonList,
} from "./categories-skeleton.styles"

const SKELETON_GROUPS = [
  { id: "income", items: ["i1", "i2", "i3"] },
  { id: "expense", items: ["e1", "e2", "e3", "e4"] },
]

export function CategoriesSkeleton() {
  return (
    <Container>
      {SKELETON_GROUPS.map((group) => (
        <SkeletonGroup key={group.id}>
          <SkeletonGroupHeader>
            <Skeleton width="8px" height="8px" radius="9999px" />
            <Skeleton width="72px" height="14px" />
          </SkeletonGroupHeader>

          <SkeletonList>
            {group.items.map((id) => (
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
      ))}
    </Container>
  )
}
