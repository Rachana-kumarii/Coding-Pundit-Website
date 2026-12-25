import { z } from 'zod';

import { SEARCH_GROUP_IDS } from '../constants';

export const searchItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  detail: z.string(),
  href: z.string(),
  keywords: z.array(z.string()),
});

export const searchGroupSchema = z.object({
  id: z.enum(SEARCH_GROUP_IDS),
  items: z.array(searchItemSchema),
});

export const searchIndexSchema = z.object({
  groups: z.array(searchGroupSchema),
  hasFailed: z.boolean(),
});
