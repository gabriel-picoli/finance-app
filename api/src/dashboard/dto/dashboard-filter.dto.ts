import { IsDateString, IsEnum, IsOptional } from "class-validator"

export enum DashboardPeriod {
  CURRENT_MONTH = "current-month",
  PREVIOUS_MONTH = "previous-month",
  CUSTOM = "custom",
}

export class DashboardFilterDTO {
  @IsOptional()
  @IsEnum(DashboardPeriod)
  period?: DashboardPeriod = DashboardPeriod.CURRENT_MONTH

  @IsOptional()
  @IsDateString()
  from?: string

  @IsOptional()
  @IsDateString()
  to?: string
}
