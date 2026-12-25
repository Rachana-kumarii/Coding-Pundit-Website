import type { z } from 'zod';

import type { SEARCH_GROUP_IDS } from '../constants';
import type {
  searchGroupSchema,
  searchIndexSchema,
  searchItemSchema,
} from '../schemas/search.schema';

export type SearchGroupId = (typeof SEARCH_GROUP_IDS)[number];

export type SearchItem = z.infer<typeof searchItemSchema>;

export type SearchGroup = z.infer<typeof searchGroupSchema>;

export type SearchIndex = z.infer<typeof searchIndexSchema>;
