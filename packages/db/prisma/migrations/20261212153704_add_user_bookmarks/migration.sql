-- CreateTable
CREATE TABLE "user_bookmarks" (
    "userId" UUID NOT NULL,
    "problemId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_bookmarks_pkey" PRIMARY KEY ("userId","problemId")
);

-- CreateIndex
CREATE INDEX "user_bookmarks_problemId_idx" ON "user_bookmarks"("problemId");

-- CreateIndex
CREATE INDEX "user_bookmarks_userId_createdAt_idx" ON "user_bookmarks"("userId", "createdAt");

-- AddForeignKey
ALTER TABLE "user_bookmarks" ADD CONSTRAINT "user_bookmarks_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_bookmarks" ADD CONSTRAINT "user_bookmarks_problemId_fkey" FOREIGN KEY ("problemId") REFERENCES "problems"("id") ON DELETE CASCADE ON UPDATE CASCADE;
