ALTER TYPE "TransactionType" ADD VALUE 'REFUND';

ALTER TABLE "transactions"
ADD COLUMN "originalTransactionId" TEXT;

CREATE INDEX "transactions_originalTransactionId_idx"
ON "transactions"("originalTransactionId");

ALTER TABLE "transactions"
ADD CONSTRAINT "transactions_originalTransactionId_fkey"
FOREIGN KEY ("originalTransactionId") REFERENCES "transactions"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE TABLE "monthly_budgets" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "month" INTEGER NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "monthly_budgets_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "monthly_budgets_month_check" CHECK ("month" BETWEEN 1 AND 12),
    CONSTRAINT "monthly_budgets_amount_check" CHECK ("amount" >= 0)
);

CREATE TABLE "investment_goals" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "assetClass" "AssetClass" NOT NULL,
    "month" INTEGER,
    "year" INTEGER,
    "amount" DECIMAL(14,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "investment_goals_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "investment_goals_month_year_check" CHECK (
        ("month" IS NULL AND "year" IS NULL) OR
        ("month" IS NOT NULL AND "year" IS NOT NULL AND "month" BETWEEN 1 AND 12)
    ),
    CONSTRAINT "investment_goals_amount_check" CHECK ("amount" >= 0)
);

CREATE UNIQUE INDEX "monthly_budgets_userId_year_month_key"
ON "monthly_budgets"("userId", "year", "month");
CREATE UNIQUE INDEX "investment_goals_userId_assetClass_year_month_key"
ON "investment_goals"("userId", "assetClass", "year", "month");
CREATE UNIQUE INDEX "investment_goals_userId_assetClass_recurring_key"
ON "investment_goals"("userId", "assetClass") WHERE "month" IS NULL AND "year" IS NULL;

ALTER TABLE "monthly_budgets"
ADD CONSTRAINT "monthly_budgets_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "investment_goals"
ADD CONSTRAINT "investment_goals_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
