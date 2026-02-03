import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationWhereUniqueInputSchema } from './UserOrganizationWhereUniqueInputSchema';
import { UserOrganizationUpdateWithoutOrganizationInputSchema } from './UserOrganizationUpdateWithoutOrganizationInputSchema';
import { UserOrganizationUncheckedUpdateWithoutOrganizationInputSchema } from './UserOrganizationUncheckedUpdateWithoutOrganizationInputSchema';

export const UserOrganizationUpdateWithWhereUniqueWithoutOrganizationInputSchema: z.ZodType<Prisma.UserOrganizationUpdateWithWhereUniqueWithoutOrganizationInput> = z.strictObject({
  where: z.lazy(() => UserOrganizationWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => UserOrganizationUpdateWithoutOrganizationInputSchema), z.lazy(() => UserOrganizationUncheckedUpdateWithoutOrganizationInputSchema) ]),
});

export default UserOrganizationUpdateWithWhereUniqueWithoutOrganizationInputSchema;
