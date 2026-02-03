import type { Prisma } from '../..';

import { z } from 'zod';
import { IntFilterSchema } from './IntFilterSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';

export const ArticleTagScalarWhereInputSchema: z.ZodType<Prisma.ArticleTagScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ArticleTagScalarWhereInputSchema), z.lazy(() => ArticleTagScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ArticleTagScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ArticleTagScalarWhereInputSchema), z.lazy(() => ArticleTagScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  articleId: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  tagId: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  createAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export default ArticleTagScalarWhereInputSchema;
