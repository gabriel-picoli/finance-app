import { useQuery } from "@tanstack/react-query"

import { dashboardService } from "../services/dashboard.service"
import type { DashboardFilter } from "../types/dashboard.types"
import { dashboardKeys } from "./dashboard.keys"

export function useDashboardSummaryQuery(
  filter: DashboardFilter,
  enabled = true,
) {
  return useQuery({
    queryKey: dashboardKeys.summary(filter),
    queryFn: () => dashboardService.getSummary(filter),
    enabled,
  })
}
