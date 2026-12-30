import { Prisma } from "../generated/prisma/client"

export function calculateAssetPositionCost(
  quantity: number | Prisma.Decimal,
  avgPrice: number | Prisma.Decimal,
) {
  return new Prisma.Decimal(quantity).mul(avgPrice).toDecimalPlaces(2)
}
