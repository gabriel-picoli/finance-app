import { Module } from "@nestjs/common"
import { ConfigModule } from "@nestjs/config"

import { AccountsController } from "./accounts/accounts.controller"
import { AccountsModule } from "./accounts/accounts.module"
import { AccountsService } from "./accounts/accounts.service"
import { AssetPositionsModule } from "./asset-positions/asset-positions.module"
import { AssetsModule } from "./assets/assets.module"
import { AuthModule } from "./auth/auth.module"
import { CategoriesModule } from "./categories/categories.module"
import { DashboardModule } from "./dashboard/dashboard.module"
import { PaymentMethodsModule } from "./payment-methods/payment-methods.module"
import { PrismaModule } from "./prisma/prisma.module"
import { TransactionsModule } from "./transactions/transactions.module"
import { TransfersModule } from './transfers/transfers.module';
import { BalanceAdjustmentsModule } from './balance-adjustments/balance-adjustments.module';
import { CreditCardsModule } from './credit-cards/credit-cards.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    AccountsModule,
    CategoriesModule,
    DashboardModule,
    TransactionsModule,
    PaymentMethodsModule,
    AssetsModule,
    AssetPositionsModule,
    TransfersModule,
    BalanceAdjustmentsModule,
    CreditCardsModule,
  ],
  providers: [AccountsService],
  controllers: [AccountsController],
})
export class AppModule {}
