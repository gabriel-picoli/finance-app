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
import { CreditCardsService } from "./credit-cards.service"
import { CreateCreditCardDTO } from "./dto/create-credit-card.dto"
import { UpdateCreditCardDTO } from "./dto/update-credit-card.dto"

@Controller("credit-cards")
@UseGuards(JwtAuthGuard)
export class CreditCardsController {
  constructor(private readonly creditCardsService: CreditCardsService) {}

  @Post()
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateCreditCardDTO,
  ) {
    return this.creditCardsService.create(user.userId, dto)
  }

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.creditCardsService.findAll(user.userId)
  }

  @Get(":id")
  findOne(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string) {
    return this.creditCardsService.findOne(user.userId, id)
  }

  @Patch(":id")
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Param("id") id: string,
    @Body() dto: UpdateCreditCardDTO,
  ) {
    return this.creditCardsService.update(user.userId, id, dto)
  }

  @Delete(":id")
  remove(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string) {
    return this.creditCardsService.remove(user.userId, id)
  }
}
