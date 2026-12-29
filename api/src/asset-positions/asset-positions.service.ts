import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common"

import { Prisma } from "../generated/prisma/client"
import { AccountType } from "../generated/prisma/enums"
import { PrismaService } from "../prisma/prisma.service"
import { calculateAssetPositionCost } from "../utils/asset-position.utils"
import { parseDateInSaoPaulo } from "../utils/date.utils"
import { CreateAssetPositionDTO } from "./dto/create-asset-position.dto"
import { UpdateAssetPositionDTO } from "./dto/update-asset-position.dto"

@Injectable()
export class AssetPositionsService {
  constructor(private readonly prisma: PrismaService) {}

  private async debitBrokerageAccount(
    tx: Prisma.TransactionClient,
    userId: string,
    accountId: string,
    amount: Prisma.Decimal,
  ) {
    const account = await tx.account.findFirst({
      where: { id: accountId, userId, type: AccountType.BROKERAGE },
      select: { id: true },
    })

    if (!account) {
      throw new BadRequestException("Selecione uma conta de corretora válida.")
    }

    const result = await tx.account.updateMany({
      where: {
        id: accountId,
        userId,
        type: AccountType.BROKERAGE,
        balance: { gte: amount },
      },
      data: { balance: { decrement: amount } },
    })

    if (result.count === 0) {
      throw new BadRequestException("Saldo insuficiente na conta da corretora.")
    }
  }

  private async creditAccount(
    tx: Prisma.TransactionClient,
    userId: string,
    accountId: string,
    amount: Prisma.Decimal,
  ) {
    const result = await tx.account.updateMany({
      where: { id: accountId, userId },
      data: { balance: { increment: amount } },
    })

    if (result.count === 0) {
      throw new NotFoundException("Conta vinculada ao aporte não encontrada.")
    }
  }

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
    return this.prisma.$transaction(async (tx) => {
      const asset = await tx.asset.findFirst({
        where: { id: assetId, userId },
        select: { id: true },
      })

      if (!asset) {
        throw new NotFoundException("Ativo não encontrado.")
      }

      const cost = calculateAssetPositionCost(dto.quantity, dto.avgPrice)
      await this.debitBrokerageAccount(tx, userId, dto.accountId, cost)

      return tx.assetPosition.create({
        data: {
          assetId,
          accountId: dto.accountId,
          quantity: dto.quantity,
          avgPrice: dto.avgPrice,
          date: parseDateInSaoPaulo(dto.date),
        },
      })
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
    return this.prisma.$transaction(async (tx) => {
      const asset = await tx.asset.findFirst({
        where: { id: assetId, userId },
        select: { id: true },
      })
      if (!asset) {
        throw new NotFoundException("Ativo não encontrado.")
      }

      const position = await tx.assetPosition.findFirst({
        where: { id, assetId },
      })
      if (!position) {
        throw new NotFoundException("Posição não encontrada.")
      }

      const quantity = dto.quantity ?? Number(position.quantity)
      const avgPrice = dto.avgPrice ?? Number(position.avgPrice)
      const accountId = dto.accountId ?? position.accountId
      const previousCost = calculateAssetPositionCost(
        position.quantity,
        position.avgPrice,
      )
      const nextCost = calculateAssetPositionCost(quantity, avgPrice)

      if (position.accountId && position.accountId === accountId) {
        const difference = nextCost.minus(previousCost)
        if (difference.isPositive()) {
          await this.debitBrokerageAccount(tx, userId, accountId, difference)
        } else if (difference.isNegative()) {
          await this.creditAccount(
            tx,
            userId,
            position.accountId,
            difference.abs(),
          )
        }
      } else {
        if (position.accountId) {
          await this.creditAccount(tx, userId, position.accountId, previousCost)
        }
        if (accountId) {
          await this.debitBrokerageAccount(tx, userId, accountId, nextCost)
        }
      }

      return tx.assetPosition.update({
        where: { id },
        data: {
          accountId,
          quantity: dto.quantity,
          avgPrice: dto.avgPrice,
          date: dto.date ? parseDateInSaoPaulo(dto.date) : undefined,
        },
      })
    })
  }

  async remove(userId: string, assetId: string, id: string) {
    return this.prisma.$transaction(async (tx) => {
      const asset = await tx.asset.findFirst({
        where: { id: assetId, userId },
        select: { id: true },
      })
      if (!asset) {
        throw new NotFoundException("Ativo não encontrado.")
      }

      const position = await tx.assetPosition.findFirst({
        where: { id, assetId },
      })
      if (!position) {
        throw new NotFoundException("Posição não encontrada.")
      }

      if (position.accountId) {
        await this.creditAccount(
          tx,
          userId,
          position.accountId,
          calculateAssetPositionCost(position.quantity, position.avgPrice),
        )
      }

      return tx.assetPosition.delete({ where: { id } })
    })
  }
}
