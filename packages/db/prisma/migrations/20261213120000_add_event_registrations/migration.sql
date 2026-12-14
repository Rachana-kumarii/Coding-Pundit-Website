CREATE TABLE "event_registrations" (
    "id" UUID NOT NULL,
    "eventId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "registeredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "event_registrations_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "event_registrations_eventId_userId_key"
ON "event_registrations"("eventId", "userId");

CREATE INDEX "event_registrations_userId_registeredAt_idx"
ON "event_registrations"("userId", "registeredAt");

CREATE INDEX "event_registrations_eventId_registeredAt_idx"
ON "event_registrations"("eventId", "registeredAt");

ALTER TABLE "event_registrations"
ADD CONSTRAINT "event_registrations_eventId_fkey"
FOREIGN KEY ("eventId") REFERENCES "events"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "event_registrations"
ADD CONSTRAINT "event_registrations_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "users"("id")
ON DELETE CASCADE ON UPDATE CASCADE;
