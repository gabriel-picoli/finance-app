import { Module } from "@nestjs/common"
import { ConfigModule } from "@nestjs/config"
import { AccountsController } from "./accounts/accounts.controller"
import { AccountsModule } from "./accounts/accounts.module"
import { AccountsService } from "./accounts/accounts.service"
import { AuthModule } from "./auth/auth.module"
import { CategoriesModule } from "./categories/categories.module"
import { PrismaModule } from "./prisma/prisma.module"

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    AccountsModule,
    CategoriesModule,
  ],
  providers: [AccountsService],
  controllers: [AccountsController],
})
export class AppModule {}
