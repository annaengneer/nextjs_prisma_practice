import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationCreateNestedManyWithoutOrganizationInputSchema } from './UserOrganizationCreateNestedManyWithoutOrganizationInputSchema';
import { ArticleCreateNestedManyWithoutOrganizationInputSchema } from './ArticleCreateNestedManyWithoutOrganizationInputSchema';

export const OrganizationCreateInputSchema: z.ZodType<Prisma.OrganizationCreateInput> = z.strictObject({
  name: z.string().min(1).max(30),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  userOrganizations: z.lazy(() => UserOrganizationCreateNestedManyWithoutOrganizationInputSchema).optional(),
  articles: z.lazy(() => ArticleCreateNestedManyWithoutOrganizationInputSchema).optional(),
});

export default OrganizationCreateInputSchema;
