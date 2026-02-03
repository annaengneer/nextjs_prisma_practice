import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationWhereUniqueInputSchema } from './UserOrganizationWhereUniqueInputSchema';
import { UserOrganizationUpdateWithoutUserInputSchema } from './UserOrganizationUpdateWithoutUserInputSchema';
import { UserOrganizationUncheckedUpdateWithoutUserInputSchema } from './UserOrganizationUncheckedUpdateWithoutUserInputSchema';

export const UserOrganizationUpdateWithWhereUniqueWithoutUserInputSchema: z.ZodType<Prisma.UserOrganizationUpdateWithWhereUniqueWithoutUserInput> = z.strictObject({
  where: z.lazy(() => UserOrganizationWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => UserOrganizationUpdateWithoutUserInputSchema), z.lazy(() => UserOrganizationUncheckedUpdateWithoutUserInputSchema) ]),
});

export default UserOrganizationUpdateWithWhereUniqueWithoutUserInputSchema;
