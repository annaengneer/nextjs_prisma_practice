import type { Prisma } from '../..';

import { z } from 'zod';

export const UserCreateManyInputSchema: z.ZodType<Prisma.UserCreateManyInput> = z.strictObject({
  id: z.number().int().optional(),
  username: z.string().min(1).max(30),
  email: z.email().min(1).max(255),
  password: z.string(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export default UserCreateManyInputSchema;
