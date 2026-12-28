import {
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  Max,
  Min,
  Validate,
  type ValidationArguments,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
} from "class-validator"

import { AssetClass } from "../../generated/prisma/enums"

@ValidatorConstraint({ name: "monthYearPair", async: false })
class MonthYearPairConstraint implements ValidatorConstraintInterface {
  validate(_value: unknown, args: ValidationArguments) {
    const value = args.object as { month?: number | null; year?: number | null }
    return (
      (value.month == null && value.year == null) ||
      (value.month != null && value.year != null)
    )
  }

  defaultMessage() {
    return "Mês e ano devem ser informados juntos."
  }
}

export class CreateInvestmentGoalDTO {
  @IsEnum(AssetClass)
  assetClass: AssetClass

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(12)
  @Validate(MonthYearPairConstraint)
  month?: number | null

  @IsOptional()
  @IsInt()
  @Min(1900)
  year?: number | null

  @IsNumber()
  @Min(0)
  amount: number
}

export class UpdateInvestmentGoalDTO {
  @IsOptional()
  @IsEnum(AssetClass)
  assetClass?: AssetClass

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(12)
  month?: number | null

  @IsOptional()
  @IsInt()
  @Min(1900)
  year?: number | null

  @IsOptional()
  @IsNumber()
  @Min(0)
  amount?: number
}
