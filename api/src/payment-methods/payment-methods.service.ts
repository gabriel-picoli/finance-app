import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common"

import { PrismaService } from "../prisma/prisma.service"
import { CreatePaymentMethodDTO } from "./dto/create-payment-method.dto"
import { UpdatePaymentMethodDTO } from "./dto/update-payment-method.dto"

@Injectable()
export class PaymentMethodsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreatePaymentMethodDTO) {
    const exists = await this.prisma.paymentMethod.findFirst({
      where: { userId, name: dto.name },
    })

    if (exists) {
      throw new ConflictException(
        "Já existe uma forma de pagamento com esse nome.",
      )
    }

    return this.prisma.paymentMethod.create({
      data: {
        userId,
        name: dto.name,
      },
    })
  }

  findAll(userId: string) {
    return this.prisma.paymentMethod.findMany({
      where: { userId },
      orderBy: { name: "asc" },
    })
  }

  async findOne(userId: string, id: string) {
    const paymentMethod = await this.prisma.paymentMethod.findFirst({
      where: { id, userId },
    })

    if (!paymentMethod) {
      throw new NotFoundException("Forma de pagamento não encontrada.")
    }

    return paymentMethod
  }

  async update(userId: string, id: string, dto: UpdatePaymentMethodDTO) {
    await this.findOne(userId, id)

    if (dto.name) {
      const duplicate = await this.prisma.paymentMethod.findFirst({
        where: {
          userId,
          name: dto.name,
          NOT: { id },
        },
      })

      if (duplicate) {
        throw new ConflictException(
          "Já existe uma forma de pagamento com esse nome.",
        )
      }
    }

    return this.prisma.paymentMethod.update({
      where: { id },
      data: {
        name: dto.name,
      },
    })
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id)

    const linkedTransactions = await this.prisma.transaction.count({
      where: { paymentMethodId: id, userId },
    })

    if (linkedTransactions > 0) {
      throw new ConflictException(
        "Não é possível excluir uma forma de pagamento vinculada a transações.",
      )
    }

    return this.prisma.paymentMethod.delete({
      where: { id },
    })
  }
}
