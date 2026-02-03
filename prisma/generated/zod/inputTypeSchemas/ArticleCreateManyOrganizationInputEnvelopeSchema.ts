import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleCreateManyOrganizationInputSchema } from './ArticleCreateManyOrganizationInputSchema';

export const ArticleCreateManyOrganizationInputEnvelopeSchema: z.ZodType<Prisma.ArticleCreateManyOrganizationInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ArticleCreateManyOrganizationInputSchema), z.lazy(() => ArticleCreateManyOrganizationInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default ArticleCreateManyOrganizationInputEnvelopeSchema;
