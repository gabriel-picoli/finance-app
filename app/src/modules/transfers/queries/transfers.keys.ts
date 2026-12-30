export const transfersKeys = {
  all: ["transfers"] as const,
  lists: () => [...transfersKeys.all, "list"] as const,
}
