import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleTagCreateManyArticleInputSchema } from './ArticleTagCreateManyArticleInputSchema';

export const ArticleTagCreateManyArticleInputEnvelopeSchema: z.ZodType<Prisma.ArticleTagCreateManyArticleInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ArticleTagCreateManyArticleInputSchema), z.lazy(() => ArticleTagCreateManyArticleInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default ArticleTagCreateManyArticleInputEnvelopeSchema;
