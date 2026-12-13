import type { FastifyInstance } from 'fastify';

import { getAuthenticatedUser } from '@/lib/auth/authorization';
import { ok } from '@/lib/http';

import { getUserDashboard } from '../services/dashboard.service';

export async function dashboardController(app: FastifyInstance): Promise<void> {
  app.get('/dashboard', async (request) => {
    const user = await getAuthenticatedUser(request);

    return ok(await getUserDashboard(user.id));
  });
}
