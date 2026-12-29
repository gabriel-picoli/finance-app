import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common"

import { AccountType } from "../generated/prisma/enums"
import { PrismaService } from "../prisma/prisma.service"
import { CreateAccountDTO } from "./dto/create-account.dto"
import { UpdateAccountDTO } from "./dto/update-account.dto"

@Injectable()
export class AccountsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateAccountDTO) {
    const { initialBalance, ...rest } = dto

    return this.prisma.account.create({
      data: {
        ...rest,
        userId,
        balance: initialBalance ?? 0,
      },
    })
  }

  findAll(userId: string) {
    return this.prisma.account.findMany({
      where: { userId },
      orderBy: { createdAt: "asc" },
    })
  }

  async findOne(userId: string, id: string) {
    const account = await this.prisma.account.findFirst({
      where: { id, userId },
    })

    if (!account) {
      throw new NotFoundException("Account not found.")
    }

    return account
  }

  async update(userId: string, id: string, dto: UpdateAccountDTO) {
    await this.findOne(userId, id) // garante que existe e pertence ao usuario

    if (dto.type && dto.type !== AccountType.BROKERAGE) {
      const linkedPositions = await this.prisma.assetPosition.count({
        where: { accountId: id },
      })

      if (linkedPositions > 0) {
        throw new ConflictException(
          "Não é possível alterar o tipo de uma conta com aportes vinculados.",
        )
      }
    }

    return this.prisma.account.update({
      where: { id },
      data: dto,
    })
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id) // garante que existe e pertence ao usuario

    return this.prisma.account.delete({
      where: { id },
    })
  }
}
