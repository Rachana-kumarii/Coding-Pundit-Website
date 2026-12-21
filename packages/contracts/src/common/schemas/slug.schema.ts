import { z } from 'zod';

export function createSlugSchema(maxLength: number, reservedSlugs: string[]) {
  return z
    .string()
    .trim()
    .min(3)
    .max(maxLength)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens')
    .refine((slug) => !reservedSlugs.includes(slug), 'This slug is reserved. Choose another one');
}
