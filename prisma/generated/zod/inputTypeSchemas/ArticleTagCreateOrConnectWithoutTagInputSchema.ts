import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleTagWhereUniqueInputSchema } from './ArticleTagWhereUniqueInputSchema';
import { ArticleTagCreateWithoutTagInputSchema } from './ArticleTagCreateWithoutTagInputSchema';
import { ArticleTagUncheckedCreateWithoutTagInputSchema } from './ArticleTagUncheckedCreateWithoutTagInputSchema';

export const ArticleTagCreateOrConnectWithoutTagInputSchema: z.ZodType<Prisma.ArticleTagCreateOrConnectWithoutTagInput> = z.strictObject({
  where: z.lazy(() => ArticleTagWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ArticleTagCreateWithoutTagInputSchema), z.lazy(() => ArticleTagUncheckedCreateWithoutTagInputSchema) ]),
});

export default ArticleTagCreateOrConnectWithoutTagInputSchema;
