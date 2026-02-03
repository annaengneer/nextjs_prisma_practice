import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleUncheckedCreateNestedManyWithoutUserInputSchema } from './ArticleUncheckedCreateNestedManyWithoutUserInputSchema';

export const UserUncheckedCreateWithoutUserOrganizationsInputSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutUserOrganizationsInput> = z.strictObject({
  id: z.number().int().optional(),
  username: z.string().min(1).max(30),
  email: z.email().min(1).max(255),
  password: z.string(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  articles: z.lazy(() => ArticleUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
});

export default UserUncheckedCreateWithoutUserOrganizationsInputSchema;
