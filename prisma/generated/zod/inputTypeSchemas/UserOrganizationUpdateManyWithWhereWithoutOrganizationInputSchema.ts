import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationScalarWhereInputSchema } from './UserOrganizationScalarWhereInputSchema';
import { UserOrganizationUpdateManyMutationInputSchema } from './UserOrganizationUpdateManyMutationInputSchema';
import { UserOrganizationUncheckedUpdateManyWithoutOrganizationInputSchema } from './UserOrganizationUncheckedUpdateManyWithoutOrganizationInputSchema';

export const UserOrganizationUpdateManyWithWhereWithoutOrganizationInputSchema: z.ZodType<Prisma.UserOrganizationUpdateManyWithWhereWithoutOrganizationInput> = z.strictObject({
  where: z.lazy(() => UserOrganizationScalarWhereInputSchema),
  data: z.union([ z.lazy(() => UserOrganizationUpdateManyMutationInputSchema), z.lazy(() => UserOrganizationUncheckedUpdateManyWithoutOrganizationInputSchema) ]),
});

export default UserOrganizationUpdateManyWithWhereWithoutOrganizationInputSchema;
