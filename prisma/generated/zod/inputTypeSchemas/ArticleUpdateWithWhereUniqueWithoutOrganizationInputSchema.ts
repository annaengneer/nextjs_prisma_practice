import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleWhereUniqueInputSchema } from './ArticleWhereUniqueInputSchema';
import { ArticleUpdateWithoutOrganizationInputSchema } from './ArticleUpdateWithoutOrganizationInputSchema';
import { ArticleUncheckedUpdateWithoutOrganizationInputSchema } from './ArticleUncheckedUpdateWithoutOrganizationInputSchema';

export const ArticleUpdateWithWhereUniqueWithoutOrganizationInputSchema: z.ZodType<Prisma.ArticleUpdateWithWhereUniqueWithoutOrganizationInput> = z.strictObject({
  where: z.lazy(() => ArticleWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ArticleUpdateWithoutOrganizationInputSchema), z.lazy(() => ArticleUncheckedUpdateWithoutOrganizationInputSchema) ]),
});

export default ArticleUpdateWithWhereUniqueWithoutOrganizationInputSchema;
