import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common"

import { PrismaService } from "../prisma/prisma.service"
import {
  getDateRangeFilter,
  parseDateInSaoPaulo,
  type DateRangeFilter,
} from "../utils/date.utils"
import { CreateTransferDTO } from "./dto/create-transfer.dto"

@Injectable()
export class TransfersService {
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

  async create(userId: string, dto: CreateTransferDTO) {
    if (dto.fromAccountId === dto.toAccountId) {
      throw new BadRequestException(
        "A conta de origem e destino não podem ser a mesma.",
      )
    }

    await this.ensureAccountOwnership(userId, dto.fromAccountId)
    await this.ensureAccountOwnership(userId, dto.toAccountId)

    return this.prisma.$transaction(async (tx) => {
      const transfer = await tx.transfer.create({
        data: {
          userId,
          fromAccountId: dto.fromAccountId,
          toAccountId: dto.toAccountId,
          amount: dto.amount,
          description: dto.description,
          date: parseDateInSaoPaulo(dto.date),
        },
      })

      await tx.account.update({
        where: { id: dto.fromAccountId },
        data: { balance: { decrement: dto.amount } },
      })

      await tx.account.update({
        where: { id: dto.toAccountId },
        data: { balance: { increment: dto.amount } },
      })

      return transfer
    })
  }

  findAll(userId: string, range?: DateRangeFilter) {
    const dateFilter = getDateRangeFilter(range)

    return this.prisma.transfer.findMany({
      where: {
        userId,
        ...(dateFilter && { date: dateFilter }),
      },
      orderBy: { date: "desc" },
      include: {
        fromAccount: true,
        toAccount: true,
      },
    })
  }

  async findOne(userId: string, id: string) {
    const transfer = await this.prisma.transfer.findFirst({
      where: { id, userId },
      include: {
        fromAccount: true,
        toAccount: true,
      },
    })

    if (!transfer) {
      throw new NotFoundException("Transferência não encontrada.")
    }

    return transfer
  }

  async remove(userId: string, id: string) {
    const existing = await this.findOne(userId, id)

    return this.prisma.$transaction(async (tx) => {
      // reverte o efeito nos saldos antes de deletar
      await tx.account.update({
        where: { id: existing.fromAccountId },
        data: { balance: { increment: Number(existing.amount) } },
      })

      await tx.account.update({
        where: { id: existing.toAccountId },
        data: { balance: { decrement: Number(existing.amount) } },
      })

      return tx.transfer.delete({
        where: { id },
      })
    })
  }
}
