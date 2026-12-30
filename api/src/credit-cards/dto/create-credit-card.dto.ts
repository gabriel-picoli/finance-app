import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  Min,
} from "class-validator"

export class CreateCreditCardDTO {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsString()
  @IsNotEmpty()
  institution: string

  @IsString()
  @IsNotEmpty()
  lastDigits: string

  @IsOptional()
  @IsString()
  color?: string

  @IsNumber()
  @IsPositive()
  limit: number

  @IsInt()
  @Min(1)
  @Max(31)
  closingDay: number

  @IsInt()
  @Min(1)
  @Max(31)
  dueDay: number
}
