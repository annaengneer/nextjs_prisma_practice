import type { Prisma } from '../..';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';

export const UserOrganizationOrderByRelationAggregateInputSchema: z.ZodType<Prisma.UserOrganizationOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export default UserOrganizationOrderByRelationAggregateInputSchema;
