import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleWhereUniqueInputSchema } from './ArticleWhereUniqueInputSchema';
import { ArticleUpdateWithoutUserInputSchema } from './ArticleUpdateWithoutUserInputSchema';
import { ArticleUncheckedUpdateWithoutUserInputSchema } from './ArticleUncheckedUpdateWithoutUserInputSchema';

export const ArticleUpdateWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.ArticleUpdateWithWhereUniqueWithoutUserInput> = z.strictObject({
  where: z.lazy(() => ArticleWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ArticleUpdateWithoutUserInputSchema), z.lazy(() => ArticleUncheckedUpdateWithoutUserInputSchema) ]),
});

export default ArticleUpdateWithWhereUniqueWithoutUserInputSchema;
