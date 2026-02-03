import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleTagUncheckedCreateNestedManyWithoutTagInputSchema } from './ArticleTagUncheckedCreateNestedManyWithoutTagInputSchema';

export const TagUncheckedCreateInputSchema: z.ZodType<Prisma.TagUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  name: z.string().min(1).max(30),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  articleTags: z.lazy(() => ArticleTagUncheckedCreateNestedManyWithoutTagInputSchema).optional(),
});

export default TagUncheckedCreateInputSchema;
