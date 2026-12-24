import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
} from "class-validator"

import { ExpenseNecessity, TransactionType } from "../../generated/prisma/enums"

export class CreateTransactionDTO {
  @IsUUID()
  accountId: string

  @IsUUID()
  categoryId: string

  @IsUUID()
  paymentMethodId: string

  @IsEnum(TransactionType)
  type: TransactionType

  @IsOptional()
  @IsEnum(ExpenseNecessity)
  necessity?: ExpenseNecessity

  @IsString()
  @IsNotEmpty()
  description: string

  @IsNumber()
  @IsPositive() // evita ter duas fontes de verdade com valor negativo pra EXPENSE (que ja diz que eh uma despesa)
  amount: number

  @IsDateString()
  date: string
}
