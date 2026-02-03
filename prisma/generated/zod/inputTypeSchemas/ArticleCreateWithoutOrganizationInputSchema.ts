import type { Prisma } from '../..';

import { z } from 'zod';
import { UserCreateNestedOneWithoutArticlesInputSchema } from './UserCreateNestedOneWithoutArticlesInputSchema';
import { ArticleTagCreateNestedManyWithoutArticleInputSchema } from './ArticleTagCreateNestedManyWithoutArticleInputSchema';

export const ArticleCreateWithoutOrganizationInputSchema: z.ZodType<Prisma.ArticleCreateWithoutOrganizationInput> = z.strictObject({
  title: z.string().min(1).max(100),
  content: z.string().min(1),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutArticlesInputSchema),
  articleTags: z.lazy(() => ArticleTagCreateNestedManyWithoutArticleInputSchema).optional(),
});

export default ArticleCreateWithoutOrganizationInputSchema;
