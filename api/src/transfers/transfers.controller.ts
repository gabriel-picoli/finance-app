import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from "@nestjs/common"

import { CurrentUser } from "../auth/decorators/current-user.decorator"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"
import type { AuthenticatedUser } from "../auth/types/authenticated-user.types"
import { CreateTransferDTO } from "./dto/create-transfer.dto"
import { TransfersService } from "./transfers.service"

@Controller("transfers")
@UseGuards(JwtAuthGuard)
export class TransfersController {
  constructor(private readonly transfersService: TransfersService) {}

  @Post()
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateTransferDTO,
  ) {
    return this.transfersService.create(user.userId, dto)
  }

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.transfersService.findAll(user.userId)
  }

  @Get(":id")
  findOne(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string) {
    return this.transfersService.findOne(user.userId, id)
  }

  @Delete(":id")
  remove(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string) {
    return this.transfersService.remove(user.userId, id)
  }
}
