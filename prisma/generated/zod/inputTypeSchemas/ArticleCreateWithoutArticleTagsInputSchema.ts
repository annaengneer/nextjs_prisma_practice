import type { Prisma } from '../..';

import { z } from 'zod';
import { UserCreateNestedOneWithoutArticlesInputSchema } from './UserCreateNestedOneWithoutArticlesInputSchema';
import { OrganizationCreateNestedOneWithoutArticlesInputSchema } from './OrganizationCreateNestedOneWithoutArticlesInputSchema';

export const ArticleCreateWithoutArticleTagsInputSchema: z.ZodType<Prisma.ArticleCreateWithoutArticleTagsInput> = z.strictObject({
  title: z.string().min(1).max(100),
  content: z.string().min(1),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutArticlesInputSchema),
  organization: z.lazy(() => OrganizationCreateNestedOneWithoutArticlesInputSchema).optional(),
});

export default ArticleCreateWithoutArticleTagsInputSchema;
