import type { Prisma } from '../..';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutUserOrganizationsInputSchema } from './UserUpdateWithoutUserOrganizationsInputSchema';
import { UserUncheckedUpdateWithoutUserOrganizationsInputSchema } from './UserUncheckedUpdateWithoutUserOrganizationsInputSchema';

export const UserUpdateToOneWithWhereWithoutUserOrganizationsInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutUserOrganizationsInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutUserOrganizationsInputSchema), z.lazy(() => UserUncheckedUpdateWithoutUserOrganizationsInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutUserOrganizationsInputSchema;
