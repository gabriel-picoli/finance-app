export const accountsKeys = {
  all: ["accounts"] as const,
  lists: () => [...accountsKeys.all, "list"] as const,
  detail: (id: string) => [...accountsKeys.all, "detail", id] as const,
}
