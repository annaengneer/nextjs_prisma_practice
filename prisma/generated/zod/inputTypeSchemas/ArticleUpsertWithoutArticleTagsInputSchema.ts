import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleUpdateWithoutArticleTagsInputSchema } from './ArticleUpdateWithoutArticleTagsInputSchema';
import { ArticleUncheckedUpdateWithoutArticleTagsInputSchema } from './ArticleUncheckedUpdateWithoutArticleTagsInputSchema';
import { ArticleCreateWithoutArticleTagsInputSchema } from './ArticleCreateWithoutArticleTagsInputSchema';
import { ArticleUncheckedCreateWithoutArticleTagsInputSchema } from './ArticleUncheckedCreateWithoutArticleTagsInputSchema';
import { ArticleWhereInputSchema } from './ArticleWhereInputSchema';

export const ArticleUpsertWithoutArticleTagsInputSchema: z.ZodType<Prisma.ArticleUpsertWithoutArticleTagsInput> = z.strictObject({
  update: z.union([ z.lazy(() => ArticleUpdateWithoutArticleTagsInputSchema), z.lazy(() => ArticleUncheckedUpdateWithoutArticleTagsInputSchema) ]),
  create: z.union([ z.lazy(() => ArticleCreateWithoutArticleTagsInputSchema), z.lazy(() => ArticleUncheckedCreateWithoutArticleTagsInputSchema) ]),
  where: z.lazy(() => ArticleWhereInputSchema).optional(),
});

export default ArticleUpsertWithoutArticleTagsInputSchema;
