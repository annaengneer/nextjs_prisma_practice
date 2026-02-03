import type { Prisma } from '../..';

import { z } from 'zod';
import { RoleSchema } from './RoleSchema';
import { OrganizationCreateNestedOneWithoutUserOrganizationsInputSchema } from './OrganizationCreateNestedOneWithoutUserOrganizationsInputSchema';

export const UserOrganizationCreateWithoutUserInputSchema: z.ZodType<Prisma.UserOrganizationCreateWithoutUserInput> = z.strictObject({
  role: z.lazy(() => RoleSchema).optional(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  organization: z.lazy(() => OrganizationCreateNestedOneWithoutUserOrganizationsInputSchema),
});

export default UserOrganizationCreateWithoutUserInputSchema;
