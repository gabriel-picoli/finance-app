import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common"

import { CreditCardsService } from "../credit-cards/credit-cards.service"
import { Prisma } from "../generated/prisma/client"
import { TransactionType } from "../generated/prisma/enums"
import { PrismaService } from "../prisma/prisma.service"
import {
  getDateRangeFilter,
  parseDateInSaoPaulo,
} from "../utils/date.utils"
import { CreateTransactionDTO } from "./dto/create-transaction.dto"
import { UpdateTransactionDTO } from "./dto/update-transaction.dto"

function toCents(value: number) {
  return Math.round(value * 100)
}

@Injectable()
export class TransactionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly creditCardsService: CreditCardsService,
  ) {}

  private async ensureAccountOwnership(
    tx: Prisma.TransactionClient,
    userId: string,
    accountId: string,
  ) {
    const account = await tx.account.findFirst({
      where: { id: accountId, userId },
    })

    if (!account) {
      throw new BadRequestException("Conta inválida.")
    }

    return account
  }

  private async ensureCategoryOwnership(
    tx: Prisma.TransactionClient,
    userId: string,
    categoryId: string,
    type: TransactionType,
  ) {
    const category = await tx.category.findFirst({
      where: { id: categoryId, userId },
    })

    if (!category || category.type !== type) {
      throw new BadRequestException("Categoria inválida.")
    }

    return category
  }

  private async ensurePaymentMethodOwnership(
    tx: Prisma.TransactionClient,
    userId: string,
    paymentMethodId: string,
  ) {
    const paymentMethod = await tx.paymentMethod.findFirst({
      where: { id: paymentMethodId, userId },
    })

    if (!paymentMethod) {
      throw new BadRequestException("Forma de pagamento inválida.")
    }

    return paymentMethod
  }

  private balanceDelta(type: TransactionType, amount: number) {
    return type === TransactionType.EXPENSE ? -amount : amount
  }

  async create(userId: string, dto: CreateTransactionDTO) {
    if (dto.isRecurring && dto.type !== TransactionType.REFUND) {
      return this.createRecurringSeries(userId, dto)
    }

    return this.prisma.$transaction(
      (tx) => this.createOne(tx, userId, dto, dto.date),
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    )
  }

  // exatamente o corpo que ja existia dentro do create(), so virou metodo
  // reutilizavel recebendo `tx` e a data da ocorrencia como parametro.
  private async createOne(
    tx: Prisma.TransactionClient,
    userId: string,
    dto: CreateTransactionDTO,
    dateString: string,
  ) {
    if (dto.type === TransactionType.REFUND) {
      if (!dto.originalTransactionId) {
        throw new BadRequestException(
          "Selecione a despesa original do estorno.",
        )
      }

      const original = await tx.transaction.findFirst({
        where: {
          id: dto.originalTransactionId,
          userId,
          type: TransactionType.EXPENSE,
        },
        include: { refunds: { select: { amount: true } } },
      })

      if (!original) {
        throw new BadRequestException("Despesa original inválida.")
      }

      const refundedAmount = original.refunds.reduce(
        (sum, refund) => sum + toCents(Number(refund.amount)),
        0,
      )
      if (
        refundedAmount + toCents(dto.amount) >
        toCents(Number(original.amount))
      ) {
        throw new BadRequestException(
          "O total de estornos não pode ultrapassar o valor da despesa.",
        )
      }

      const transaction = await tx.transaction.create({
        data: {
          userId,
          accountId: original.accountId,
          categoryId: original.categoryId,
          paymentMethodId: original.paymentMethodId,
          invoiceId: original.invoiceId,
          type: TransactionType.REFUND,
          necessity: null,
          description: dto.description || `Estorno de ${original.description}`,
          amount: dto.amount,
          date: parseDateInSaoPaulo(dateString),
          originalTransactionId: original.id,
        },
      })

      if (original.invoiceId) {
        await tx.invoice.update({
          where: { id: original.invoiceId },
          data: { totalAmount: { decrement: dto.amount } },
        })
      } else {
        await tx.account.update({
          where: { id: original.accountId },
          data: { balance: { increment: dto.amount } },
        })
      }

      return transaction
    }

    if (dto.originalTransactionId) {
      throw new BadRequestException(
        "A transação original só pode ser informada em um estorno.",
      )
    }

    if (!dto.accountId || !dto.categoryId || !dto.paymentMethodId) {
      throw new BadRequestException(
        "Informe conta, categoria e forma de pagamento.",
      )
    }

    const account = await this.ensureAccountOwnership(tx, userId, dto.accountId)

    await this.ensureCategoryOwnership(tx, userId, dto.categoryId, dto.type)
    await this.ensurePaymentMethodOwnership(tx, userId, dto.paymentMethodId)

    const parsedDate = parseDateInSaoPaulo(dateString)

    const invoiceId =
      dto.type === TransactionType.EXPENSE
        ? await this.resolveInvoiceId(tx, dto.paymentMethodId, parsedDate)
        : null

    const necessity =
      dto.type === TransactionType.EXPENSE ? (dto.necessity ?? null) : null

    const transaction = await tx.transaction.create({
      data: {
        userId,
        accountId: dto.accountId,
        categoryId: dto.categoryId,
        paymentMethodId: dto.paymentMethodId,
        invoiceId,
        type: dto.type,
        necessity,
        description: dto.description,
        amount: dto.amount,
        date: parsedDate,
      },
    })

    if (invoiceId) {
      await tx.invoice.update({
        where: { id: invoiceId },
        data: { totalAmount: { increment: dto.amount } },
      })
    } else {
      await tx.account.update({
        where: { id: account.id },
        data: {
          balance: { increment: this.balanceDelta(dto.type, dto.amount) },
        },
      })
    }

    return transaction
  }

  // gera N ocorrencias, uma por mes, cada uma numa transaction propria
  private async createRecurringSeries(
    userId: string,
    dto: CreateTransactionDTO,
  ) {
    const months = dto.recurringMonths ?? 12
    const baseDate = parseDateInSaoPaulo(dto.date)
    const created = []

    for (let i = 0; i < months; i++) {
      const occurrenceDate = this.addMonthsSafe(baseDate, i)
      const occurrenceDateString = occurrenceDate.toISOString().slice(0, 10)

      const transaction = await this.prisma.$transaction(
        (tx) => this.createOne(tx, userId, dto, occurrenceDateString),
        { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
      )

      created.push(transaction)
    }

    return created
  }

  private addMonthsSafe(date: Date, months: number): Date {
    const result = new Date(date)
    const originalDay = date.getDate()

    result.setDate(1)
    result.setMonth(result.getMonth() + months)

    const lastDayOfTargetMonth = new Date(
      result.getFullYear(),
      result.getMonth() + 1,
      0,
    ).getDate()

    result.setDate(Math.min(originalDay, lastDayOfTargetMonth))

    return result
  }

  findAll(
    userId: string,
    period?: { from?: string; to?: string },
  ) {
    const dateFilter = getDateRangeFilter(period)

    return this.prisma.transaction.findMany({
      where: {
        userId,
        ...(dateFilter && { date: dateFilter }),
      },
      orderBy: { date: "desc" },
      include: {
        account: true,
        category: true,
        paymentMethod: true,
        refunds: { select: { amount: true } },
      },
    })
  }

  async findOne(userId: string, id: string) {
    const transaction = await this.prisma.transaction.findFirst({
      where: { id, userId },
      include: {
        account: true,
        category: true,
        paymentMethod: true,
        refunds: { select: { amount: true } },
      },
    })

    if (!transaction) {
      throw new NotFoundException("Transaction not found.")
    }

    return transaction
  }

  async update(userId: string, id: string, dto: UpdateTransactionDTO) {
    return this.prisma.$transaction(
      async (tx) => {
        const existing = await tx.transaction.findFirst({
          where: { id, userId },
          include: { refunds: { select: { amount: true } } },
        })

        if (!existing) {
          throw new NotFoundException("Transaction not found.")
        }

        if (existing.type === TransactionType.REFUND) {
          if (
            (dto.type !== undefined && dto.type !== TransactionType.REFUND) ||
            (dto.originalTransactionId !== undefined &&
              dto.originalTransactionId !== existing.originalTransactionId) ||
            (dto.accountId !== undefined &&
              dto.accountId !== existing.accountId) ||
            (dto.categoryId !== undefined &&
              dto.categoryId !== existing.categoryId) ||
            (dto.paymentMethodId !== undefined &&
              dto.paymentMethodId !== existing.paymentMethodId)
          ) {
            throw new BadRequestException(
              "A conta e a categoria do estorno são herdadas da despesa original.",
            )
          }

          if (!existing.originalTransactionId) {
            throw new ConflictException("Estorno sem despesa original.")
          }

          const original = await tx.transaction.findFirst({
            where: {
              id: existing.originalTransactionId,
              userId,
              type: TransactionType.EXPENSE,
            },
            include: { refunds: { select: { id: true, amount: true } } },
          })

          if (!original) {
            throw new ConflictException(
              "A despesa original não está disponível.",
            )
          }

          const refundedAmount = original.refunds.reduce(
            (sum, refund) =>
              sum +
              (refund.id === existing.id ? 0 : toCents(Number(refund.amount))),
            0,
          )
          const nextAmount = dto.amount ?? Number(existing.amount)

          if (
            refundedAmount + toCents(nextAmount) >
            toCents(Number(original.amount))
          ) {
            throw new BadRequestException(
              "O total de estornos não pode ultrapassar o valor da despesa.",
            )
          }

          await tx.account.update({
            where: { id: existing.accountId },
            data: { balance: { decrement: Number(existing.amount) } },
          })

          const updated = await tx.transaction.update({
            where: { id },
            data: {
              description: dto.description,
              amount: dto.amount,
              date: dto.date ? parseDateInSaoPaulo(dto.date) : undefined,
            },
          })

          await tx.account.update({
            where: { id: existing.accountId },
            data: { balance: { increment: Number(updated.amount) } },
          })

          return updated
        }

        if (dto.type === TransactionType.REFUND) {
          throw new BadRequestException(
            "Para registrar um estorno, crie uma nova transação vinculada à despesa.",
          )
        }
        if (dto.originalTransactionId) {
          throw new BadRequestException(
            "A transação original só pode ser informada em um estorno.",
          )
        }

        const refundedAmount = existing.refunds.reduce(
          (sum, refund) => sum + toCents(Number(refund.amount)),
          0,
        )
        const nextType = dto.type ?? existing.type
        const nextAccountId = dto.accountId ?? existing.accountId
        const nextAmount = dto.amount ?? Number(existing.amount)

        if (
          refundedAmount > 0 &&
          (nextType !== TransactionType.EXPENSE ||
            nextAccountId !== existing.accountId)
        ) {
          throw new BadRequestException(
            "Não é possível alterar o tipo ou a conta de uma despesa com estornos.",
          )
        }

        if (refundedAmount > toCents(nextAmount)) {
          throw new BadRequestException(
            "O valor da despesa não pode ser menor que o total já estornado.",
          )
        }

        if (dto.accountId) {
          await this.ensureAccountOwnership(tx, userId, dto.accountId)
        }
        if (dto.categoryId) {
          await this.ensureCategoryOwnership(
            tx,
            userId,
            dto.categoryId,
            nextType,
          )
        }
        if (dto.paymentMethodId) {
          await this.ensurePaymentMethodOwnership(
            tx,
            userId,
            dto.paymentMethodId,
          )
        }

        const nextNecessity =
          nextType === TransactionType.EXPENSE
            ? dto.necessity !== undefined
              ? dto.necessity
              : existing.necessity
            : null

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
            accountId: nextAccountId,
            categoryId: dto.categoryId,
            paymentMethodId: dto.paymentMethodId,
            type: nextType,
            necessity: nextNecessity,
            description: dto.description,
            amount: dto.amount,
            date: dto.date ? parseDateInSaoPaulo(dto.date) : undefined,
          },
        })

        if (
          existing.type === TransactionType.EXPENSE &&
          dto.categoryId &&
          dto.categoryId !== existing.categoryId &&
          existing.refunds.length > 0
        ) {
          await tx.transaction.updateMany({
            where: { originalTransactionId: existing.id, userId },
            data: { categoryId: dto.categoryId },
          })
        }

        await tx.account.update({
          where: { id: updated.accountId },
          data: {
            balance: {
              increment: this.balanceDelta(
                updated.type,
                Number(updated.amount),
              ),
            },
          },
        })

        return updated
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    )
  }

  async remove(userId: string, id: string) {
    return this.prisma.$transaction(
      async (tx) => {
        const existing = await tx.transaction.findFirst({
          where: { id, userId },
          include: { refunds: { select: { id: true } } },
        })

        if (!existing) {
          throw new NotFoundException("Transaction not found.")
        }

        if (
          existing.type === TransactionType.EXPENSE &&
          existing.refunds.length
        ) {
          throw new ConflictException(
            "Remova os estornos vinculados antes de excluir esta despesa.",
          )
        }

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
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    )
  }

  private async resolveInvoiceId(
    tx: Prisma.TransactionClient,
    paymentMethodId: string,
    date: Date,
  ) {
    const creditCard = await tx.creditCard.findUnique({
      where: { paymentMethodId },
    })

    if (!creditCard) return null

    const invoice = await this.creditCardsService.findOrCreateInvoiceForDate(
      creditCard.id,
      date,
      tx, // opcional: só adicionar `tx: Prisma.TransactionClient = this.prisma` lá no CreditCardsService
    )

    return invoice.id
  }
}
