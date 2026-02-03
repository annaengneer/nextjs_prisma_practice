import type { Prisma } from '../..';

import { z } from 'zod';
import { OrganizationWhereInputSchema } from './OrganizationWhereInputSchema';
import { OrganizationUpdateWithoutArticlesInputSchema } from './OrganizationUpdateWithoutArticlesInputSchema';
import { OrganizationUncheckedUpdateWithoutArticlesInputSchema } from './OrganizationUncheckedUpdateWithoutArticlesInputSchema';

export const OrganizationUpdateToOneWithWhereWithoutArticlesInputSchema: z.ZodType<Prisma.OrganizationUpdateToOneWithWhereWithoutArticlesInput> = z.strictObject({
  where: z.lazy(() => OrganizationWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => OrganizationUpdateWithoutArticlesInputSchema), z.lazy(() => OrganizationUncheckedUpdateWithoutArticlesInputSchema) ]),
});

export default OrganizationUpdateToOneWithWhereWithoutArticlesInputSchema;
