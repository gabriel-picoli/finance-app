"use client"

import { Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import { useTheme } from "styled-components"

import { formatCurrency } from "@/utils/currency.utils"

import {
  CenterCaption,
  CenterLabel,
  CenterValue,
  ChartWrapper,
  Legend,
  LegendDot,
  LegendItem,
  LegendLabel,
  LegendValue,
} from "./portfolio-pie-chart.styles"

type Slice = {
  key: string
  label: string
  amount: number
  percentage: number
}

type PortfolioPieChartProps = {
  total: number
  slices: Slice[]
}

export function PortfolioPieChart({ total, slices }: PortfolioPieChartProps) {
  const theme = useTheme()

  const palette = Object.values(theme.colors.chart.palette)

  const chartData = slices.map((slice, index) => ({
    ...slice,
    fill: palette[index % palette.length],
  }))

  return (
    <div>
      <ChartWrapper>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="amount"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius={64}
              outerRadius={86}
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

      <Legend>
        {slices.map((slice, index) => (
          <LegendItem key={slice.key}>
            <LegendDot $color={palette[index % palette.length]} />
            <LegendLabel>{slice.label}</LegendLabel>
            <LegendValue>{slice.percentage.toFixed(1)}%</LegendValue>
          </LegendItem>
        ))}
      </Legend>
    </div>
  )
}
