import type { Prisma } from '../..';

import { z } from 'zod';
import { RoleSchema } from './RoleSchema';

export const UserOrganizationCreateManyInputSchema: z.ZodType<Prisma.UserOrganizationCreateManyInput> = z.strictObject({
  id: z.number().int().optional(),
  role: z.lazy(() => RoleSchema).optional(),
  userId: z.number().int(),
  organizationId: z.number().int(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export default UserOrganizationCreateManyInputSchema;
