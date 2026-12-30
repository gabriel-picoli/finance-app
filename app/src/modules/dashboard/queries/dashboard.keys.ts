import type { DashboardFilter } from "../types/dashboard.types"

export const dashboardKeys = {
  all: ["dashboard"] as const,
  summaries: () => [...dashboardKeys.all, "summary"] as const,
  summary: (filter: DashboardFilter) =>
    [...dashboardKeys.summaries(), filter] as const,
}
