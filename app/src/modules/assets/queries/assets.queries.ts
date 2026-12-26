import { useQuery } from "@tanstack/react-query"

import { assetsService } from "../services/assets.service"
import { assetsKeys } from "./assets.keys"

export function useAssetsQuery() {
  return useQuery({
    queryKey: assetsKeys.lists(),
    queryFn: assetsService.findAll,
  })
}

export function usePortfolioSummaryQuery() {
  return useQuery({
    queryKey: assetsKeys.portfolioSummary(),
    queryFn: assetsService.getPortfolioSummary,
  })
}
