import type { Prisma } from '../..';

import { z } from 'zod';
import { UserWhereUniqueInputSchema } from './UserWhereUniqueInputSchema';
import { UserCreateWithoutUserOrganizationsInputSchema } from './UserCreateWithoutUserOrganizationsInputSchema';
import { UserUncheckedCreateWithoutUserOrganizationsInputSchema } from './UserUncheckedCreateWithoutUserOrganizationsInputSchema';

export const UserCreateOrConnectWithoutUserOrganizationsInputSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutUserOrganizationsInput> = z.strictObject({
  where: z.lazy(() => UserWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => UserCreateWithoutUserOrganizationsInputSchema), z.lazy(() => UserUncheckedCreateWithoutUserOrganizationsInputSchema) ]),
});

export default UserCreateOrConnectWithoutUserOrganizationsInputSchema;
