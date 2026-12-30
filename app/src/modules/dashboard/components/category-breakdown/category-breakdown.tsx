"use client"

import { useTheme } from "styled-components"

import { formatCurrency } from "@/utils/currency.utils"

import type { CategorySlice } from "../../types/dashboard.types"
import { EmptyContent } from "../dashboard-state.styles"
import { CardHeader, CardSubtitle, CardTitle, DashboardCard } from "../layout"
import {
  BarSegment,
  CategoryAmount,
  CategoryDot,
  CategoryLeft,
  CategoryList,
  CategoryName,
  CategoryPercent,
  CategoryRight,
  CategoryRow,
  StackedBar,
  TotalValue,
} from "./category-breakdown.styles"

interface CategoryBreakdownProps {
  categories: CategorySlice[]
}

export function CategoryBreakdown({ categories }: CategoryBreakdownProps) {
  const theme = useTheme()

  const total = categories.reduce((acc, item) => acc + item.amount, 0)

  const palette = Object.values(theme.colors.chart.palette)

  const displayCategories = categories.map((category, index) => ({
    ...category,
    color: palette[index % palette.length],
  }))
  
  const positiveCategories = displayCategories.filter(
    (category) => category.amount > 0,
  )

  return (
    <DashboardCard>
      <CardHeader>
        <div>
          <CardTitle>Gastos por categoria</CardTitle>
          <CardSubtitle>Distribuição do período</CardSubtitle>
        </div>
      </CardHeader>

      <TotalValue>{formatCurrency(total)}</TotalValue>

      {categories.length === 0 ? (
        <EmptyContent>Não há despesas no período selecionado.</EmptyContent>
      ) : (
        <StackedBar>
          {positiveCategories.map((cat) => (
            <BarSegment
              key={cat.id}
              $percent={cat.percentage ?? 0}
              $color={cat.color}
              title={`${cat.name}: ${cat.percentage}%`}
            />
          ))}
        </StackedBar>
      )}

      <CategoryList>
        {displayCategories.map((cat) => (
          <CategoryRow key={cat.id}>
            <CategoryLeft>
              <CategoryDot $color={cat.color} />
              <CategoryName>{cat.name}</CategoryName>
            </CategoryLeft>

            <CategoryRight>
              <CategoryAmount>{formatCurrency(cat.amount)}</CategoryAmount>
              <CategoryPercent>
                {cat.percentage === null
                  ? "—"
                  : `${Math.round(cat.percentage)}%`}
              </CategoryPercent>
            </CategoryRight>
          </CategoryRow>
        ))}
      </CategoryList>
    </DashboardCard>
  )
}
