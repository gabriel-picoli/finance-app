"use client"

import { useEffect } from "react"
import { useForm, useWatch } from "react-hook-form"

import { DateRangeInput } from "@/components/form/date-range-input"
import type { DateRange } from "@/components/form/date-range-input/date-range-input.utils"
import { Select } from "@/components/form/select"

import type {
  DashboardFilter,
  DashboardPeriod,
} from "../../types/dashboard.types"
import { FilterRow } from "./period-filter.styles"

const periodOptions = [
  { value: "current-month", label: "Mês atual" },
  { value: "previous-month", label: "Mês anterior" },
  { value: "custom", label: "Intervalo personalizado" },
]

type FilterFormValues = {
  period: DashboardPeriod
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
  const { control } = useForm<FilterFormValues>({
    defaultValues: {
      period: "current-month",
      range: {},
    },
  })
  
  const period = useWatch({ control, name: "period" })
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
    <FilterRow>
      <Select
        label="Período"
        name="period"
        control={control}
        options={periodOptions}
        searchable={false}
      />

      {period === "custom" && (
        <DateRangeInput
          label="Intervalo"
          name="range"
          control={control}
          mode="range"
        />
      )}
    </FilterRow>
  )
}
