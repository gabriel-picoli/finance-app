import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from "class-validator"

import { AccountType } from "../../generated/prisma/enums"

export class CreateAccountDTO {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsString()
  @IsNotEmpty()
  institution: string

  @IsEnum(AccountType)
  type: AccountType

  @IsOptional()
  @IsString()
  color?: string

  @IsOptional()
  @IsNumber()
  initialBalance?: number

  @IsOptional()
  @IsNumber()
  targetAmount?: number
}
