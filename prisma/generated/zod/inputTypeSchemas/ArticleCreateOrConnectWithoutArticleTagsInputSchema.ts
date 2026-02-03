import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleWhereUniqueInputSchema } from './ArticleWhereUniqueInputSchema';
import { ArticleCreateWithoutArticleTagsInputSchema } from './ArticleCreateWithoutArticleTagsInputSchema';
import { ArticleUncheckedCreateWithoutArticleTagsInputSchema } from './ArticleUncheckedCreateWithoutArticleTagsInputSchema';

export const ArticleCreateOrConnectWithoutArticleTagsInputSchema: z.ZodType<Prisma.ArticleCreateOrConnectWithoutArticleTagsInput> = z.strictObject({
  where: z.lazy(() => ArticleWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ArticleCreateWithoutArticleTagsInputSchema), z.lazy(() => ArticleUncheckedCreateWithoutArticleTagsInputSchema) ]),
});

export default ArticleCreateOrConnectWithoutArticleTagsInputSchema;
