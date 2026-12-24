import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  IsUUID,
} from "class-validator"

import { TransactionType } from "../../generated/prisma/enums"

export class CreateTransactionDTO {
  @IsUUID()
  accountId: string

  @IsUUID()
  categoryId: string

  @IsEnum(TransactionType)
  type: TransactionType

  @IsString()
  @IsNotEmpty()
  description: string

  @IsNumber()
  @IsPositive() // evita ter duas fontes de verdade com valor negativo pra EXPENSE (que ja diz que eh uma despesa)
  amount: number

  @IsDateString()
  date: string
}
