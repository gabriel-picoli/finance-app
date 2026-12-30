import { PartialType } from "@nestjs/mapped-types"

import { CreateCreditCardDTO } from "./create-credit-card.dto"

export class UpdateCreditCardDTO extends PartialType(CreateCreditCardDTO) {}
