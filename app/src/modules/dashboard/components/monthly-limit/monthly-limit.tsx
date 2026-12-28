"use client"

import { formatCurrency } from "@/utils/currency.utils"

import { CardHeader, CardSubtitle, CardTitle, DashboardCard } from "../layout"
import {
  LimitContent,
  LimitFooter,
  ProgressFill,
  ProgressTrack,
  SpentText,
} from "./monthly-limit.styles"

interface MonthlyLimitProps {
  spent: number
  limit: number
}

export function MonthlyLimit({ spent, limit }: MonthlyLimitProps) {
  const percent = limit > 0 ? Math.max(Math.round((spent / limit) * 100), 0) : 0

  const remaining = Math.max(limit - spent, 0)
  
  const isOverLimit = spent > limit

  return (
    <DashboardCard>
      <CardHeader>
        <div>
          <CardTitle>Teto de gastos do período</CardTitle>
          <CardSubtitle>
            {isOverLimit
              ? `Você ultrapassou o limite em ${formatCurrency(spent - limit)}`
              : `Ainda restam ${formatCurrency(remaining)} disponíveis`}
          </CardSubtitle>
        </div>

        <SpentText>{percent}%</SpentText>
      </CardHeader>

      <LimitContent>
        <ProgressTrack>
          <ProgressFill $percent={percent} $danger={isOverLimit} />
        </ProgressTrack>

        <LimitFooter>
          <span>
            <SpentText>{formatCurrency(spent)}</SpentText> gastos
          </span>
          <span>Limite: {formatCurrency(limit)}</span>
        </LimitFooter>
      </LimitContent>
    </DashboardCard>
  )
}
