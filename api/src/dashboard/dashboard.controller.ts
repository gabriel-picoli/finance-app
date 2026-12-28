import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common"

import { CurrentUser } from "../auth/decorators/current-user.decorator"
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard"
import type { AuthenticatedUser } from "../auth/types/authenticated-user.types"
import { DashboardService } from "./dashboard.service"
import { DashboardFilterDTO } from "./dto/dashboard-filter.dto"
import {
  CreateInvestmentGoalDTO,
  UpdateInvestmentGoalDTO,
} from "./dto/investment-goal.dto"
import {
  CreateMonthlyBudgetDTO,
  UpdateMonthlyBudgetDTO,
} from "./dto/monthly-budget.dto"

@Controller("dashboard")
@UseGuards(JwtAuthGuard)
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get("summary")
  getSummary(
    @CurrentUser() user: AuthenticatedUser,
    @Query() filter: DashboardFilterDTO,
  ) {
    return this.dashboardService.getSummary(user.userId, filter)
  }

  @Get("budgets")
  findMonthlyBudgets(@CurrentUser() user: AuthenticatedUser) {
    return this.dashboardService.findMonthlyBudgets(user.userId)
  }

  @Post("budgets")
  createMonthlyBudget(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateMonthlyBudgetDTO,
  ) {
    return this.dashboardService.createMonthlyBudget(user.userId, dto)
  }

  @Patch("budgets/:id")
  updateMonthlyBudget(
    @CurrentUser() user: AuthenticatedUser,
    @Param("id") id: string,
    @Body() dto: UpdateMonthlyBudgetDTO,
  ) {
    return this.dashboardService.updateMonthlyBudget(user.userId, id, dto)
  }

  @Delete("budgets/:id")
  removeMonthlyBudget(
    @CurrentUser() user: AuthenticatedUser,
    @Param("id") id: string,
  ) {
    return this.dashboardService.removeMonthlyBudget(user.userId, id)
  }

  @Get("investment-goals")
  findInvestmentGoals(@CurrentUser() user: AuthenticatedUser) {
    return this.dashboardService.findInvestmentGoals(user.userId)
  }

  @Post("investment-goals")
  createInvestmentGoal(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateInvestmentGoalDTO,
  ) {
    return this.dashboardService.createInvestmentGoal(user.userId, dto)
  }

  @Patch("investment-goals/:id")
  updateInvestmentGoal(
    @CurrentUser() user: AuthenticatedUser,
    @Param("id") id: string,
    @Body() dto: UpdateInvestmentGoalDTO,
  ) {
    return this.dashboardService.updateInvestmentGoal(user.userId, id, dto)
  }

  @Delete("investment-goals/:id")
  removeInvestmentGoal(
    @CurrentUser() user: AuthenticatedUser,
    @Param("id") id: string,
  ) {
    return this.dashboardService.removeInvestmentGoal(user.userId, id)
  }
}
