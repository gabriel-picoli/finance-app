ALTER TABLE "asset_positions" ADD COLUMN "accountId" TEXT;

CREATE INDEX "asset_positions_accountId_idx" ON "asset_positions"("accountId");

ALTER TABLE "asset_positions"
ADD CONSTRAINT "asset_positions_accountId_fkey"
FOREIGN KEY ("accountId") REFERENCES "accounts"("id")
ON DELETE SET NULL ON UPDATE CASCADE;
