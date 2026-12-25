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
import { CreatePaymentMethodDTO } from "./dto/create-payment-method.dto"
import { UpdatePaymentMethodDTO } from "./dto/update-payment-method.dto"
import { PaymentMethodsService } from "./payment-methods.service"

@Controller("payment-methods")
@UseGuards(JwtAuthGuard)
export class PaymentMethodsController {
  constructor(private readonly paymentMethodsService: PaymentMethodsService) {}

  @Post()
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreatePaymentMethodDTO,
  ) {
    return this.paymentMethodsService.create(user.userId, dto)
  }

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.paymentMethodsService.findAll(user.userId)
  }

  @Get(":id")
  findOne(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string) {
    return this.paymentMethodsService.findOne(user.userId, id)
  }

  @Patch(":id")
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Param("id") id: string,
    @Body() dto: UpdatePaymentMethodDTO,
  ) {
    return this.paymentMethodsService.update(user.userId, id, dto)
  }

  @Delete(":id")
  remove(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string) {
    return this.paymentMethodsService.remove(user.userId, id)
  }
}
