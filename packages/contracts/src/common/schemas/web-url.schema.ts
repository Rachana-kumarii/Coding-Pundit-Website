import { z } from 'zod';

export const webUrlSchema = z.url({
  protocol: /^https?$/,
  error: 'Use a link that starts with http:// or https://',
});
