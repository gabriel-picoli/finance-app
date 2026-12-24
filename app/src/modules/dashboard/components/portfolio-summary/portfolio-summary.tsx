"use client"

import { Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import { useTheme } from "styled-components"

import { formatCurrency } from "@/utils/currency.utils"

import type { PortfolioSlice } from "../../types/dashboard.types"
import { CardHeader, CardSubtitle, CardTitle, DashboardCard } from "../layout"
import {
  CenterCaption,
  CenterLabel,
  CenterValue,
  ChartWrapper,
  SliceDot,
  SliceLeft,
  SliceList,
  SliceRow,
  SliceValue,
} from "./portfolio-summary.styles"

interface PortfolioSummaryProps {
  total: number
  savedPercent: number
  slices: PortfolioSlice[]
}

export function PortfolioSummary({
  total,
  savedPercent,
  slices,
}: PortfolioSummaryProps) {
  const theme = useTheme()

  const chartData = slices.map((slice) => ({
    ...slice,
    fill: slice.color,
  }))

  return (
    <DashboardCard>
      <CardHeader>
        <div>
          <CardTitle>Alocação da carteira</CardTitle>
          <CardSubtitle>{savedPercent}% da renda guardada</CardSubtitle>
        </div>
      </CardHeader>

      <ChartWrapper>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="amount"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={70}
              paddingAngle={3}
              stroke="none"
            />

            <Tooltip
              contentStyle={{
                backgroundColor: theme.colors.surfaceElevated,
                border: `1px solid ${theme.colors.border}`,
                borderRadius: theme.borderRadius.sm,
                color: theme.colors.text,
                fontFamily: theme.typography.fontFamily.sans,
                fontSize: theme.typography.fontSize.xs,
              }}
              labelStyle={{ color: theme.colors.textMuted }}
              itemStyle={{ color: theme.colors.text }}
              formatter={(value, name) => [
                formatCurrency(Number(value ?? 0)),
                String(name ?? ""),
              ]}
            />
          </PieChart>
        </ResponsiveContainer>

        <CenterLabel>
          <CenterValue>{formatCurrency(total)}</CenterValue>
          <CenterCaption>Total investido</CenterCaption>
        </CenterLabel>
      </ChartWrapper>

      <SliceList>
        {slices.map((slice) => (
          <SliceRow key={slice.id}>
            <SliceLeft>
              <SliceDot $color={slice.color} />
              <span>{slice.name}</span>
            </SliceLeft>

            <SliceValue>{slice.percentage}%</SliceValue>
          </SliceRow>
        ))}
      </SliceList>
    </DashboardCard>
  )
}
