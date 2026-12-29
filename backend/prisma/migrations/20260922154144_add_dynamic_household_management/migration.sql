-- CreateEnum
CREATE TYPE "CategoryFieldType" AS ENUM ('TEXT', 'NUMBER', 'CURRENCY', 'SELECT', 'DATE', 'CHECKBOX');

-- CreateEnum
CREATE TYPE "RecurrenceFrequency" AS ENUM ('DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY', 'CUSTOM');

-- CreateEnum
CREATE TYPE "OccurrenceStatus" AS ENUM ('EXPECTED', 'RECEIVED', 'MISSED', 'SKIPPED', 'CANCELLED');

-- CreateTable
CREATE TABLE "categories" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "icon" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "category_fields" (
    "id" UUID NOT NULL,
    "categoryId" UUID NOT NULL,
    "label" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "type" "CategoryFieldType" NOT NULL,
    "placeholder" TEXT,
    "isRequired" BOOLEAN NOT NULL DEFAULT false,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "category_fields_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "category_field_options" (
    "id" UUID NOT NULL,
    "fieldId" UUID NOT NULL,
    "label" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "category_field_options_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "household_items" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "categoryId" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "household_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "household_item_values" (
    "id" UUID NOT NULL,
    "itemId" UUID NOT NULL,
    "fieldId" UUID NOT NULL,
    "value" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "household_item_values_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recurring_rules" (
    "id" UUID NOT NULL,
    "itemId" UUID NOT NULL,
    "frequency" "RecurrenceFrequency" NOT NULL,
    "interval" INTEGER NOT NULL DEFAULT 1,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),
    "reminder" BOOLEAN NOT NULL DEFAULT false,
    "reminderMinutes" INTEGER,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "recurring_rules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recurring_occurrences" (
    "id" UUID NOT NULL,
    "ruleId" UUID NOT NULL,
    "occurrenceDate" TIMESTAMP(3) NOT NULL,
    "status" "OccurrenceStatus" NOT NULL DEFAULT 'EXPECTED',
    "expectedAmount" DECIMAL(12,2),
    "actualAmount" DECIMAL(12,2),
    "reason" TEXT,
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "recurring_occurrences_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "categories_slug_key" ON "categories"("slug");

-- CreateIndex
CREATE INDEX "categories_isActive_idx" ON "categories"("isActive");

-- CreateIndex
CREATE INDEX "category_fields_categoryId_sortOrder_idx" ON "category_fields"("categoryId", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "category_fields_categoryId_key_key" ON "category_fields"("categoryId", "key");

-- CreateIndex
CREATE INDEX "category_field_options_fieldId_sortOrder_idx" ON "category_field_options"("fieldId", "sortOrder");

-- CreateIndex
CREATE INDEX "household_items_userId_idx" ON "household_items"("userId");

-- CreateIndex
CREATE INDEX "household_items_categoryId_idx" ON "household_items"("categoryId");

-- CreateIndex
CREATE INDEX "household_item_values_itemId_idx" ON "household_item_values"("itemId");

-- CreateIndex
CREATE INDEX "household_item_values_fieldId_idx" ON "household_item_values"("fieldId");

-- CreateIndex
CREATE UNIQUE INDEX "household_item_values_itemId_fieldId_key" ON "household_item_values"("itemId", "fieldId");

-- CreateIndex
CREATE INDEX "recurring_rules_itemId_idx" ON "recurring_rules"("itemId");

-- CreateIndex
CREATE INDEX "recurring_rules_startDate_idx" ON "recurring_rules"("startDate");

-- CreateIndex
CREATE INDEX "recurring_rules_isActive_idx" ON "recurring_rules"("isActive");

-- CreateIndex
CREATE INDEX "recurring_occurrences_occurrenceDate_idx" ON "recurring_occurrences"("occurrenceDate");

-- CreateIndex
CREATE INDEX "recurring_occurrences_status_idx" ON "recurring_occurrences"("status");

-- CreateIndex
CREATE INDEX "recurring_occurrences_ruleId_status_idx" ON "recurring_occurrences"("ruleId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "recurring_occurrences_ruleId_occurrenceDate_key" ON "recurring_occurrences"("ruleId", "occurrenceDate");

-- AddForeignKey
ALTER TABLE "category_fields" ADD CONSTRAINT "category_fields_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "category_field_options" ADD CONSTRAINT "category_field_options_fieldId_fkey" FOREIGN KEY ("fieldId") REFERENCES "category_fields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "household_items" ADD CONSTRAINT "household_items_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "household_item_values" ADD CONSTRAINT "household_item_values_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "household_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "household_item_values" ADD CONSTRAINT "household_item_values_fieldId_fkey" FOREIGN KEY ("fieldId") REFERENCES "category_fields"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recurring_rules" ADD CONSTRAINT "recurring_rules_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "household_items"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recurring_occurrences" ADD CONSTRAINT "recurring_occurrences_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "recurring_rules"("id") ON DELETE CASCADE ON UPDATE CASCADE;
