import type { Prisma } from '../..';

import { z } from 'zod';

export const ArticleTagUncheckedCreateInputSchema: z.ZodType<Prisma.ArticleTagUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  articleId: z.number().int(),
  tagId: z.number().int(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export default ArticleTagUncheckedCreateInputSchema;
