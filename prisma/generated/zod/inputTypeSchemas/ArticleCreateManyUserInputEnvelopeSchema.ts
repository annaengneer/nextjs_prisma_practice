import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleCreateManyUserInputSchema } from './ArticleCreateManyUserInputSchema';

export const ArticleCreateManyUserInputEnvelopeSchema: z.ZodType<Prisma.ArticleCreateManyUserInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ArticleCreateManyUserInputSchema), z.lazy(() => ArticleCreateManyUserInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default ArticleCreateManyUserInputEnvelopeSchema;
