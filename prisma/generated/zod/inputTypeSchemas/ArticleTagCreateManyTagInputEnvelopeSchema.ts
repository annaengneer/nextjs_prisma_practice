import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleTagCreateManyTagInputSchema } from './ArticleTagCreateManyTagInputSchema';

export const ArticleTagCreateManyTagInputEnvelopeSchema: z.ZodType<Prisma.ArticleTagCreateManyTagInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ArticleTagCreateManyTagInputSchema), z.lazy(() => ArticleTagCreateManyTagInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default ArticleTagCreateManyTagInputEnvelopeSchema;
