import {
  Injectable,
  type OnModuleDestroy,
  type OnModuleInit,
} from "@nestjs/common"

import { PrismaClient } from "../generated/prisma/client"

@Injectable()
export class PrismaService
  // garantie que herde todos os metodos sem precisar reescrever nada
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    await this.$connect()
  }

  async onModuleDestroy() {
    await this.$disconnect()
  }
}
