import { PartialType } from "@nestjs/mapped-types"

import { CreatePaymentMethodDTO } from "./create-payment-method.dto"

export class UpdatePaymentMethodDTO extends PartialType(
  CreatePaymentMethodDTO,
) {}
