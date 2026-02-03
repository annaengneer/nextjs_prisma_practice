import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationWhereUniqueInputSchema } from './UserOrganizationWhereUniqueInputSchema';
import { UserOrganizationCreateWithoutUserInputSchema } from './UserOrganizationCreateWithoutUserInputSchema';
import { UserOrganizationUncheckedCreateWithoutUserInputSchema } from './UserOrganizationUncheckedCreateWithoutUserInputSchema';

export const UserOrganizationCreateOrConnectWithoutUserInputSchema: z.ZodType<Prisma.UserOrganizationCreateOrConnectWithoutUserInput> = z.strictObject({
  where: z.lazy(() => UserOrganizationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserOrganizationCreateWithoutUserInputSchema), z.lazy(() => UserOrganizationUncheckedCreateWithoutUserInputSchema) ]),
});

export default UserOrganizationCreateOrConnectWithoutUserInputSchema;
