import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleTagWhereInputSchema } from './ArticleTagWhereInputSchema';

export const ArticleTagListRelationFilterSchema: z.ZodType<Prisma.ArticleTagListRelationFilter> = z.strictObject({
  every: z.lazy(() => ArticleTagWhereInputSchema).optional(),
  some: z.lazy(() => ArticleTagWhereInputSchema).optional(),
  none: z.lazy(() => ArticleTagWhereInputSchema).optional(),
});

export default ArticleTagListRelationFilterSchema;
