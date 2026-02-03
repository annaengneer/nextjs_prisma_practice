import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationCreateManyUserInputSchema } from './UserOrganizationCreateManyUserInputSchema';

export const UserOrganizationCreateManyUserInputEnvelopeSchema: z.ZodType<Prisma.UserOrganizationCreateManyUserInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => UserOrganizationCreateManyUserInputSchema), z.lazy(() => UserOrganizationCreateManyUserInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default UserOrganizationCreateManyUserInputEnvelopeSchema;
