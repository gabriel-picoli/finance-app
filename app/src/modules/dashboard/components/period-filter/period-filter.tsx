"use client"

import { useEffect, useState } from "react"
import { useForm, useWatch } from "react-hook-form"

import { DateRangeInput } from "@/components/form/date-range-input"
import type { DateRange } from "@/components/form/date-range-input/date-range-input.utils"

import type {
  DashboardFilter,
  DashboardPeriod,
} from "../../types/dashboard.types"
import {
  FilterWrapper,
  RangeField,
  SegmentButton,
  SegmentedControl,
} from "./period-filter.styles"

const periodOptions: { value: DashboardPeriod; label: string }[] = [
  { value: "current-month", label: "Mês atual" },
  { value: "previous-month", label: "Mês anterior" },
  { value: "custom", label: "Personalizado" },
]

type RangeFormValues = {
  range: DateRange
}

type PeriodFilterProps = {
  onChange: (filter: DashboardFilter) => void
}

function formatSelectedDate(value: Date) {
  const year = value.getFullYear()
  const month = (value.getMonth() + 1).toString().padStart(2, "0")
  const day = value.getDate().toString().padStart(2, "0")

  return `${year}-${month}-${day}`
}

export function PeriodFilter({ onChange }: PeriodFilterProps) {
  const [period, setPeriod] = useState<DashboardPeriod>("current-month")
  const { control } = useForm<RangeFormValues>({
    defaultValues: { range: {} },
  })

  const range = useWatch({ control, name: "range" })
  const fromTime = range?.from?.getTime()
  const toTime = range?.to?.getTime()

  useEffect(() => {
    if (period === "custom") {
      if (fromTime !== undefined && toTime !== undefined) {
        onChange({
          period,
          from: formatSelectedDate(new Date(fromTime)),
          to: formatSelectedDate(new Date(toTime)),
        })
      } else {
        onChange({ period })
      }
      return
    }

    onChange({ period })
  }, [fromTime, onChange, period, toTime])

  return (
    <FilterWrapper>
      <SegmentedControl role="tablist" aria-label="Período do dashboard">
        {periodOptions.map((option) => (
          <SegmentButton
            key={option.value}
            type="button"
            role="tab"
            aria-selected={period === option.value}
            $active={period === option.value}
            onClick={() => setPeriod(option.value)}
          >
            {option.label}
          </SegmentButton>
        ))}
      </SegmentedControl>

      {period === "custom" && (
        <RangeField>
          <DateRangeInput
            name="range"
            control={control}
            mode="range"
            inputSize="sm"
          />
        </RangeField>
      )}
    </FilterWrapper>
  )
}
