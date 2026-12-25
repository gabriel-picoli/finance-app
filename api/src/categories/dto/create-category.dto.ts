import { IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator"

import { TransactionType } from "../../generated/prisma/enums"

export class CreateCategoryDTO {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsEnum(TransactionType)
  type: TransactionType

  @IsOptional()
  @IsString()
  icon?: string
}
