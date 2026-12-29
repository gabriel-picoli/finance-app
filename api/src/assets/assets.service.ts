import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common"

import { Prisma } from "../generated/prisma/client"
import { PrismaService } from "../prisma/prisma.service"
import { calculateAssetPositionCost } from "../utils/asset-position.utils"
import { CreateAssetDTO } from "./dto/create-asset.dto"
import { UpdateAssetDTO } from "./dto/update-asset.dto"

@Injectable()
export class AssetsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateAssetDTO) {
    const existing = await this.prisma.asset.findUnique({
      where: { userId_ticker: { userId, ticker: dto.ticker } },
    })

    if (existing) {
      throw new ConflictException("Você já cadastrou este ativo.")
    }

    const asset = await this.prisma.asset.create({
      data: {
        ...dto,
        userId,
      },
    })

    return this.withAggregates({ ...asset, positions: [] })
  }

  async findAll(userId: string) {
    const assets = await this.prisma.asset.findMany({
      where: { userId },
      include: { positions: true },
      orderBy: { ticker: "asc" },
    })

    return assets.map((asset) => this.withAggregates(asset))
  }

  async findOne(userId: string, id: string) {
    const asset = await this.prisma.asset.findFirst({
      where: { id, userId },
      include: { positions: { orderBy: { date: "desc" } } },
    })

    if (!asset) {
      throw new NotFoundException("Ativo não encontrado.")
    }

    return this.withAggregates(asset)
  }

  async update(userId: string, id: string, dto: UpdateAssetDTO) {
    await this.ensureOwnership(userId, id)

    const updated = await this.prisma.asset.update({
      where: { id },
      data: dto,
    })

    const positions = await this.prisma.assetPosition.findMany({
      where: { assetId: id },
    })

    return this.withAggregates({ ...updated, positions })
  }

  async remove(userId: string, id: string) {
    try {
      return await this.prisma.$transaction(async (tx) => {
        const asset = await tx.asset.findFirst({
          where: { id, userId },
          include: {
            positions: {
              select: {
                accountId: true,
                quantity: true,
                avgPrice: true,
              },
            },
          },
        })

        if (!asset) {
          throw new NotFoundException("Ativo não encontrado.")
        }

        for (const position of asset.positions) {
          if (!position.accountId) continue

          const result = await tx.account.updateMany({
            where: { id: position.accountId, userId },
            data: {
              balance: {
                increment: calculateAssetPositionCost(
                  position.quantity,
                  position.avgPrice,
                ),
              },
            },
          })

          if (result.count === 0) {
            throw new NotFoundException(
              "Conta vinculada ao aporte não encontrada.",
            )
          }
        }

        return tx.asset.delete({ where: { id } })
      })
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2003"
      ) {
        throw new ConflictException(
          "Não é possível excluir este ativo pois existem posições associadas a ele.",
        )
      }

      throw error
    }
  }

  private async ensureOwnership(userId: string, id: string) {
    const asset = await this.prisma.asset.findFirst({
      where: { id, userId },
    })

    if (!asset) {
      throw new NotFoundException("Ativo não encontrado.")
    }

    return asset
  }

  // calcula quantidade total e preço medio ponderado a partir de todas as posiçoes
  private withAggregates<
    T extends {
      positions: { quantity: Prisma.Decimal; avgPrice: Prisma.Decimal }[]
    },
  >(asset: T) {
    const totalQuantity = asset.positions.reduce(
      (sum, p) => sum + Number(p.quantity),
      0,
    )

    const totalInvested = asset.positions.reduce(
      (sum, p) => sum + Number(p.quantity) * Number(p.avgPrice),
      0,
    )

    const averagePrice = totalQuantity > 0 ? totalInvested / totalQuantity : 0

    return {
      ...asset,
      totalQuantity,
      averagePrice,
      totalInvested,
    }
  }

  async getPortfolioSummary(userId: string) {
    const assets = await this.prisma.asset.findMany({
      where: { userId },
      include: { positions: true },
    })

    const assetsWithAggregates = assets.map((asset) =>
      this.withAggregates(asset),
    )

    const totalInvested = assetsWithAggregates.reduce(
      (sum, asset) => sum + asset.totalInvested,
      0,
    )

    const byClass = this.groupByClass(assetsWithAggregates, totalInvested)
    const bySegment = this.groupBySegment(assetsWithAggregates, totalInvested)

    return {
      totalInvested,
      byClass,
      bySegment,
    }
  }

  private groupByClass(
    assets: Array<{ class: string; totalInvested: number }>,
    totalInvested: number,
  ) {
    const grouped = new Map<string, number>()

    for (const asset of assets) {
      const current = grouped.get(asset.class) ?? 0
      grouped.set(asset.class, current + asset.totalInvested)
    }

    return Array.from(grouped.entries()).map(([assetClass, amount]) => ({
      class: assetClass,
      amount,
      percentage: totalInvested > 0 ? (amount / totalInvested) * 100 : 0,
    }))
  }

  private groupBySegment(
    assets: Array<{ segment: string | null; totalInvested: number }>,
    totalInvested: number,
  ) {
    const grouped = new Map<string, number>()

    for (const asset of assets) {
      const key = asset.segment ?? "Sem segmento"
      const current = grouped.get(key) ?? 0
      grouped.set(key, current + asset.totalInvested)
    }

    return Array.from(grouped.entries()).map(([segment, amount]) => ({
      segment,
      amount,
      percentage: totalInvested > 0 ? (amount / totalInvested) * 100 : 0,
    }))
  }
}
