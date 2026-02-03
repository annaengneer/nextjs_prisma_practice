import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationWhereUniqueInputSchema } from './UserOrganizationWhereUniqueInputSchema';
import { UserOrganizationCreateWithoutOrganizationInputSchema } from './UserOrganizationCreateWithoutOrganizationInputSchema';
import { UserOrganizationUncheckedCreateWithoutOrganizationInputSchema } from './UserOrganizationUncheckedCreateWithoutOrganizationInputSchema';

export const UserOrganizationCreateOrConnectWithoutOrganizationInputSchema: z.ZodType<Prisma.UserOrganizationCreateOrConnectWithoutOrganizationInput> = z.strictObject({
  where: z.lazy(() => UserOrganizationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserOrganizationCreateWithoutOrganizationInputSchema), z.lazy(() => UserOrganizationUncheckedCreateWithoutOrganizationInputSchema) ]),
});

export default UserOrganizationCreateOrConnectWithoutOrganizationInputSchema;
