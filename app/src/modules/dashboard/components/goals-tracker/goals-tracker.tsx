"use client"

import { formatCurrency } from "@/utils/currency.utils"

import type { GoalItem } from "../../types/dashboard.types"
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
  return (
    <DashboardCard>
      <CardHeader>
        <div>
          <CardTitle>Caixinhas e metas</CardTitle>
          <CardSubtitle>Objetivos em andamento</CardSubtitle>
        </div>
      </CardHeader>

      <GoalsList>
        {goals.map((goal) => {
          const percent =
            goal.target > 0 ? Math.round((goal.current / goal.target) * 100) : 0

          return (
            <GoalItemRow key={goal.id}>
              <GoalHeader>
                <GoalName>{goal.name}</GoalName>
                <GoalValues>{percent}%</GoalValues>
              </GoalHeader>

              <GoalTrack>
                <GoalFill $percent={percent} $color={goal.color} />
              </GoalTrack>

              <GoalFooter>
                {formatCurrency(goal.current)} de {formatCurrency(goal.target)}
              </GoalFooter>
            </GoalItemRow>
          )
        })}
      </GoalsList>
    </DashboardCard>
  )
}
