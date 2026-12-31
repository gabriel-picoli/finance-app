import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common"

import { CurrentUser } from "../auth/decorators/current-user.decorator"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"
import type { AuthenticatedUser } from "../auth/types/authenticated-user.types"
import { BalanceAdjustmentsService } from "./balance-adjustments.service"
import { CreateBalanceAdjustmentDTO } from "./dto/create-balance-adjustment.dto"

@Controller("balance-adjustments")
@UseGuards(JwtAuthGuard)
export class BalanceAdjustmentsController {
  constructor(
    private readonly balanceAdjustmentsService: BalanceAdjustmentsService,
  ) {}

  @Post()
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateBalanceAdjustmentDTO,
  ) {
    return this.balanceAdjustmentsService.create(user.userId, dto)
  }

  @Get()
  findAll(
    @CurrentUser() user: AuthenticatedUser,
    @Query("from") from?: string,
    @Query("to") to?: string,
  ) {
    return this.balanceAdjustmentsService.findAll(user.userId, { from, to })
  }

  @Delete(":id")
  remove(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string) {
    return this.balanceAdjustmentsService.remove(user.userId, id)
  }
}
