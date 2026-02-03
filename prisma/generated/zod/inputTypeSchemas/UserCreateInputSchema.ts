import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleCreateNestedManyWithoutUserInputSchema } from './ArticleCreateNestedManyWithoutUserInputSchema';
import { UserOrganizationCreateNestedManyWithoutUserInputSchema } from './UserOrganizationCreateNestedManyWithoutUserInputSchema';

export const UserCreateInputSchema: z.ZodType<Prisma.UserCreateInput> = z.strictObject({
  username: z.string().min(1).max(30),
  email: z.email().min(1).max(255),
  password: z.string(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  articles: z.lazy(() => ArticleCreateNestedManyWithoutUserInputSchema).optional(),
  userOrganizations: z.lazy(() => UserOrganizationCreateNestedManyWithoutUserInputSchema).optional(),
});

export default UserCreateInputSchema;
