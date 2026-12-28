import { Module } from "@nestjs/common"

import { TransfersController } from "./transfers.controller"
import { TransfersService } from "./transfers.service"

@Module({
  providers: [TransfersService],
  controllers: [TransfersController],
})
export class TransfersModule {}
