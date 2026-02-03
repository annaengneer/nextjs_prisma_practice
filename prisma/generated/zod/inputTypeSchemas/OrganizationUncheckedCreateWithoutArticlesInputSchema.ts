import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationUncheckedCreateNestedManyWithoutOrganizationInputSchema } from './UserOrganizationUncheckedCreateNestedManyWithoutOrganizationInputSchema';

export const OrganizationUncheckedCreateWithoutArticlesInputSchema: z.ZodType<Prisma.OrganizationUncheckedCreateWithoutArticlesInput> = z.strictObject({
  id: z.number().int().optional(),
  name: z.string().min(1).max(30),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  userOrganizations: z.lazy(() => UserOrganizationUncheckedCreateNestedManyWithoutOrganizationInputSchema).optional(),
});

export default OrganizationUncheckedCreateWithoutArticlesInputSchema;
