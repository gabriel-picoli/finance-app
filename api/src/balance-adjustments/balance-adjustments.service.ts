import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common"

import { PrismaService } from "../prisma/prisma.service"
import {
  getDateRangeFilter,
  type DateRangeFilter,
} from "../utils/date.utils"
import { CreateBalanceAdjustmentDTO } from "./dto/create-balance-adjustment.dto"

@Injectable()
export class BalanceAdjustmentsService {
  constructor(private readonly prisma: PrismaService) {}

  private async ensureAccountOwnership(userId: string, accountId: string) {
    const account = await this.prisma.account.findFirst({
      where: { id: accountId, userId },
    })

    if (!account) {
      throw new BadRequestException("Conta inválida.")
    }

    return account
  }

  async create(userId: string, dto: CreateBalanceAdjustmentDTO) {
    await this.ensureAccountOwnership(userId, dto.accountId)

    return this.prisma.$transaction(async (tx) => {
      const adjustment = await tx.balanceAdjustment.create({
        data: {
          userId,
          accountId: dto.accountId,
          amount: dto.amount,
          reason: dto.reason,
          date: new Date(dto.date),
        },
      })

      await tx.account.update({
        where: { id: dto.accountId },
        data: { balance: { increment: dto.amount } },
      })

      return adjustment
    })
  }

  findAll(userId: string, range?: DateRangeFilter) {
    const dateFilter = getDateRangeFilter(range)

    return this.prisma.balanceAdjustment.findMany({
      where: {
        userId,
        ...(dateFilter && { date: dateFilter }),
      },
      orderBy: { date: "desc" },
      include: { account: true },
    })
  }

  async remove(userId: string, id: string) {
    const adjustment = await this.prisma.balanceAdjustment.findFirst({
      where: { id, userId },
    })

    if (!adjustment) {
      throw new NotFoundException("Ajuste não encontrado.")
    }

    return this.prisma.$transaction(async (tx) => {
      await tx.account.update({
        where: { id: adjustment.accountId },
        data: { balance: { decrement: Number(adjustment.amount) } },
      })

      return tx.balanceAdjustment.delete({
        where: { id },
      })
    })
  }
}
