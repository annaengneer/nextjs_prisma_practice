import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleTagScalarWhereInputSchema } from './ArticleTagScalarWhereInputSchema';
import { ArticleTagUpdateManyMutationInputSchema } from './ArticleTagUpdateManyMutationInputSchema';
import { ArticleTagUncheckedUpdateManyWithoutTagInputSchema } from './ArticleTagUncheckedUpdateManyWithoutTagInputSchema';

export const ArticleTagUpdateManyWithWhereWithoutTagInputSchema: z.ZodType<Prisma.ArticleTagUpdateManyWithWhereWithoutTagInput> = z.strictObject({
  where: z.lazy(() => ArticleTagScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ArticleTagUpdateManyMutationInputSchema), z.lazy(() => ArticleTagUncheckedUpdateManyWithoutTagInputSchema) ]),
});

export default ArticleTagUpdateManyWithWhereWithoutTagInputSchema;
