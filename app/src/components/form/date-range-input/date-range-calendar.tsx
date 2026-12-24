"use client"

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react"
import { useState } from "react"

import {
  CalendarBody,
  CalendarHeader,
  CalendarNavButton,
  CalendarTitle,
  CalendarWrapper,
  DayCell,
  WeekdayLabel,
  WeekdaysRow,
} from "./date-range-input.styles"
import {
  addMonths,
  type DateRange,
  format,
  getCalendarDays,
  isInRange,
  isRangeEdge,
  isSameMonth,
  ptBR,
} from "./date-range-input.utils"

const WEEKDAYS = [
  { key: "sunday", label: "D" },
  { key: "monday", label: "S" },
  { key: "tuesday", label: "T" },
  { key: "wednesday", label: "Q" },
  { key: "thursday", label: "Q" },
  { key: "friday", label: "S" },
  { key: "saturday", label: "S" },
]

type DateRangeCalendarProps = {
  range: DateRange
  onSelectDay: (day: Date) => void
}

export function DateRangeCalendar({
  range,
  onSelectDay,
}: DateRangeCalendarProps) {
  const [visibleMonth, setVisibleMonth] = useState(range.from ?? new Date())

  const days = getCalendarDays(visibleMonth)

  return (
    <CalendarWrapper>
      <CalendarHeader>
        <CalendarNavButton
          type="button"
          onClick={() => setVisibleMonth((prev) => addMonths(prev, -1))}
          aria-label="Mês anterior"
        >
          <IconChevronLeft size={16} />
        </CalendarNavButton>

        <CalendarTitle>
          {format(visibleMonth, "MMMM yyyy", { locale: ptBR })}
        </CalendarTitle>

        <CalendarNavButton
          type="button"
          onClick={() => setVisibleMonth((prev) => addMonths(prev, 1))}
          aria-label="Próximo mês"
        >
          <IconChevronRight size={16} />
        </CalendarNavButton>
      </CalendarHeader>

      <WeekdaysRow>
        {WEEKDAYS.map(({ key, label }) => (
          <WeekdayLabel key={key}>{label}</WeekdayLabel>
        ))}
      </WeekdaysRow>

      <CalendarBody>
        {days.map((day) => (
          <DayCell
            key={day.toISOString()}
            type="button"
            $outsideMonth={!isSameMonth(day, visibleMonth)}
            $inRange={isInRange(day, range)}
            $isEdge={isRangeEdge(day, range)}
            onClick={() => onSelectDay(day)}
          >
            {format(day, "d")}
          </DayCell>
        ))}
      </CalendarBody>
    </CalendarWrapper>
  )
}
