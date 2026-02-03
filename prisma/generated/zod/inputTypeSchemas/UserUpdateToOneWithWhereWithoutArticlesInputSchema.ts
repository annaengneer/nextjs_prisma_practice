import type { Prisma } from '../..';

import { z } from 'zod';
import { UserWhereInputSchema } from './UserWhereInputSchema';
import { UserUpdateWithoutArticlesInputSchema } from './UserUpdateWithoutArticlesInputSchema';
import { UserUncheckedUpdateWithoutArticlesInputSchema } from './UserUncheckedUpdateWithoutArticlesInputSchema';

export const UserUpdateToOneWithWhereWithoutArticlesInputSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutArticlesInput> = z.strictObject({
  where: z.lazy(() => UserWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => UserUpdateWithoutArticlesInputSchema), z.lazy(() => UserUncheckedUpdateWithoutArticlesInputSchema) ]),
});

export default UserUpdateToOneWithWhereWithoutArticlesInputSchema;
