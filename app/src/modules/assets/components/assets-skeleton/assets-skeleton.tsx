"use client"

import { Skeleton } from "@/components/skeleton-loading"

import {
  ContentGrid,
  MainColumn,
  SectionCard,
  SectionHeader,
  SideColumn,
} from "../../pages/assets-page.styles"
import {
  SkeletonChartWrapper,
  SkeletonFilterRow,
  SkeletonLegend,
  SkeletonLegendLabel,
  SkeletonLegendRow,
  SkeletonRows,
  SkeletonTabs,
} from "./assets-skeleton.styles"

const SKELETON_ROWS = ["r1", "r2", "r3", "r4", "r5"]
const SKELETON_CHIPS = ["c1", "c2", "c3"]
const SKELETON_LEGEND = ["l1", "l2", "l3"]

export function AssetsSkeleton() {
  return (
    <ContentGrid>
      <MainColumn>
        <SectionHeader>
          <Skeleton width="90px" height="14px" />

          <SkeletonFilterRow>
            {SKELETON_CHIPS.map((id) => (
              <Skeleton key={id} width="56px" height="24px" radius="9999px" />
            ))}
          </SkeletonFilterRow>
        </SectionHeader>

        <SkeletonRows>
          {SKELETON_ROWS.map((id) => (
            <Skeleton key={id} height="64px" radius="8px" />
          ))}
        </SkeletonRows>
      </MainColumn>

      <SideColumn>
        <SectionCard>
          <Skeleton width="100px" height="14px" />

          <SkeletonTabs>
            <Skeleton width="90px" height="32px" />
            <Skeleton width="100px" height="32px" />
          </SkeletonTabs>

          <SkeletonChartWrapper>
            <Skeleton width="200px" height="200px" radius="9999px" />
          </SkeletonChartWrapper>

          <SkeletonLegend>
            {SKELETON_LEGEND.map((id) => (
              <SkeletonLegendRow key={id}>
                <SkeletonLegendLabel>
                  <Skeleton width="10px" height="10px" radius="9999px" />
                  <Skeleton width="80px" height="14px" />
                </SkeletonLegendLabel>

                <Skeleton width="70px" height="14px" />
              </SkeletonLegendRow>
            ))}
          </SkeletonLegend>
        </SectionCard>
      </SideColumn>
    </ContentGrid>
  )
}
