import { IsDateString, IsNumber, IsPositive, IsUUID } from "class-validator"

export class CreateAssetPositionDTO {
  @IsUUID()
  accountId: string

  @IsNumber()
  @IsPositive()
  quantity: number

  @IsNumber()
  @IsPositive()
  avgPrice: number

  @IsDateString()
  date: string
}
