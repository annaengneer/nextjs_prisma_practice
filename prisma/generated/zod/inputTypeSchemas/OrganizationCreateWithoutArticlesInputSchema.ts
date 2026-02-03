import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationCreateNestedManyWithoutOrganizationInputSchema } from './UserOrganizationCreateNestedManyWithoutOrganizationInputSchema';

export const OrganizationCreateWithoutArticlesInputSchema: z.ZodType<Prisma.OrganizationCreateWithoutArticlesInput> = z.strictObject({
  name: z.string().min(1).max(30),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  userOrganizations: z.lazy(() => UserOrganizationCreateNestedManyWithoutOrganizationInputSchema).optional(),
});

export default OrganizationCreateWithoutArticlesInputSchema;
