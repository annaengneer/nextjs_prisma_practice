import type { Prisma } from '../..';

import { z } from 'zod';
import { RoleSchema } from './RoleSchema';

export const UserOrganizationCreateManyUserInputSchema: z.ZodType<Prisma.UserOrganizationCreateManyUserInput> = z.strictObject({
  id: z.number().int().optional(),
  role: z.lazy(() => RoleSchema).optional(),
  organizationId: z.number().int(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export default UserOrganizationCreateManyUserInputSchema;
