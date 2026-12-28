import { apiClient } from "@/api"

import type {
  DashboardFilter,
  DashboardSummary,
} from "../types/dashboard.types"

export const dashboardService = {
  getSummary: async (filter: DashboardFilter) => {
    const { data } = await apiClient.get<DashboardSummary>(
      "/dashboard/summary",
      { params: filter },
    )
    return data
  },
}
