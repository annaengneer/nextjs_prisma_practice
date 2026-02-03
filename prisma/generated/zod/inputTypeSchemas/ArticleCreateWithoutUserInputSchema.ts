import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleTagCreateNestedManyWithoutArticleInputSchema } from './ArticleTagCreateNestedManyWithoutArticleInputSchema';
import { OrganizationCreateNestedOneWithoutArticlesInputSchema } from './OrganizationCreateNestedOneWithoutArticlesInputSchema';

export const ArticleCreateWithoutUserInputSchema: z.ZodType<Prisma.ArticleCreateWithoutUserInput> = z.strictObject({
  title: z.string().min(1).max(100),
  content: z.string().min(1),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  articleTags: z.lazy(() => ArticleTagCreateNestedManyWithoutArticleInputSchema).optional(),
  organization: z.lazy(() => OrganizationCreateNestedOneWithoutArticlesInputSchema).optional(),
});

export default ArticleCreateWithoutUserInputSchema;
