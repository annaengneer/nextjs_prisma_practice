import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationScalarWhereInputSchema } from './UserOrganizationScalarWhereInputSchema';
import { UserOrganizationUpdateManyMutationInputSchema } from './UserOrganizationUpdateManyMutationInputSchema';
import { UserOrganizationUncheckedUpdateManyWithoutUserInputSchema } from './UserOrganizationUncheckedUpdateManyWithoutUserInputSchema';

export const UserOrganizationUpdateManyWithWhereWithoutUserInputSchema: z.ZodType<Prisma.UserOrganizationUpdateManyWithWhereWithoutUserInput> = z.strictObject({
  where: z.lazy(() => UserOrganizationScalarWhereInputSchema),
  data: z.union([ z.lazy(() => UserOrganizationUpdateManyMutationInputSchema), z.lazy(() => UserOrganizationUncheckedUpdateManyWithoutUserInputSchema) ]),
});

export default UserOrganizationUpdateManyWithWhereWithoutUserInputSchema;
