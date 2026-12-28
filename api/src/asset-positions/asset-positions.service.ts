import { Injectable, NotFoundException } from "@nestjs/common"

import { PrismaService } from "../prisma/prisma.service"
import { parseDateInSaoPaulo } from "../utils/date.utils"
import { CreateAssetPositionDTO } from "./dto/create-asset-position.dto"
import { UpdateAssetPositionDTO } from "./dto/update-asset-position.dto"

@Injectable()
export class AssetPositionsService {
  constructor(private readonly prisma: PrismaService) {}

  // garante que o ativo pertence ao usuario logado antes de qualquer operaçao
  private async ensureAssetOwnership(userId: string, assetId: string) {
    const asset = await this.prisma.asset.findFirst({
      where: { id: assetId, userId },
    })

    if (!asset) {
      throw new NotFoundException("Ativo não encontrado.")
    }

    return asset
  }

  async create(userId: string, assetId: string, dto: CreateAssetPositionDTO) {
    await this.ensureAssetOwnership(userId, assetId)

    return this.prisma.assetPosition.create({
      data: {
        assetId,
        quantity: dto.quantity,
        avgPrice: dto.avgPrice,
        date: dto.date ? parseDateInSaoPaulo(dto.date) : undefined,
      },
    })
  }

  async findAll(userId: string, assetId: string) {
    await this.ensureAssetOwnership(userId, assetId)

    return this.prisma.assetPosition.findMany({
      where: { assetId },
      orderBy: { date: "desc" },
    })
  }

  async findOne(userId: string, assetId: string, id: string) {
    await this.ensureAssetOwnership(userId, assetId)

    const position = await this.prisma.assetPosition.findFirst({
      where: { id, assetId },
    })

    if (!position) {
      throw new NotFoundException("Posição não encontrada.")
    }

    return position
  }

  async update(
    userId: string,
    assetId: string,
    id: string,
    dto: UpdateAssetPositionDTO,
  ) {
    await this.findOne(userId, assetId, id)

    return this.prisma.assetPosition.update({
      where: { id },
      data: {
        quantity: dto.quantity,
        avgPrice: dto.avgPrice,
        date: dto.date ? parseDateInSaoPaulo(dto.date) : undefined,
      },
    })
  }

  async remove(userId: string, assetId: string, id: string) {
    await this.findOne(userId, assetId, id)

    return this.prisma.assetPosition.delete({
      where: { id },
    })
  }
}
