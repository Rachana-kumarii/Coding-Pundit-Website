import { prisma } from '@pundit/db';
import type { PrismaClient } from '@pundit/db';
import type { CreateEventInput, EventListQuery, UpdateEventInput } from '@pundit/contracts';

type EventDbClient = PrismaClient | Parameters<Parameters<PrismaClient['$transaction']>[0]>[0];

function createEventData(input: CreateEventInput) {
  return {
    ...input,
    startsAt: new Date(input.startsAt),
    endsAt: input.endsAt ? new Date(input.endsAt) : null,
  };
}

function updateEventData(input: UpdateEventInput) {
  return {
    ...input,
    ...(input.startsAt ? { startsAt: new Date(input.startsAt) } : {}),
    ...(input.endsAt !== undefined ? { endsAt: input.endsAt ? new Date(input.endsAt) : null } : {}),
  };
}

export async function findEvents(input: EventListQuery, publishedOnly = false) {
  const where = {
    ...(publishedOnly ? { status: 'PUBLISHED' as const } : {}),
    ...(input.status && !publishedOnly ? { status: input.status } : {}),
    ...(input.category ? { category: input.category } : {}),
    ...(input.search
      ? {
          OR: [
            { title: { contains: input.search, mode: 'insensitive' as const } },
            { summary: { contains: input.search, mode: 'insensitive' as const } },
            { description: { contains: input.search, mode: 'insensitive' as const } },
          ],
        }
      : {}),
  };

  const [events, total] = await prisma.$transaction([
    prisma.event.findMany({
      where,
      skip: (input.page - 1) * input.limit,
      take: input.limit,
      orderBy: { startsAt: 'asc' },
    }),
    prisma.event.count({ where }),
  ]);

  return { events, total };
}

export async function findEventBySlug(slug: string) {
  return prisma.event.findFirst({
    where: { slug, status: 'PUBLISHED' },
  });
}

export async function findEventById(id: string, db: EventDbClient = prisma) {
  return db.event.findUnique({ where: { id } });
}

export async function createEventRecord(
  input: CreateEventInput,
  createdById: string,
  db: EventDbClient = prisma,
) {
  return db.event.create({
    data: {
      ...createEventData(input),
      createdById,
    },
  });
}

export async function updateEventRecord(
  id: string,
  input: UpdateEventInput,
  db: EventDbClient = prisma,
) {
  const fields = updateEventData(input);

  return db.event.update({
    where: { id },
    data: {
      ...fields,
      ...(input.status === 'PUBLISHED' ? { publishedAt: new Date() } : {}),
      ...(input.status === 'DRAFT' ? { publishedAt: null } : {}),
    },
  });
}

export async function deleteEventRecord(id: string, db: EventDbClient = prisma) {
  return db.event.delete({ where: { id } });
}

export async function withEventTransaction<T>(
  callback: (tx: Parameters<Parameters<PrismaClient['$transaction']>[0]>[0]) => Promise<T>,
): Promise<T> {
  return prisma.$transaction((tx) => callback(tx));
}

export async function upsertEventRegistration(eventId: string, userId: string) {
  return prisma.eventRegistration.upsert({
    where: {
      eventId_userId: { eventId, userId },
    },
    create: { eventId, userId },
    update: {},
  });
}

export async function findEventRegistration(eventId: string, userId: string) {
  return prisma.eventRegistration.findUnique({
    where: {
      eventId_userId: { eventId, userId },
    },
    select: { registeredAt: true },
  });
}

export async function findEventAttendees(eventId: string, input: { page: number; limit: number }) {
  const where = { eventId };

  const [registrations, total] = await prisma.$transaction([
    prisma.eventRegistration.findMany({
      where,
      select: {
        id: true,
        registeredAt: true,
        user: {
          select: {
            fullName: true,
            email: true,
            rollNumber: true,
            branch: true,
            year: true,
          },
        },
      },
      orderBy: { registeredAt: 'desc' },
      skip: (input.page - 1) * input.limit,
      take: input.limit,
    }),
    prisma.eventRegistration.count({ where }),
  ]);

  return {
    data: registrations.map(({ id, registeredAt, user }) => ({
      id,
      ...user,
      registeredAt,
    })),
    total,
  };
}
