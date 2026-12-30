export type AssetClass = "STOCK" | "FII" | "FIXED_INCOME" | "FUND" | "CRYPTO"

export type AssetPosition = {
  id: string
  assetId: string
  accountId: string | null
  quantity: number
  avgPrice: number
  date: string
}

export type Asset = {
  id: string
  userId: string
  ticker: string
  name: string
  class: AssetClass
  segment: string | null
  createdAt: string
  positions: AssetPosition[]
  totalQuantity: number
  averagePrice: number
  totalInvested: number
}

export type CreateAssetInput = {
  ticker: string
  name: string
  class: AssetClass
  segment?: string
}

export type UpdateAssetInput = Partial<CreateAssetInput>

export type CreateAssetPositionInput = {
  accountId: string
  quantity: number
  avgPrice: number
  date: string
}

export type PortfolioClassSummary = {
  class: AssetClass
  amount: number
  percentage: number
}

export type PortfolioSegmentSummary = {
  segment: string
  amount: number
  percentage: number
}

export type PortfolioSummary = {
  totalInvested: number
  byClass: PortfolioClassSummary[]
  bySegment: PortfolioSegmentSummary[]
}
