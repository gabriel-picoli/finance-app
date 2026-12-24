export function parseCurrencyToNumber(value: string): number {
  const digitsOnly = value.replace(/\D/g, "")

  if (!digitsOnly) return 0
  
  return Number(digitsOnly) / 100
}

export function formatNumberToCurrencyDisplay(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}
