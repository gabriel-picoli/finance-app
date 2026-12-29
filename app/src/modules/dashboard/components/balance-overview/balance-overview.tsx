"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { useTheme } from "styled-components"

import { formatCurrency } from "@/utils/currency.utils"

import type { CashflowPoint, DashboardKpi } from "../../types/dashboard.types"
import { CardSubtitle, DashboardCard } from "../layout"
import {
  BalanceTopRow,
  ChartSection,
  ChartWrapper,
  KpiCard,
  KpiChange,
  KpiColumn,
  KpiLabel,
  KpiValue,
  LegendDot,
  LegendItem,
  LegendRow,
  OverviewGrid,
  TotalBalanceValue,
} from "./balance-overview.styles"

interface BalanceOverviewProps {
  totalBalance: number
  cashflow: CashflowPoint[]
  kpis: {
    income: DashboardKpi
    expense: DashboardKpi
    saved: DashboardKpi
  }
}

export function BalanceOverview({
  totalBalance,
  cashflow,
  kpis,
}: BalanceOverviewProps) {
  const theme = useTheme()

  const kpiItems = [
    {
      ...kpis.income,
      label: "Entradas",
      isPositive:
        kpis.income.changePercent === null
          ? null
          : kpis.income.changePercent >= 0,
    },
    {
      ...kpis.expense,
      label: "Saídas",
      isPositive:
        kpis.expense.changePercent === null
          ? null
          : kpis.expense.changePercent <= 0,
    },
    {
      ...kpis.saved,
      label: "Investido",
      isPositive:
        kpis.saved.changePercent === null
          ? null
          : kpis.saved.changePercent >= 0,
    },
  ]

  return (
    <DashboardCard>
      <OverviewGrid>
        <ChartSection>
          <BalanceTopRow>
            <div>
              <TotalBalanceValue>
                {formatCurrency(totalBalance)}
              </TotalBalanceValue>

              <CardSubtitle>Saldo livre atual</CardSubtitle>
            </div>

            <LegendRow>
              <LegendItem>
                <LegendDot $color={theme.colors.chart.income} />
                Entradas
              </LegendItem>

              <LegendItem>
                <LegendDot $color={theme.colors.chart.expense} />
                Saídas
              </LegendItem>

              <LegendItem>
                <LegendDot $color={theme.colors.chart.saved} />
                Investido
              </LegendItem>
            </LegendRow>
          </BalanceTopRow>

          <ChartWrapper>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cashflow} barGap={4}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={theme.colors.chart.grid}
                />

                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: theme.typography.fontSize.xs,
                    fill: theme.colors.textMuted,
                  }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={56}
                  tick={{
                    fontSize: theme.typography.fontSize["2xs"],
                    fill: theme.colors.textMuted,
                  }}
                  tickFormatter={(value: number) => `R$ ${value / 1000}k`}
                />

                <Tooltip
                  cursor={{ fill: theme.colors.chart.cursor }}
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
                  formatter={(value, name) => {
                    const labels: Record<string, string> = {
                      income: "Entradas",
                      expense: "Saídas",
                      saved: "Investido",
                    }

                    const label = String(name ?? "")

                    return [
                      formatCurrency(Number(value ?? 0)),
                      labels[label] ?? label,
                    ]
                  }}
                />

                <Bar
                  dataKey="income"
                  fill={theme.colors.chart.income}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={18}
                />

                <Bar
                  dataKey="expense"
                  fill={theme.colors.chart.expense}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={18}
                />

                <Bar
                  dataKey="saved"
                  fill={theme.colors.chart.saved}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={18}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartWrapper>
        </ChartSection>

        <KpiColumn>
          {kpiItems.map((item) => (
            <KpiCard key={item.label}>
              <KpiLabel>{item.label}</KpiLabel>
              <KpiValue>{formatCurrency(item.value)}</KpiValue>

              <KpiChange
                $positive={item.changePercent === null ? null : item.isPositive}
              >
                {item.changePercent === null
                  ? item.value > 0 && item.previousValue === 0
                    ? "Novo"
                    : "—"
                  : `${item.changePercent > 0 ? "+" : ""}${item.changePercent.toFixed(1)}%`}{" "}
                vs. período anterior
              </KpiChange>
            </KpiCard>
          ))}
        </KpiColumn>
      </OverviewGrid>
    </DashboardCard>
  )
}
