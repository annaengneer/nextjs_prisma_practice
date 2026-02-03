import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleTagCreateNestedManyWithoutTagInputSchema } from './ArticleTagCreateNestedManyWithoutTagInputSchema';

export const TagCreateInputSchema: z.ZodType<Prisma.TagCreateInput> = z.strictObject({
  name: z.string().min(1).max(30),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  articleTags: z.lazy(() => ArticleTagCreateNestedManyWithoutTagInputSchema).optional(),
});

export default TagCreateInputSchema;
