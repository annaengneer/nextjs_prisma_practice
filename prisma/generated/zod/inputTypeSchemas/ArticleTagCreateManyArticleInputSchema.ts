import type { Prisma } from '../..';

import { z } from 'zod';

export const ArticleTagCreateManyArticleInputSchema: z.ZodType<Prisma.ArticleTagCreateManyArticleInput> = z.strictObject({
  id: z.number().int().optional(),
  tagId: z.number().int(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export default ArticleTagCreateManyArticleInputSchema;
