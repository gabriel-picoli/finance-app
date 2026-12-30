import {
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
} from "class-validator"

export class CreateBalanceAdjustmentDTO {
  @IsUUID()
  accountId: string

  @IsNumber()
  amount: number

  @IsOptional()
  @IsString()
  reason?: string

  @IsDateString()
  date: string
}
