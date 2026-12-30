import { IsIn, IsNotEmpty, IsOptional, IsString } from "class-validator"

import { TransactionType } from "../../generated/prisma/enums"

const categoryTypes = [TransactionType.INCOME, TransactionType.EXPENSE] as const
type CategoryType = (typeof categoryTypes)[number]

export class CreateCategoryDTO {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsIn(categoryTypes)
  type: CategoryType

  @IsOptional()
  @IsString()
  icon?: string
}
