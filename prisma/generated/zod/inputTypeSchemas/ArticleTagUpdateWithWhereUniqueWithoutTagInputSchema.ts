import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleTagWhereUniqueInputSchema } from './ArticleTagWhereUniqueInputSchema';
import { ArticleTagUpdateWithoutTagInputSchema } from './ArticleTagUpdateWithoutTagInputSchema';
import { ArticleTagUncheckedUpdateWithoutTagInputSchema } from './ArticleTagUncheckedUpdateWithoutTagInputSchema';

export const ArticleTagUpdateWithWhereUniqueWithoutTagInputSchema: z.ZodType<Prisma.ArticleTagUpdateWithWhereUniqueWithoutTagInput> = z.strictObject({
  where: z.lazy(() => ArticleTagWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ArticleTagUpdateWithoutTagInputSchema), z.lazy(() => ArticleTagUncheckedUpdateWithoutTagInputSchema) ]),
});

export default ArticleTagUpdateWithWhereUniqueWithoutTagInputSchema;
