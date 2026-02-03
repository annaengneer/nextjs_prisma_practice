import { z } from 'zod';

export const ArticleCreateRequestSchema = z.object({
  title: z.string().min(1).max(100),
  content: z.string().min(1),
  organizationId: z.number().int().nullable().optional(),
  tagIds: z.array(z.number().int()),
});
