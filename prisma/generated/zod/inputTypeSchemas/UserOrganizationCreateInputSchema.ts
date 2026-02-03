import type { Prisma } from '../..';

import { z } from 'zod';
import { RoleSchema } from './RoleSchema';
import { UserCreateNestedOneWithoutUserOrganizationsInputSchema } from './UserCreateNestedOneWithoutUserOrganizationsInputSchema';
import { OrganizationCreateNestedOneWithoutUserOrganizationsInputSchema } from './OrganizationCreateNestedOneWithoutUserOrganizationsInputSchema';

export const UserOrganizationCreateInputSchema: z.ZodType<Prisma.UserOrganizationCreateInput> = z.strictObject({
  role: z.lazy(() => RoleSchema).optional(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutUserOrganizationsInputSchema),
  organization: z.lazy(() => OrganizationCreateNestedOneWithoutUserOrganizationsInputSchema),
});

export default UserOrganizationCreateInputSchema;
