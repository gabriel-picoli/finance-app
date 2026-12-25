import { IsDateString, IsNumber, IsOptional, IsPositive } from "class-validator"

export class CreateAssetPositionDTO {
  @IsNumber()
  @IsPositive()
  quantity: number

  @IsNumber()
  @IsPositive()
  avgPrice: number

  @IsOptional()
  @IsDateString()
  date?: string
}
