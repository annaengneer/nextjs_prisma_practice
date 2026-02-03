import type { Prisma } from '../..';

import { z } from 'zod';

export const ArticleUncheckedCreateWithoutArticleTagsInputSchema: z.ZodType<Prisma.ArticleUncheckedCreateWithoutArticleTagsInput> = z.strictObject({
  id: z.number().int().optional(),
  title: z.string().min(1).max(100),
  content: z.string().min(1),
  userId: z.number().int(),
  organizationId: z.number().int().optional().nullable(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export default ArticleUncheckedCreateWithoutArticleTagsInputSchema;
