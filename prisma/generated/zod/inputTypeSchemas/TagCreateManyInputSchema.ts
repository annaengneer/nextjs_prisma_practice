import type { Prisma } from '../..';

import { z } from 'zod';

export const TagCreateManyInputSchema: z.ZodType<Prisma.TagCreateManyInput> = z.strictObject({
  id: z.number().int().optional(),
  name: z.string().min(1).max(30),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export default TagCreateManyInputSchema;
