import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common"

import { CurrentUser } from "../auth/decorators/current-user.decorator"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"
import type { AuthenticatedUser } from "../auth/types/authenticated-user.types"
import { AssetPositionsService } from "./asset-positions.service"
import { CreateAssetPositionDTO } from "./dto/create-asset-position.dto"
import { UpdateAssetPositionDTO } from "./dto/update-asset-position.dto"

@Controller("assets/:assetId/positions")
@UseGuards(JwtAuthGuard)
export class AssetPositionsController {
  constructor(private readonly assetPositionsService: AssetPositionsService) {}

  @Post()
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Param("assetId") assetId: string,
    @Body() dto: CreateAssetPositionDTO,
  ) {
    return this.assetPositionsService.create(user.userId, assetId, dto)
  }

  @Get()
  findAll(
    @CurrentUser() user: AuthenticatedUser,
    @Param("assetId") assetId: string,
  ) {
    return this.assetPositionsService.findAll(user.userId, assetId)
  }

  @Get(":id")
  findOne(
    @CurrentUser() user: AuthenticatedUser,
    @Param("assetId") assetId: string,
    @Param("id") id: string,
  ) {
    return this.assetPositionsService.findOne(user.userId, assetId, id)
  }

  @Patch(":id")
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Param("assetId") assetId: string,
    @Param("id") id: string,
    @Body() dto: UpdateAssetPositionDTO,
  ) {
    return this.assetPositionsService.update(user.userId, assetId, id, dto)
  }

  @Delete(":id")
  remove(
    @CurrentUser() user: AuthenticatedUser,
    @Param("assetId") assetId: string,
    @Param("id") id: string,
  ) {
    return this.assetPositionsService.remove(user.userId, assetId, id)
  }
}
