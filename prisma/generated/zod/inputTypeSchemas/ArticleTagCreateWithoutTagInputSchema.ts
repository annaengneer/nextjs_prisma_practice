import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleCreateNestedOneWithoutArticleTagsInputSchema } from './ArticleCreateNestedOneWithoutArticleTagsInputSchema';

export const ArticleTagCreateWithoutTagInputSchema: z.ZodType<Prisma.ArticleTagCreateWithoutTagInput> = z.strictObject({
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  article: z.lazy(() => ArticleCreateNestedOneWithoutArticleTagsInputSchema),
});

export default ArticleTagCreateWithoutTagInputSchema;
