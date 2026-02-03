import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleScalarWhereInputSchema } from './ArticleScalarWhereInputSchema';
import { ArticleUpdateManyMutationInputSchema } from './ArticleUpdateManyMutationInputSchema';
import { ArticleUncheckedUpdateManyWithoutOrganizationInputSchema } from './ArticleUncheckedUpdateManyWithoutOrganizationInputSchema';

export const ArticleUpdateManyWithWhereWithoutOrganizationInputSchema: z.ZodType<Prisma.ArticleUpdateManyWithWhereWithoutOrganizationInput> = z.strictObject({
  where: z.lazy(() => ArticleScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ArticleUpdateManyMutationInputSchema), z.lazy(() => ArticleUncheckedUpdateManyWithoutOrganizationInputSchema) ]),
});

export default ArticleUpdateManyWithWhereWithoutOrganizationInputSchema;
