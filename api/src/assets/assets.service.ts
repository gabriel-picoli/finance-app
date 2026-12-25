import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common"

import { Prisma } from "../generated/prisma/client"
import { PrismaService } from "../prisma/prisma.service"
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

    return this.prisma.asset.create({
      data: {
        ...dto,
        userId,
      },
    })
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

    return this.prisma.asset.update({
      where: { id },
      data: dto,
    })
  }

  async remove(userId: string, id: string) {
    await this.ensureOwnership(userId, id)

    try {
      return await this.prisma.asset.delete({
        where: { id },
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
  private withAggregates(asset: {
    positions: { quantity: Prisma.Decimal; avgPrice: Prisma.Decimal }[]
    [key: string]: unknown
  }) {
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
}
