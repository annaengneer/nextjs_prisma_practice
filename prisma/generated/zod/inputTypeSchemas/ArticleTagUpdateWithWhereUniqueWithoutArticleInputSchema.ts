import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleTagWhereUniqueInputSchema } from './ArticleTagWhereUniqueInputSchema';
import { ArticleTagUpdateWithoutArticleInputSchema } from './ArticleTagUpdateWithoutArticleInputSchema';
import { ArticleTagUncheckedUpdateWithoutArticleInputSchema } from './ArticleTagUncheckedUpdateWithoutArticleInputSchema';

export const ArticleTagUpdateWithWhereUniqueWithoutArticleInputSchema: z.ZodType<Prisma.ArticleTagUpdateWithWhereUniqueWithoutArticleInput> = z.strictObject({
  where: z.lazy(() => ArticleTagWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ArticleTagUpdateWithoutArticleInputSchema), z.lazy(() => ArticleTagUncheckedUpdateWithoutArticleInputSchema) ]),
});

export default ArticleTagUpdateWithWhereUniqueWithoutArticleInputSchema;
