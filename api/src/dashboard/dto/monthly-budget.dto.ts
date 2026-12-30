import { PartialType } from "@nestjs/mapped-types"
import { IsInt, IsNumber, Max, Min } from "class-validator"

export class CreateMonthlyBudgetDTO {
  @IsInt()
  @Min(1900)
  year: number

  @IsInt()
  @Min(1)
  @Max(12)
  month: number

  @IsNumber()
  @Min(0)
  amount: number
}

export class UpdateMonthlyBudgetDTO extends PartialType(
  CreateMonthlyBudgetDTO,
) {}
