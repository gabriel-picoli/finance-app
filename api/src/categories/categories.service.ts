import { Injectable, NotFoundException } from "@nestjs/common"

import { PrismaService } from "../prisma/prisma.service"
import { CreateCategoryDTO } from "./dto/create-category.dto"
import { UpdateCategoryDTO } from "./dto/update-category.dto"

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: string, dto: CreateCategoryDTO) {
    return this.prisma.category.create({
      data: {
        ...dto,
        userId,
      },
    })
  }

  findAll(userId: string) {
    return this.prisma.category.findMany({
      where: { userId },
      orderBy: { name: "asc" },
    })
  }

  async findOne(userId: string, id: string) {
    const category = await this.prisma.category.findFirst({
      where: { id, userId },
    })

    if (!category) {
      throw new NotFoundException("Category not found.")
    }

    return category
  }

  async update(userId: string, id: string, dto: UpdateCategoryDTO) {
    await this.findOne(userId, id) // garante que existe e pertence ao usuario

    return this.prisma.category.update({
      where: { id },
      data: dto,
    })
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id) // garante que existe e pertence ao usuario

    return this.prisma.category.delete({
      where: { id },
    })
  }
}
