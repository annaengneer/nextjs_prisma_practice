import type { Prisma } from '../..';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const ArticleTagOrderByRelationAggregateInputSchema: z.ZodType<Prisma.ArticleTagOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export default ArticleTagOrderByRelationAggregateInputSchema;
