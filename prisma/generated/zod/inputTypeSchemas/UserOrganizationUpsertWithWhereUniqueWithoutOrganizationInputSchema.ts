import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationWhereUniqueInputSchema } from './UserOrganizationWhereUniqueInputSchema';
import { UserOrganizationUpdateWithoutOrganizationInputSchema } from './UserOrganizationUpdateWithoutOrganizationInputSchema';
import { UserOrganizationUncheckedUpdateWithoutOrganizationInputSchema } from './UserOrganizationUncheckedUpdateWithoutOrganizationInputSchema';
import { UserOrganizationCreateWithoutOrganizationInputSchema } from './UserOrganizationCreateWithoutOrganizationInputSchema';
import { UserOrganizationUncheckedCreateWithoutOrganizationInputSchema } from './UserOrganizationUncheckedCreateWithoutOrganizationInputSchema';

export const UserOrganizationUpsertWithWhereUniqueWithoutOrganizationInputSchema: z.ZodType<Prisma.UserOrganizationUpsertWithWhereUniqueWithoutOrganizationInput> = z.strictObject({
  where: z.lazy(() => UserOrganizationWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => UserOrganizationUpdateWithoutOrganizationInputSchema), z.lazy(() => UserOrganizationUncheckedUpdateWithoutOrganizationInputSchema) ]),
  create: z.union([ z.lazy(() => UserOrganizationCreateWithoutOrganizationInputSchema), z.lazy(() => UserOrganizationUncheckedCreateWithoutOrganizationInputSchema) ]),
});

export default UserOrganizationUpsertWithWhereUniqueWithoutOrganizationInputSchema;
