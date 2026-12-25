import { Injectable, NotFoundException } from "@nestjs/common"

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
