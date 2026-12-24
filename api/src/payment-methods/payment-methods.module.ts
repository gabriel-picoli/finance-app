import { Module } from "@nestjs/common"

import { PaymentMethodsController } from "./payment-methods.controller"
import { PaymentMethodsService } from "./payment-methods.service"

@Module({
  providers: [PaymentMethodsService],
  controllers: [PaymentMethodsController],
})
export class PaymentMethodsModule {}
