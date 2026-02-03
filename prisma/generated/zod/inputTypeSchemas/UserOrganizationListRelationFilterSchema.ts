import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationWhereInputSchema } from './UserOrganizationWhereInputSchema';

export const UserOrganizationListRelationFilterSchema: z.ZodType<Prisma.UserOrganizationListRelationFilter> = z.strictObject({
  every: z.lazy(() => UserOrganizationWhereInputSchema).optional(),
  some: z.lazy(() => UserOrganizationWhereInputSchema).optional(),
  none: z.lazy(() => UserOrganizationWhereInputSchema).optional(),
});

export default UserOrganizationListRelationFilterSchema;
