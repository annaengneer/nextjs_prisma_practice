import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleWhereInputSchema } from './ArticleWhereInputSchema';

export const ArticleScalarRelationFilterSchema: z.ZodType<Prisma.ArticleScalarRelationFilter> = z.strictObject({
  is: z.lazy(() => ArticleWhereInputSchema).optional(),
  isNot: z.lazy(() => ArticleWhereInputSchema).optional(),
});

export default ArticleScalarRelationFilterSchema;
