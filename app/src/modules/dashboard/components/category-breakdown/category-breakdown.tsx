"use client"

import { formatCurrency } from "@/utils/currency.utils"

import type { CategorySlice } from "../../types/dashboard.types"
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
  const total = categories.reduce((acc, item) => acc + item.amount, 0)

  return (
    <DashboardCard>
      <CardHeader>
        <div>
          <CardTitle>Gastos por categoria</CardTitle>
          <CardSubtitle>Distribuição do mês</CardSubtitle>
        </div>
      </CardHeader>

      <TotalValue>{formatCurrency(total)}</TotalValue>

      <StackedBar>
        {categories.map((cat) => (
          <BarSegment
            key={cat.id}
            $percent={cat.percentage}
            $color={cat.color}
            title={`${cat.name}: ${cat.percentage}%`}
          />
        ))}
      </StackedBar>

      <CategoryList>
        {categories.map((cat) => (
          <CategoryRow key={cat.id}>
            <CategoryLeft>
              <CategoryDot $color={cat.color} />
              <CategoryName>{cat.name}</CategoryName>
            </CategoryLeft>

            <CategoryRight>
              <CategoryAmount>{formatCurrency(cat.amount)}</CategoryAmount>
              <CategoryPercent>{cat.percentage}%</CategoryPercent>
            </CategoryRight>
          </CategoryRow>
        ))}
      </CategoryList>
    </DashboardCard>
  )
}
