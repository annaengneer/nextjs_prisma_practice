import type { Prisma } from '../..';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const ArticleTagAvgOrderByAggregateInputSchema: z.ZodType<Prisma.ArticleTagAvgOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  articleId: z.lazy(() => SortOrderSchema).optional(),
  tagId: z.lazy(() => SortOrderSchema).optional(),
});

export default ArticleTagAvgOrderByAggregateInputSchema;
