import type { FastifyInstance } from 'fastify';

import { authController } from '@/modules/auth';
import { auditController } from '@/modules/audit';
import { healthController } from '@/modules/health';
import { roleController } from '@/modules/roles';
import { userController } from '@/modules/users';
import { problemController } from '@/modules/problems';
import { submissionController } from '@/modules/submissions';
import { dashboardController } from '@/modules/dashboard';
import { bookmarkController } from '@/modules/bookmarks';
import { eventController } from '@/modules/events';

export async function v1Routes(app: FastifyInstance): Promise<void> {
  await app.register(healthController);
  await app.register(authController);
  await app.register(roleController);
  await app.register(userController);
  await app.register(auditController);
  await app.register(problemController);
  await app.register(submissionController);
  await app.register(dashboardController);
  await app.register(bookmarkController);
  await app.register(eventController);
}
