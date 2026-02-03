import type { Prisma } from '../..';

import { z } from 'zod';
import { TagCreateNestedOneWithoutArticleTagsInputSchema } from './TagCreateNestedOneWithoutArticleTagsInputSchema';

export const ArticleTagCreateWithoutArticleInputSchema: z.ZodType<Prisma.ArticleTagCreateWithoutArticleInput> = z.strictObject({
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  tag: z.lazy(() => TagCreateNestedOneWithoutArticleTagsInputSchema),
});

export default ArticleTagCreateWithoutArticleInputSchema;
