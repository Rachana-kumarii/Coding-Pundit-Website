CREATE TYPE "BranchCode" AS ENUM ('CS', 'EC', 'EE', 'ME', 'CE', 'BT');

ALTER TABLE "users"
ADD COLUMN "rollNumber" TEXT,
ADD COLUMN "branch" "BranchCode",
ADD COLUMN "year" INTEGER;

CREATE UNIQUE INDEX "users_rollNumber_key" ON "users"("rollNumber");

ALTER TABLE "users"
ADD CONSTRAINT "users_year_check" CHECK ("year" IS NULL OR "year" BETWEEN 1 AND 4);
