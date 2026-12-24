import { IsNotEmpty, IsString } from "class-validator"

export class CreatePaymentMethodDTO {
  @IsString()
  @IsNotEmpty()
  name: string
}
