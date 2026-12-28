"use client"

import { useTheme } from "styled-components"

import { formatCurrency } from "@/utils/currency.utils"

import type { GoalItem } from "../../types/dashboard.types"
import { EmptyContent } from "../dashboard-state.styles"
import { CardHeader, CardSubtitle, CardTitle, DashboardCard } from "../layout"
import {
  GoalFill,
  GoalFooter,
  GoalHeader,
  GoalItemRow,
  GoalName,
  GoalsList,
  GoalTrack,
  GoalValues,
} from "./goals-tracker.styles"

interface GoalsTrackerProps {
  goals: GoalItem[]
}

export function GoalsTracker({ goals }: GoalsTrackerProps) {
  const theme = useTheme()
  
  const palette = Object.values(theme.colors.chart.palette)

  return (
    <DashboardCard>
      <CardHeader>
        <div>
          <CardTitle>Caixinhas e metas</CardTitle>
          <CardSubtitle>Objetivos em andamento</CardSubtitle>
        </div>
      </CardHeader>

      {goals.length === 0 ? (
        <EmptyContent>Não há metas definidas para o período.</EmptyContent>
      ) : (
        <GoalsList>
          {goals.map((goal, index) => {
            const percent =
              goal.target > 0
                ? Math.round((goal.current / goal.target) * 100)
                : 0

            return (
              <GoalItemRow key={goal.id}>
                <GoalHeader>
                  <GoalName>{goal.name}</GoalName>
                  <GoalValues>{percent}%</GoalValues>
                </GoalHeader>

                <GoalTrack>
                  <GoalFill
                    $percent={percent}
                    $color={palette[index % palette.length]}
                  />
                </GoalTrack>

                <GoalFooter>
                  {formatCurrency(goal.current)} de{" "}
                  {formatCurrency(goal.target)}
                </GoalFooter>
              </GoalItemRow>
            )
          })}
        </GoalsList>
      )}
    </DashboardCard>
  )
}
