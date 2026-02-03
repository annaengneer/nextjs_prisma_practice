import type { Prisma } from '../..';

import { z } from 'zod';
import { IntFilterSchema } from './IntFilterSchema';
import { EnumRoleFilterSchema } from './EnumRoleFilterSchema';
import { RoleSchema } from './RoleSchema';
import { DateTimeFilterSchema } from './DateTimeFilterSchema';

export const UserOrganizationScalarWhereInputSchema: z.ZodType<Prisma.UserOrganizationScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => UserOrganizationScalarWhereInputSchema), z.lazy(() => UserOrganizationScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserOrganizationScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserOrganizationScalarWhereInputSchema), z.lazy(() => UserOrganizationScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  role: z.union([ z.lazy(() => EnumRoleFilterSchema), z.lazy(() => RoleSchema) ]).optional(),
  userId: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  organizationId: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  createAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export default UserOrganizationScalarWhereInputSchema;
