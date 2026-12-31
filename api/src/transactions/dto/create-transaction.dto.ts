import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
  Max,
  Min,
} from "class-validator"

import { ExpenseNecessity, TransactionType } from "../../generated/prisma/enums"

export class CreateTransactionDTO {
  @IsOptional()
  @IsUUID()
  accountId?: string

  @IsOptional()
  @IsUUID()
  categoryId?: string

  @IsOptional()
  @IsUUID()
  paymentMethodId?: string

  @IsEnum(TransactionType)
  type: TransactionType

  @IsOptional()
  @IsUUID()
  originalTransactionId?: string

  @IsOptional()
  @IsEnum(ExpenseNecessity)
  necessity?: ExpenseNecessity

  @IsString()
  @IsNotEmpty()
  description: string

  @IsNumber()
  @IsPositive()
  amount: number

  @IsDateString()
  date: string

  @IsOptional()
  @IsBoolean()
  isRecurring?: boolean

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(60)
  recurringMonths?: number
}
