import { format, parseISO } from "date-fns"
import { ptBR } from "date-fns/locale"

export function formatTime(value: string | Date): string {
  const date = typeof value === "string" ? parseISO(value) : value

  return format(date, "HH:mm", { locale: ptBR })
}
