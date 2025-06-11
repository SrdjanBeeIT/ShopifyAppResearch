/*
  Warnings:

  - You are about to alter the column `shopifyOrderId` on the `FailedOrder` table. The data in that column could be lost. The data in that column will be cast from `Int` to `BigInt`.
  - You are about to alter the column `shopifyOrderId` on the `SentOrder` table. The data in that column could be lost. The data in that column will be cast from `Int` to `BigInt`.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_FailedOrder" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "shopifyOrderId" BIGINT NOT NULL,
    "shop" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "reason" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_FailedOrder" ("createdAt", "id", "payload", "reason", "shop", "shopifyOrderId", "updatedAt") SELECT "createdAt", "id", "payload", "reason", "shop", "shopifyOrderId", "updatedAt" FROM "FailedOrder";
DROP TABLE "FailedOrder";
ALTER TABLE "new_FailedOrder" RENAME TO "FailedOrder";
CREATE UNIQUE INDEX "FailedOrder_shopifyOrderId_key" ON "FailedOrder"("shopifyOrderId");
CREATE TABLE "new_SentOrder" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "shopifyOrderId" BIGINT NOT NULL,
    "shop" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_SentOrder" ("createdAt", "id", "shop", "shopifyOrderId") SELECT "createdAt", "id", "shop", "shopifyOrderId" FROM "SentOrder";
DROP TABLE "SentOrder";
ALTER TABLE "new_SentOrder" RENAME TO "SentOrder";
CREATE UNIQUE INDEX "SentOrder_shopifyOrderId_key" ON "SentOrder"("shopifyOrderId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
