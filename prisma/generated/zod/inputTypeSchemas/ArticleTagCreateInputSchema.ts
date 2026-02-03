import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleCreateNestedOneWithoutArticleTagsInputSchema } from './ArticleCreateNestedOneWithoutArticleTagsInputSchema';
import { TagCreateNestedOneWithoutArticleTagsInputSchema } from './TagCreateNestedOneWithoutArticleTagsInputSchema';

export const ArticleTagCreateInputSchema: z.ZodType<Prisma.ArticleTagCreateInput> = z.strictObject({
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  article: z.lazy(() => ArticleCreateNestedOneWithoutArticleTagsInputSchema),
  tag: z.lazy(() => TagCreateNestedOneWithoutArticleTagsInputSchema),
});

export default ArticleTagCreateInputSchema;
