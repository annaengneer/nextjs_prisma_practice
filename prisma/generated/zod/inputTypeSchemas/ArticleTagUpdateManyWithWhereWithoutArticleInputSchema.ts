import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleTagScalarWhereInputSchema } from './ArticleTagScalarWhereInputSchema';
import { ArticleTagUpdateManyMutationInputSchema } from './ArticleTagUpdateManyMutationInputSchema';
import { ArticleTagUncheckedUpdateManyWithoutArticleInputSchema } from './ArticleTagUncheckedUpdateManyWithoutArticleInputSchema';

export const ArticleTagUpdateManyWithWhereWithoutArticleInputSchema: z.ZodType<Prisma.ArticleTagUpdateManyWithWhereWithoutArticleInput> = z.strictObject({
  where: z.lazy(() => ArticleTagScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ArticleTagUpdateManyMutationInputSchema), z.lazy(() => ArticleTagUncheckedUpdateManyWithoutArticleInputSchema) ]),
});

export default ArticleTagUpdateManyWithWhereWithoutArticleInputSchema;
