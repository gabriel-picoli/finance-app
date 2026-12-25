import { IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator"

import { AssetClass } from "../../generated/prisma/enums"

export class CreateAssetDTO {
  @IsString()
  @IsNotEmpty()
  ticker: string

  @IsString()
  @IsNotEmpty()
  name: string

  @IsEnum(AssetClass)
  class: AssetClass

  @IsOptional()
  @IsString()
  segment?: string
}
