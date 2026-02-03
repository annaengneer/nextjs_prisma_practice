import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleWhereUniqueInputSchema } from './ArticleWhereUniqueInputSchema';
import { ArticleCreateWithoutOrganizationInputSchema } from './ArticleCreateWithoutOrganizationInputSchema';
import { ArticleUncheckedCreateWithoutOrganizationInputSchema } from './ArticleUncheckedCreateWithoutOrganizationInputSchema';

export const ArticleCreateOrConnectWithoutOrganizationInputSchema: z.ZodType<Prisma.ArticleCreateOrConnectWithoutOrganizationInput> = z.strictObject({
  where: z.lazy(() => ArticleWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ArticleCreateWithoutOrganizationInputSchema), z.lazy(() => ArticleUncheckedCreateWithoutOrganizationInputSchema) ]),
});

export default ArticleCreateOrConnectWithoutOrganizationInputSchema;
