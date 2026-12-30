import {
  IsDateString,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
} from "class-validator"

export class CreateTransferDTO {
  @IsUUID()
  fromAccountId: string

  @IsUUID()
  toAccountId: string

  @IsNumber()
  @IsPositive()
  amount: number

  @IsOptional()
  @IsString()
  description?: string

  @IsDateString()
  date: string
}
