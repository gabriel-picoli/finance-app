import { Module } from "@nestjs/common"

import { AssetPositionsController } from "./asset-positions.controller"
import { AssetPositionsService } from "./asset-positions.service"

@Module({
  providers: [AssetPositionsService],
  controllers: [AssetPositionsController],
})
export class AssetPositionsModule {}
