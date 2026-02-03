import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleUncheckedCreateNestedManyWithoutUserInputSchema } from './ArticleUncheckedCreateNestedManyWithoutUserInputSchema';
import { UserOrganizationUncheckedCreateNestedManyWithoutUserInputSchema } from './UserOrganizationUncheckedCreateNestedManyWithoutUserInputSchema';

export const UserUncheckedCreateInputSchema: z.ZodType<Prisma.UserUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  username: z.string().min(1).max(30),
  email: z.email().min(1).max(255),
  password: z.string(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  articles: z.lazy(() => ArticleUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
  userOrganizations: z.lazy(() => UserOrganizationUncheckedCreateNestedManyWithoutUserInputSchema).optional(),
});

export default UserUncheckedCreateInputSchema;
