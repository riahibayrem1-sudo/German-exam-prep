-- CreateTable
CREATE TABLE "PersonalizedLearningPathAttempt" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "module" TEXT NOT NULL,
    "activityId" TEXT NOT NULL,
    "activityType" TEXT NOT NULL,
    "score" INTEGER NOT NULL,
    "raw" JSONB NOT NULL,
    "tags" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "UserProgress" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "day" DATETIME NOT NULL,
    "activityCount" INTEGER NOT NULL,
    "avgScore" REAL NOT NULL,
    "topWeaknesses" JSONB NOT NULL,
    "skills" JSONB NOT NULL
);

-- CreateTable
CREATE TABLE "Recommendation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "items" JSONB NOT NULL,
    "expiresAt" DATETIME,
    "consumed" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE INDEX "PersonalizedLearningPathAttempt_userId_createdAt_idx" ON "PersonalizedLearningPathAttempt"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "PersonalizedLearningPathAttempt_module_activityType_idx" ON "PersonalizedLearningPathAttempt"("module", "activityType");

-- CreateIndex
CREATE INDEX "UserProgress_userId_day_idx" ON "UserProgress"("userId", "day");

-- CreateIndex
CREATE UNIQUE INDEX "UserProgress_userId_day_key" ON "UserProgress"("userId", "day");

-- CreateIndex
CREATE INDEX "Recommendation_userId_createdAt_idx" ON "Recommendation"("userId", "createdAt");
