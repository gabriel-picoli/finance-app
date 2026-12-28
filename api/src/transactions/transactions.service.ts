import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common"

import { TransactionType } from "../generated/prisma/enums"
import { PrismaService } from "../prisma/prisma.service"
import { CreateTransactionDTO } from "./dto/create-transaction.dto"
import { UpdateTransactionDTO } from "./dto/update-transaction.dto"

@Injectable()
export class TransactionsService {
  constructor(private readonly prisma: PrismaService) {}

  // garante que a conta realmente eh do usuario logado
  private async ensureAccountOwnership(userId: string, accountId: string) {
    const account = await this.prisma.account.findFirst({
      where: { id: accountId, userId },
    })

    if (!account) {
      throw new BadRequestException("Conta inválida.")
    }

    return account
  }

  // garante que a categoria realmente eh do usuario logado
  private async ensureCategoryOwnership(userId: string, categoryId: string) {
    const category = await this.prisma.category.findFirst({
      where: { id: categoryId, userId },
    })

    if (!category) {
      throw new BadRequestException("Categoria inválida.")
    }

    return category
  }
  // garante que a forma de pagamento realmente eh do usuario logado
  private async ensurePaymentMethodOwnership(
    userId: string,
    paymentMethodId: string,
  ) {
    const paymentMethod = await this.prisma.paymentMethod.findFirst({
      where: { id: paymentMethodId, userId },
    })

    if (!paymentMethod) {
      throw new BadRequestException("Forma de pagamento inválida.")
    }

    return paymentMethod
  }

  // centraliza regra de INCOME somar e EXPENSE subtrair
  private balanceDelta(type: TransactionType, amount: number) {
    return type === TransactionType.INCOME ? amount : -amount
  }

  async create(userId: string, dto: CreateTransactionDTO) {
    await this.ensureAccountOwnership(userId, dto.accountId)
    await this.ensureCategoryOwnership(userId, dto.categoryId)
    await this.ensurePaymentMethodOwnership(userId, dto.paymentMethodId)

    const necessity =
      dto.type === TransactionType.EXPENSE ? (dto.necessity ?? null) : null

    return this.prisma.$transaction(async (tx) => {
      const transaction = await tx.transaction.create({
        data: {
          userId,
          accountId: dto.accountId,
          categoryId: dto.categoryId,
          paymentMethodId: dto.paymentMethodId,
          type: dto.type,
          necessity,
          description: dto.description,
          amount: dto.amount,
          date: new Date(dto.date),
        },
      })

      await tx.account.update({
        where: { id: dto.accountId },
        data: {
          balance: {
            increment: this.balanceDelta(dto.type, dto.amount),
          },
        },
      })

      return transaction
    })
  }

  findAll(userId: string) {
    return this.prisma.transaction.findMany({
      where: { userId },
      orderBy: { date: "desc" },
      include: { account: true, category: true, paymentMethod: true },
    })
  }

  async findOne(userId: string, id: string) {
    const transaction = await this.prisma.transaction.findFirst({
      where: { id, userId },
      include: { account: true, category: true, paymentMethod: true },
    })

    if (!transaction) {
      throw new NotFoundException("Transaction not found.")
    }

    return transaction
  }

  async update(userId: string, id: string, dto: UpdateTransactionDTO) {
    const existing = await this.findOne(userId, id)

    if (dto.accountId) {
      await this.ensureAccountOwnership(userId, dto.accountId)
    }

    if (dto.categoryId) {
      await this.ensureCategoryOwnership(userId, dto.categoryId)
    }

    if (dto.paymentMethodId) {
      await this.ensurePaymentMethodOwnership(userId, dto.paymentMethodId)
    }

    const nextType = dto.type ?? existing.type

    const nextNecessity =
      nextType === TransactionType.EXPENSE
        ? dto.necessity !== undefined
          ? dto.necessity
          : existing.necessity
        : null

    // tudo dentro desse bloco eh uma operaçao ATOMICA: ou tudo funciona, ou nao acontece nada
    return this.prisma.$transaction(async (tx) => {
      await tx.account.update({
        where: { id: existing.accountId },
        data: {
          balance: {
            increment: -this.balanceDelta(
              existing.type,
              Number(existing.amount),
            ),
          },
        },
      })

      const updated = await tx.transaction.update({
        where: { id },
        data: {
          accountId: dto.accountId,
          categoryId: dto.categoryId,
          paymentMethodId: dto.paymentMethodId,
          type: dto.type,
          necessity: nextNecessity,
          description: dto.description,
          amount: dto.amount,
          date: dto.date ? new Date(dto.date) : undefined,
        },
      })

      // aplica o efeito de transaçao nova na conta (nova ou a mesma)
      await tx.account.update({
        where: { id: updated.accountId },
        data: {
          balance: {
            increment: this.balanceDelta(updated.type, Number(updated.amount)),
          },
        },
      })

      return updated
    })
  }

  async remove(userId: string, id: string) {
    const existing = await this.findOne(userId, id)

    // tudo dentro desse bloco eh uma operaçao ATOMICA: ou tudo funciona, ou nao acontece nada
    return this.prisma.$transaction(async (tx) => {
      await tx.account.update({
        where: { id: existing.accountId },
        data: {
          balance: {
            increment: -this.balanceDelta(
              existing.type,
              Number(existing.amount),
            ),
          },
        },
      })

      return tx.transaction.delete({
        where: { id },
      })
    })
  }
}
