const SAO_PAULO_TIME_ZONE = "America/Sao_Paulo"

export type DateParts = {
  year: number
  month: number
  day: number
}

export type DateRangeFilter = {
  from?: string
  to?: string
}

const saoPauloDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: SAO_PAULO_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
})

const saoPauloDateTimeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: SAO_PAULO_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
})

export function getSaoPauloDateParts(date: Date = new Date()): DateParts {
  const parts = saoPauloDateFormatter.formatToParts(date)

  return {
    year: Number(parts.find((part) => part.type === "year")?.value),
    month: Number(parts.find((part) => part.type === "month")?.value),
    day: Number(parts.find((part) => part.type === "day")?.value),
  }
}

export function formatDateParts({ year, month, day }: DateParts): string {
  return `${year.toString().padStart(4, "0")}-${month
    .toString()
    .padStart(2, "0")}-${day.toString().padStart(2, "0")}`
}

export function parseDateParts(value: string): DateParts {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)

  if (!match) {
    throw new RangeError("Data inválida. Use o formato YYYY-MM-DD.")
  }

  const [, yearValue, monthValue, dayValue] = match

  const parts = {
    year: Number(yearValue),
    month: Number(monthValue),
    day: Number(dayValue),
  }

  const check = new Date(Date.UTC(parts.year, parts.month - 1, parts.day))

  if (
    check.getUTCFullYear() !== parts.year ||
    check.getUTCMonth() + 1 !== parts.month ||
    check.getUTCDate() !== parts.day
  ) {
    throw new RangeError("Data inválida.")
  }

  return parts
}

export function dateAtSaoPauloStartOfDay(value: string): Date {
  return dateTimeAtSaoPaulo(value, 0, 0, 0, 0)
}

function dateTimeAtSaoPaulo(
  value: string,
  hour: number,
  minute: number,
  second: number,
  millisecond: number,
): Date {
  const parts = parseDateParts(value)
  const targetUtc = Date.UTC(parts.year, parts.month - 1, parts.day)
  const targetLocal =
    targetUtc + hour * 3_600_000 + minute * 60_000 + second * 1000

  let timestamp = targetLocal

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const formatted = saoPauloDateTimeFormatter.formatToParts(
      new Date(timestamp),
    )

    const localAsUtc = Date.UTC(
      Number(formatted.find((part) => part.type === "year")?.value),
      Number(formatted.find((part) => part.type === "month")?.value) - 1,
      Number(formatted.find((part) => part.type === "day")?.value),
      Number(formatted.find((part) => part.type === "hour")?.value),
      Number(formatted.find((part) => part.type === "minute")?.value),
      Number(formatted.find((part) => part.type === "second")?.value),
    )

    timestamp = targetLocal - (localAsUtc - timestamp)
  }

  return new Date(timestamp + millisecond)
}

export function parseDateInSaoPaulo(value: string): Date {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return dateAtSaoPauloStartOfDay(value)
  }

  const dateTime =
    /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/.exec(
      value,
    )

  if (dateTime) {
    return dateTimeAtSaoPaulo(
      dateTime[1],
      Number(dateTime[2]),
      Number(dateTime[3]),
      Number(dateTime[4] ?? 0),
      Number((dateTime[5] ?? "").padEnd(3, "0")),
    )
  }

  return new Date(value)
}

export function addCalendarDays(value: DateParts, days: number): DateParts {
  const date = new Date(Date.UTC(value.year, value.month - 1, value.day + days))

  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  }
}

export function getDateRangeFilter(range?: DateRangeFilter) {
  if (!range?.from && !range?.to) return undefined

  return {
    ...(range.from && { gte: parseDateInSaoPaulo(range.from) }),
    ...(range.to && {
      lt: dateAtSaoPauloStartOfDay(
        formatDateParts(addCalendarDays(parseDateParts(range.to), 1)),
      ),
    }),
  }
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

export function shiftMonth(
  value: DateParts,
  monthOffset: number,
  clampDay = true,
): DateParts {
  const firstOfTargetMonth = new Date(
    Date.UTC(value.year, value.month - 1 + monthOffset, 1),
  )
  
  const year = firstOfTargetMonth.getUTCFullYear()
  const month = firstOfTargetMonth.getUTCMonth() + 1

  return {
    year,
    month,
    day: clampDay ? Math.min(value.day, daysInMonth(year, month)) : 1,
  }
}
