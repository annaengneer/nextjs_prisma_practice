import type { Prisma } from '../..';

import { z } from 'zod';

export const ArticleTagCreateManyTagInputSchema: z.ZodType<Prisma.ArticleTagCreateManyTagInput> = z.strictObject({
  id: z.number().int().optional(),
  articleId: z.number().int(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export default ArticleTagCreateManyTagInputSchema;
