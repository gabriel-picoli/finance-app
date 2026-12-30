import { Module } from '@nestjs/common';
import { BalanceAdjustmentsController } from './balance-adjustments.controller';
import { BalanceAdjustmentsService } from './balance-adjustments.service';

@Module({
  controllers: [BalanceAdjustmentsController],
  providers: [BalanceAdjustmentsService]
})
export class BalanceAdjustmentsModule {}
