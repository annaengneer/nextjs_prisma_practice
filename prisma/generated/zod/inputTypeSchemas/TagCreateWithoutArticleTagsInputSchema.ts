import type { Prisma } from '../..';

import { z } from 'zod';

export const TagCreateWithoutArticleTagsInputSchema: z.ZodType<Prisma.TagCreateWithoutArticleTagsInput> = z.strictObject({
  name: z.string().min(1).max(30),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export default TagCreateWithoutArticleTagsInputSchema;
