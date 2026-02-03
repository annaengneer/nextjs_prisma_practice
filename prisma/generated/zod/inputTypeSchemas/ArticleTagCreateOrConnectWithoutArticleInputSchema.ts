import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleTagWhereUniqueInputSchema } from './ArticleTagWhereUniqueInputSchema';
import { ArticleTagCreateWithoutArticleInputSchema } from './ArticleTagCreateWithoutArticleInputSchema';
import { ArticleTagUncheckedCreateWithoutArticleInputSchema } from './ArticleTagUncheckedCreateWithoutArticleInputSchema';

export const ArticleTagCreateOrConnectWithoutArticleInputSchema: z.ZodType<Prisma.ArticleTagCreateOrConnectWithoutArticleInput> = z.strictObject({
  where: z.lazy(() => ArticleTagWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ArticleTagCreateWithoutArticleInputSchema), z.lazy(() => ArticleTagUncheckedCreateWithoutArticleInputSchema) ]),
});

export default ArticleTagCreateOrConnectWithoutArticleInputSchema;
