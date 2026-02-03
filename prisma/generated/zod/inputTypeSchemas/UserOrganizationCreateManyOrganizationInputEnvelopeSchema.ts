import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationCreateManyOrganizationInputSchema } from './UserOrganizationCreateManyOrganizationInputSchema';

export const UserOrganizationCreateManyOrganizationInputEnvelopeSchema: z.ZodType<Prisma.UserOrganizationCreateManyOrganizationInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => UserOrganizationCreateManyOrganizationInputSchema), z.lazy(() => UserOrganizationCreateManyOrganizationInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export default UserOrganizationCreateManyOrganizationInputEnvelopeSchema;
