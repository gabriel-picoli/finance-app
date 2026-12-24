import { useQuery } from "@tanstack/react-query"

import { categoriesService } from "../services/categories.service"
import { categoriesKeys } from "./categories.keys"

export function useCategoriesQuery() {
  return useQuery({
    queryKey: categoriesKeys.lists(),
    queryFn: categoriesService.findAll,
  })
}
