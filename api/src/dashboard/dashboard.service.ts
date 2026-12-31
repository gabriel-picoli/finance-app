import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common"

import { Prisma } from "../generated/prisma/client"
import {
  AccountType,
  AssetClass,
  TransactionType,
} from "../generated/prisma/enums"
import { PrismaService } from "../prisma/prisma.service"
import {
  addCalendarDays,
  type DateParts,
  dateAtSaoPauloStartOfDay,
  daysInMonth,
  formatDateParts,
  getSaoPauloDateParts,
  shiftMonth,
} from "../utils/date.utils"
import { DashboardFilterDTO, DashboardPeriod } from "./dto/dashboard-filter.dto"
import {
  CreateInvestmentGoalDTO,
  UpdateInvestmentGoalDTO,
} from "./dto/investment-goal.dto"
import {
  CreateMonthlyBudgetDTO,
  UpdateMonthlyBudgetDTO,
} from "./dto/monthly-budget.dto"

type DateRange = {
  from: DateParts
  to: DateParts
}

type PeriodValues = {
  income: number
  expense: number
  saved: number
}

const SAVINGS_ACCOUNT_TYPES = new Set<AccountType>([
  AccountType.SAVINGS_BOX,
  AccountType.BROKERAGE,
])

const MILLISECONDS_PER_DAY = 86_400_000

const ASSET_CLASS_LABELS: Record<AssetClass, string> = {
  [AssetClass.STOCK]: "Ações",
  [AssetClass.FII]: "FIIs",
  [AssetClass.FIXED_INCOME]: "Renda fixa",
  [AssetClass.FUND]: "Fundos",
  [AssetClass.CRYPTO]: "Cripto",
}

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary(userId: string, filter: DashboardFilterDTO) {
    const range = this.getSelectedRange(filter)
    const previousRange = this.getPreviousRange(range, filter.period)
    const [current, previous] = await Promise.all([
      this.getPeriodValues(userId, range),
      this.getPeriodValues(userId, previousRange),
    ])
    const from = dateAtSaoPauloStartOfDay(formatDateParts(range.from))
    const until = dateAtSaoPauloStartOfDay(
      formatDateParts(addCalendarDays(range.to, 1)),
    )
    const months = this.getTouchedMonths(range)

    const [accounts, transactions, transfers, assets, monthlyBudgets, goals] =
      await Promise.all([
        this.prisma.account.findMany({
          where: { userId },
          orderBy: { createdAt: "asc" },
        }),
        this.prisma.transaction.findMany({
          where: {
            userId,
            date: { gte: from, lt: until },
            type: {
              in: [
                TransactionType.INCOME,
                TransactionType.EXPENSE,
                TransactionType.REFUND,
              ],
            },
          },
          include: { category: true },
          orderBy: [{ date: "desc" }, { createdAt: "desc" }],
        }),
        this.prisma.transfer.findMany({
          where: { userId, date: { gte: from, lt: until } },
          include: {
            fromAccount: { select: { type: true } },
            toAccount: { select: { type: true } },
          },
        }),
        this.prisma.asset.findMany({
          where: { userId },
          include: { positions: true },
          orderBy: { ticker: "asc" },
        }),
        this.prisma.monthlyBudget.findMany({
          where: { userId },
          orderBy: [{ year: "desc" }, { month: "desc" }],
        }),
        this.prisma.investmentGoal.findMany({ where: { userId } }),
      ])

    const categoryTotals = new Map<string, { name: string; amount: number }>()
    for (const transaction of transactions) {
      if (
        transaction.type === TransactionType.INCOME ||
        !transaction.category
      ) {
        continue
      }

      const currentCategory = categoryTotals.get(transaction.categoryId) ?? {
        name: transaction.category.name,
        amount: 0,
      }
      currentCategory.amount +=
        transaction.type === TransactionType.EXPENSE
          ? Number(transaction.amount)
          : -Number(transaction.amount)
      categoryTotals.set(transaction.categoryId, currentCategory)
    }

    const positiveCategoryTotal = Array.from(categoryTotals.values()).reduce(
      (sum, category) => sum + Math.max(category.amount, 0),
      0,
    )
    const categories = Array.from(categoryTotals.entries())
      .map(([id, category]) => ({
        id,
        name: category.name,
        amount: category.amount,
        percentage:
          category.amount > 0 && positiveCategoryTotal > 0
            ? (category.amount / positiveCategoryTotal) * 100
            : null,
      }))
      .sort((left, right) => right.amount - left.amount)

    const portfolioTotal = assets.reduce(
      (sum, asset) =>
        sum +
        asset.positions.reduce(
          (positionSum, position) =>
            positionSum + Number(position.quantity) * Number(position.avgPrice),
          0,
        ),
      0,
    )
    const portfolioByClass = new Map<AssetClass, number>()
    for (const asset of assets) {
      const invested = asset.positions.reduce(
        (sum, position) =>
          sum + Number(position.quantity) * Number(position.avgPrice),
        0,
      )
      portfolioByClass.set(
        asset.class,
        (portfolioByClass.get(asset.class) ?? 0) + invested,
      )
    }

    const limit = months.reduce((sum, month) => {
      const monthKey = month.year * 100 + month.month
      const fallback = monthlyBudgets.find(
        (budget) => budget.year * 100 + budget.month <= monthKey,
      )
      return sum + (fallback ? Number(fallback.amount) : 0)
    }, 0)
    const investmentGoals = this.buildInvestmentGoals(
      goals,
      assets,
      months,
      from,
      until,
    )
    const accountGoals = accounts
      .filter((account) => account.targetAmount !== null)
      .map((account) => ({
        id: account.id,
        name: account.name,
        current: Number(account.balance),
        target: Number(account.targetAmount),
        group: "short" as const,
        assetClass: null,
      }))

    const currentAccountTotal = accounts.reduce(
      (sum, account) => sum + Number(account.balance),
      0,
    )
    const freeBalance = accounts
      .filter(
        (account) =>
          account.type === AccountType.CHECKING ||
          account.type === AccountType.CASH,
      )
      .reduce((sum, account) => sum + Number(account.balance), 0)
    const cashflow = this.buildCashflow(range, transactions, transfers)

    return {
      period: {
        from: formatDateParts(range.from),
        to: formatDateParts(range.to),
        label: this.formatRangeLabel(
          range,
          filter.period === DashboardPeriod.CUSTOM,
        ),
      },
      totalBalance: freeBalance,
      accountsTotal: currentAccountTotal,
      kpis: {
        income: this.createKpi(current.income, previous.income),
        expense: this.createKpi(current.expense, previous.expense),
        saved: this.createKpi(current.saved, previous.saved),
      },
      cashflow,
      monthlyLimit: {
        spent: current.expense,
        limit,
      },
      categories,
      portfolio: {
        total: portfolioTotal,
        savedPercent:
          current.income > 0 ? (current.saved / current.income) * 100 : 0,
        slices: Array.from(portfolioByClass.entries())
          .filter(([, amount]) => amount > 0)
          .map(([assetClass, amount]) => ({
            id: assetClass,
            name: ASSET_CLASS_LABELS[assetClass],
            amount,
            percentage:
              portfolioTotal > 0 ? (amount / portfolioTotal) * 100 : 0,
          })),
      },
      goals: [...accountGoals, ...investmentGoals],
      accounts: accounts.map((account) => ({
        id: account.id,
        name: account.name,
        institution: account.institution,
        type: account.type,
        balance: Number(account.balance),
        color: account.color,
      })),
      recentTransactions: transactions.slice(0, 6).map((transaction) => ({
        id: transaction.id,
        title: transaction.description,
        category: transaction.category?.name ?? "Sem categoria",
        date: transaction.date.toISOString(),
        amount:
          transaction.type === TransactionType.EXPENSE
            ? -Number(transaction.amount)
            : Number(transaction.amount),
        type: transaction.type,
      })),
    }
  }

  private async getPeriodValues(
    userId: string,
    range: DateRange,
  ): Promise<PeriodValues> {
    const from = dateAtSaoPauloStartOfDay(formatDateParts(range.from))
    const until = dateAtSaoPauloStartOfDay(
      formatDateParts(addCalendarDays(range.to, 1)),
    )
    const [transactions, transfers] = await Promise.all([
      this.prisma.transaction.findMany({
        where: {
          userId,
          date: { gte: from, lt: until },
          type: {
            in: [
              TransactionType.INCOME,
              TransactionType.EXPENSE,
              TransactionType.REFUND,
            ],
          },
        },
        select: { type: true, amount: true },
      }),
      this.prisma.transfer.findMany({
        where: { userId, date: { gte: from, lt: until } },
        include: {
          fromAccount: { select: { type: true } },
          toAccount: { select: { type: true } },
        },
      }),
    ])

    const values: PeriodValues = { income: 0, expense: 0, saved: 0 }
    for (const transaction of transactions) {
      const amount = Number(transaction.amount)
      if (transaction.type === TransactionType.INCOME) values.income += amount
      if (transaction.type === TransactionType.EXPENSE) values.expense += amount
      if (transaction.type === TransactionType.REFUND) values.expense -= amount
    }
    for (const transfer of transfers) {
      const fromIsSavings = SAVINGS_ACCOUNT_TYPES.has(transfer.fromAccount.type)
      const toIsSavings = SAVINGS_ACCOUNT_TYPES.has(transfer.toAccount.type)
      if (fromIsSavings === toIsSavings) continue
      values.saved += (toIsSavings ? 1 : -1) * Number(transfer.amount)
    }

    return values
  }

  private getSelectedRange(filter: DashboardFilterDTO): DateRange {
    const today = getSaoPauloDateParts()

    if (filter.period === DashboardPeriod.CUSTOM) {
      if (!filter.from || !filter.to) {
        throw new BadRequestException(
          "Informe as datas inicial e final do período personalizado.",
        )
      }
      const from = this.parseDate(filter.from)
      const to = this.parseDate(filter.to)
      if (this.dateNumber(to) < this.dateNumber(from)) {
        throw new BadRequestException(
          "A data final deve ser igual ou posterior à inicial.",
        )
      }
      return { from, to }
    }

    const monthOffset =
      filter.period === DashboardPeriod.PREVIOUS_MONTH ? -1 : 0
    const monthStart = shiftMonth({ ...today, day: 1 }, monthOffset, false)
    const monthEnd = {
      ...monthStart,
      day:
        monthOffset === 0
          ? today.day
          : daysInMonth(monthStart.year, monthStart.month),
    }
    return { from: monthStart, to: monthEnd }
  }

  private getPreviousRange(
    range: DateRange,
    period?: DashboardPeriod,
  ): DateRange {
    if (period === DashboardPeriod.CURRENT_MONTH) {
      return {
        from: shiftMonth(range.from, -1, false),
        to: shiftMonth(range.to, -1, true),
      }
    }
    if (period === DashboardPeriod.PREVIOUS_MONTH) {
      const previousMonth = shiftMonth(range.from, -1, false)
      return {
        from: previousMonth,
        to: {
          ...previousMonth,
          day: daysInMonth(previousMonth.year, previousMonth.month),
        },
      }
    }

    const days = this.getRangeDays(range)

    const previousTo = addCalendarDays(range.from, -1)
    return {
      from: addCalendarDays(previousTo, -(days - 1)),
      to: previousTo,
    }
  }

  private buildCashflow(
    range: DateRange,
    transactions: Array<{
      type: TransactionType
      amount: Prisma.Decimal
      date: Date
    }>,
    transfers: Array<{
      amount: Prisma.Decimal
      date: Date
      fromAccount: { type: AccountType }
      toAccount: { type: AccountType }
    }>,
  ) {
    const days = this.getRangeDays(range)
    
    const daily = days <= 31
    const points = new Map<
      string,
      { label: string; income: number; expense: number; saved: number }
    >()

    const getPoint = (date: Date) => {
      const dateParts = getSaoPauloDateParts(date)
      const key = daily
        ? formatDateParts(dateParts)
        : `${dateParts.year}-${dateParts.month.toString().padStart(2, "0")}`
      let point = points.get(key)
      if (!point) {
        point = {
          label: this.formatBucketLabel(dateParts, daily),
          income: 0,
          expense: 0,
          saved: 0,
        }
        points.set(key, point)
      }
      return point
    }

    let cursor = { ...range.from }
    while (
      cursor.year < range.to.year ||
      (cursor.year === range.to.year &&
        (cursor.month < range.to.month ||
          (cursor.month === range.to.month && cursor.day <= range.to.day)))
    ) {
      getPoint(dateAtSaoPauloStartOfDay(formatDateParts(cursor)))
      cursor = daily
        ? addCalendarDays(cursor, 1)
        : shiftMonth({ ...cursor, day: 1 }, 1, false)
    }

    for (const transaction of transactions) {
      const point = getPoint(transaction.date)
      const amount = Number(transaction.amount)
      if (transaction.type === TransactionType.INCOME) point.income += amount
      if (transaction.type === TransactionType.EXPENSE) point.expense += amount
      if (transaction.type === TransactionType.REFUND) point.expense -= amount
    }
    for (const transfer of transfers) {
      const fromIsSavings = SAVINGS_ACCOUNT_TYPES.has(transfer.fromAccount.type)
      const toIsSavings = SAVINGS_ACCOUNT_TYPES.has(transfer.toAccount.type)
      if (fromIsSavings === toIsSavings) continue
      getPoint(transfer.date).saved +=
        (toIsSavings ? 1 : -1) * Number(transfer.amount)
    }

    const sortedPoints = Array.from(points.entries())
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([, point]) => point)

    return sortedPoints
  }

  private buildInvestmentGoals(
    goals: Array<{
      id: string
      assetClass: AssetClass
      month: number | null
      year: number | null
      amount: Prisma.Decimal
    }>,
    assets: Array<{
      class: AssetClass
      positions: Array<{
        quantity: Prisma.Decimal
        avgPrice: Prisma.Decimal
        date: Date
      }>
    }>,
    months: DateParts[],
    from: Date,
    until: Date,
  ) {
    const goalClasses = Array.from(
      new Set(goals.map((goal) => goal.assetClass)),
    )
    return goalClasses.flatMap((assetClass) => {
      const matchingGoals = goals.filter(
        (goal) => goal.assetClass === assetClass,
      )
      const target = months.reduce((sum, month) => {
        const specific = matchingGoals.find(
          (goal) => goal.year === month.year && goal.month === month.month,
        )
        const recurring = matchingGoals.find(
          (goal) => goal.year === null && goal.month === null,
        )
        const chosen = specific ?? recurring
        return sum + (chosen ? Number(chosen.amount) : 0)
      }, 0)
      if (target <= 0) return []

      const current = assets
        .filter((asset) => asset.class === assetClass)
        .reduce(
          (sum, asset) =>
            sum +
            asset.positions.reduce((assetSum, position) => {
              if (position.date < from || position.date >= until) {
                return assetSum
              }
              return (
                assetSum + Number(position.quantity) * Number(position.avgPrice)
              )
            }, 0),
          0,
        )

      return [
        {
          id: `investment-${assetClass}`,
          name: `${ASSET_CLASS_LABELS[assetClass]} · aportes`,
          current,
          target,
          group: "long" as const,
          assetClass,
        },
      ]
    })
  }

  private getTouchedMonths(range: DateRange): DateParts[] {
    const months: DateParts[] = []
    let cursor = { ...range.from, day: 1 }
    while (
      cursor.year < range.to.year ||
      (cursor.year === range.to.year && cursor.month <= range.to.month)
    ) {
      months.push(cursor)
      cursor = shiftMonth(cursor, 1, false)
    }
    return months
  }

  private formatRangeLabel(range: DateRange, custom: boolean) {
    const monthFormat = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      month: "long",
      year: "numeric",
    })
    const dayFormat = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
    const from = dateAtSaoPauloStartOfDay(formatDateParts(range.from))
    const to = dateAtSaoPauloStartOfDay(formatDateParts(range.to))
    const fromLabel = monthFormat.format(from)
    if (custom) {
      return `${dayFormat.format(from)} – ${dayFormat.format(to)}`
    }
    return fromLabel
  }

  private formatBucketLabel(parts: DateParts, daily: boolean) {
    const date = dateAtSaoPauloStartOfDay(formatDateParts(parts))
    return new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      day: daily ? "2-digit" : undefined,
      month: daily ? "2-digit" : "short",
      year: daily ? undefined : "2-digit",
    }).format(date)
  }

  private createKpi(value: number, previousValue: number) {
    return {
      value,
      previousValue,
      changePercent:
        previousValue === 0
          ? null
          : ((value - previousValue) / Math.abs(previousValue)) * 100,
    }
  }

  private parseDate(value: string): DateParts {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.slice(0, 10))
    if (!match) {
      throw new BadRequestException("Data inválida.")
    }
    const [, yearValue, monthValue, dayValue] = match
    const date = {
      year: Number(yearValue),
      month: Number(monthValue),
      day: Number(dayValue),
    }
    if (
      date.month < 1 ||
      date.month > 12 ||
      date.day < 1 ||
      date.day > daysInMonth(date.year, date.month)
    ) {
      throw new BadRequestException("Data inválida.")
    }
    return date
  }

  private dateNumber(parts: DateParts) {
    return Date.UTC(parts.year, parts.month - 1, parts.day)
  }

  private getRangeDays(range: DateRange) {
    return (
      (this.dateNumber(range.to) - this.dateNumber(range.from)) /
        MILLISECONDS_PER_DAY +
      1
    )
  }

  async findMonthlyBudgets(userId: string) {
    return this.prisma.monthlyBudget.findMany({
      where: { userId },
      orderBy: [{ year: "desc" }, { month: "desc" }],
    })
  }

  async createMonthlyBudget(userId: string, dto: CreateMonthlyBudgetDTO) {
    try {
      return await this.prisma.monthlyBudget.create({
        data: { ...dto, userId },
      })
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new ConflictException("Já existe um teto para esse mês.")
      }
      throw error
    }
  }

  async updateMonthlyBudget(
    userId: string,
    id: string,
    dto: UpdateMonthlyBudgetDTO,
  ) {
    const existing = await this.prisma.monthlyBudget.findFirst({
      where: { id, userId },
    })
    if (!existing) throw new NotFoundException("Teto mensal não encontrado.")

    try {
      return await this.prisma.monthlyBudget.update({
        where: { id },
        data: dto,
      })
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new ConflictException("Já existe um teto para esse mês.")
      }
      throw error
    }
  }

  async removeMonthlyBudget(userId: string, id: string) {
    const result = await this.prisma.monthlyBudget.deleteMany({
      where: { id, userId },
    })
    if (!result.count)
      throw new NotFoundException("Teto mensal não encontrado.")
    return { id }
  }

  async findInvestmentGoals(userId: string) {
    return this.prisma.investmentGoal.findMany({
      where: { userId },
      orderBy: [{ assetClass: "asc" }, { year: "desc" }, { month: "desc" }],
    })
  }

  async createInvestmentGoal(userId: string, dto: CreateInvestmentGoalDTO) {
    try {
      return await this.prisma.investmentGoal.create({
        data: {
          userId,
          assetClass: dto.assetClass,
          month: dto.month ?? null,
          year: dto.year ?? null,
          amount: dto.amount,
        },
      })
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new ConflictException(
          "Já existe uma meta para essa classe e esse período.",
        )
      }
      throw error
    }
  }

  async updateInvestmentGoal(
    userId: string,
    id: string,
    dto: UpdateInvestmentGoalDTO,
  ) {
    const existing = await this.prisma.investmentGoal.findFirst({
      where: { id, userId },
    })
    if (!existing) throw new NotFoundException("Meta de aporte não encontrada.")

    const month = dto.month === undefined ? existing.month : dto.month
    const year = dto.year === undefined ? existing.year : dto.year
    if ((month === null) !== (year === null)) {
      throw new BadRequestException("Mês e ano devem ser informados juntos.")
    }

    try {
      return await this.prisma.investmentGoal.update({
        where: { id },
        data: {
          assetClass: dto.assetClass,
          month: dto.month,
          year: dto.year,
          amount: dto.amount,
        },
      })
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new ConflictException(
          "Já existe uma meta para essa classe e esse período.",
        )
      }
      throw error
    }
  }

  async removeInvestmentGoal(userId: string, id: string) {
    const result = await this.prisma.investmentGoal.deleteMany({
      where: { id, userId },
    })
    if (!result.count) {
      throw new NotFoundException("Meta de aporte não encontrada.")
    }
    return { id }
  }
}
