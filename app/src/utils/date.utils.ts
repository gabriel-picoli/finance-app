import { format, parseISO } from "date-fns"
import { ptBR } from "date-fns/locale"

export function formatFullDate(date: Date = new Date()) {
  const formatted = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date)

  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}

export function formatDateShort(value: string | Date): string {
  const date = typeof value === "string" ? parseISO(value.slice(0, 10)) : value

  return format(date, "dd MMM", { locale: ptBR })
}
