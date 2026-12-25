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
import { AssetsService } from "./assets.service"
import { CreateAssetDTO } from "./dto/create-asset.dto"
import { UpdateAssetDTO } from "./dto/update-asset.dto"

@Controller("assets")
@UseGuards(JwtAuthGuard)
export class AssetsController {
  constructor(private readonly assetsService: AssetsService) {}

  @Post()
  create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateAssetDTO) {
    return this.assetsService.create(user.userId, dto)
  }

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.assetsService.findAll(user.userId)
  }

  @Get("portfolio-summary")
  getPortfolioSummary(@CurrentUser() user: AuthenticatedUser) {
    return this.assetsService.getPortfolioSummary(user.userId)
  }

  @Get(":id")
  findOne(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string) {
    return this.assetsService.findOne(user.userId, id)
  }

  @Patch(":id")
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Param("id") id: string,
    @Body() dto: UpdateAssetDTO,
  ) {
    return this.assetsService.update(user.userId, id, dto)
  }

  @Delete(":id")
  remove(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string) {
    return this.assetsService.remove(user.userId, id)
  }
}
