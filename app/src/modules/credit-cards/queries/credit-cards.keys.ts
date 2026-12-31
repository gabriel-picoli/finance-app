export const creditCardsKeys = {
  all: ["credit-cards"] as const,
  detail: (id: string) => [...creditCardsKeys.all, id] as const,
}
