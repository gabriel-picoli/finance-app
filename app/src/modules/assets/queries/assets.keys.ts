export const assetsKeys = {
  all: ["assets"] as const,
  lists: () => [...assetsKeys.all, "list"] as const,
  portfolioSummary: () => [...assetsKeys.all, "portfolio-summary"] as const,
}
