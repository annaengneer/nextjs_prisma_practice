import type { Prisma } from '../..';

import { z } from 'zod';

export const ArticleTagUncheckedCreateWithoutTagInputSchema: z.ZodType<Prisma.ArticleTagUncheckedCreateWithoutTagInput> = z.strictObject({
  id: z.number().int().optional(),
  articleId: z.number().int(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export default ArticleTagUncheckedCreateWithoutTagInputSchema;
