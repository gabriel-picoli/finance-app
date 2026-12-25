import { Global, Module } from "@nestjs/common"

import { PrismaService } from "./prisma.service"

// evita ficar importando o mudulo toda vez que usar o banco
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
