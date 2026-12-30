import { Injectable, NotFoundException } from "@nestjs/common"

import { Prisma } from "../generated/prisma/client"
import { PrismaService } from "../prisma/prisma.service"
import { CreateCreditCardDTO } from "./dto/create-credit-card.dto"
import { UpdateCreditCardDTO } from "./dto/update-credit-card.dto"

@Injectable()
export class CreditCardsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateCreditCardDTO) {
    return this.prisma.$transaction(async (tx) => {
      // cria o PaymentMethod correspondente, pra aparecer normalmente no select de transaçoes
      const paymentMethod = await tx.paymentMethod.create({
        data: {
          userId,
          name: dto.name,
        },
      })

      return tx.creditCard.create({
        data: {
          userId,
          paymentMethodId: paymentMethod.id,
          name: dto.name,
          institution: dto.institution,
          lastDigits: dto.lastDigits,
          color: dto.color,
          limit: dto.limit,
          closingDay: dto.closingDay,
          dueDay: dto.dueDay,
        },
      })
    })
  }

  async findAll(userId: string) {
    const cards = await this.prisma.creditCard.findMany({
      where: { userId },
      orderBy: { createdAt: "asc" },
    })

    return Promise.all(
      cards.map(async (card) => {
        const currentInvoice = await this.getOrCreateCurrentInvoice(card)
        return { ...card, currentInvoice }
      }),
    )
  }

  async findOne(userId: string, id: string) {
    const card = await this.ensureOwnership(userId, id)
    const currentInvoice = await this.getOrCreateCurrentInvoice(card)

    return { ...card, currentInvoice }
  }

  async update(userId: string, id: string, dto: UpdateCreditCardDTO) {
    const card = await this.ensureOwnership(userId, id)

    return this.prisma.$transaction(async (tx) => {
      if (dto.name) {
        await tx.paymentMethod.update({
          where: { id: card.paymentMethodId },
          data: { name: dto.name },
        })
      }

      return tx.creditCard.update({
        where: { id },
        data: {
          name: dto.name,
          institution: dto.institution,
          lastDigits: dto.lastDigits,
          color: dto.color,
          limit: dto.limit,
          closingDay: dto.closingDay,
          dueDay: dto.dueDay,
        },
      })
    })
  }

  async remove(userId: string, id: string) {
    const card = await this.ensureOwnership(userId, id)

    if (!card) {
      throw new NotFoundException("Cartão não encontrado.")
    }

    // apagar o cartão tambem remove o payment method vinculado (cascade)
    return this.prisma.creditCard.delete({
      where: { id },
    })
  }

  private async ensureOwnership(userId: string, id: string) {
    const card = await this.prisma.creditCard.findFirst({
      where: { id, userId },
    })

    if (!card) {
      throw new NotFoundException("Cartão não encontrado.")
    }

    return card
  }

  // calcula o periodo de referencia (mes/ano) da fatura ATUAL em aberto,
  // dado o dia de fechamento do cartao, e cria se ainda nao existir.
  async getOrCreateCurrentInvoice(card: {
    id: string
    closingDay: number
    dueDay: number
  }) {
    const now = new Date()

    const { referenceMonth, referenceYear, closingDate, dueDate } =
      this.resolveInvoicePeriod(now, card.closingDay, card.dueDay)

    const existing = await this.prisma.invoice.findUnique({
      where: {
        creditCardId_referenceMonth_referenceYear: {
          creditCardId: card.id,
          referenceMonth,
          referenceYear,
        },
      },
    })

    if (existing) return existing

    return this.prisma.invoice.create({
      data: {
        creditCardId: card.id,
        referenceMonth,
        referenceYear,
        closingDate,
        dueDate,
      },
    })
  }

  // dado um dia de compra, decide em qual mes/ano de referencia a fatura cai.
  // REGRA: se o dia da compra for DEPOIS do fechamento daquele mes, vai pra fatura do mes seguinte.
  resolveInvoicePeriod(purchaseDate: Date, closingDay: number, dueDay: number) {
    const day = purchaseDate.getDate()

    let month = purchaseDate.getMonth() + 1
    let year = purchaseDate.getFullYear()

    if (day > closingDay) {
      month += 1
      if (month > 12) {
        month = 1
        year += 1
      }
    }

    const closingDate = new Date(year, month - 1, closingDay)
    const dueDate = new Date(year, month - 1, dueDay)

    // se o vencimento eh antes do fechamento no calendario, significa que vence no mes seguinte
    if (dueDay < closingDay) {
      dueDate.setMonth(dueDate.getMonth() + 1)
    }

    return { referenceMonth: month, referenceYear: year, closingDate, dueDate }
  }

  async findOrCreateInvoiceForDate(
    creditCardId: string,
    date: Date,
    tx: Prisma.TransactionClient = this.prisma,
  ) {
    const card = await tx.creditCard.findUniqueOrThrow({
      where: { id: creditCardId },
    })

    const { referenceMonth, referenceYear, closingDate, dueDate } =
      this.resolveInvoicePeriod(date, card.closingDay, card.dueDay)

    const existing = await tx.invoice.findUnique({
      where: {
        creditCardId_referenceMonth_referenceYear: {
          creditCardId,
          referenceMonth,
          referenceYear,
        },
      },
    })

    if (existing) return existing

    return tx.invoice.create({
      data: {
        creditCardId,
        referenceMonth,
        referenceYear,
        closingDate,
        dueDate,
      },
    })
  }
}
