import type { Prisma } from '../..';

import { z } from 'zod';
import { OrganizationUpdateWithoutArticlesInputSchema } from './OrganizationUpdateWithoutArticlesInputSchema';
import { OrganizationUncheckedUpdateWithoutArticlesInputSchema } from './OrganizationUncheckedUpdateWithoutArticlesInputSchema';
import { OrganizationCreateWithoutArticlesInputSchema } from './OrganizationCreateWithoutArticlesInputSchema';
import { OrganizationUncheckedCreateWithoutArticlesInputSchema } from './OrganizationUncheckedCreateWithoutArticlesInputSchema';
import { OrganizationWhereInputSchema } from './OrganizationWhereInputSchema';

export const OrganizationUpsertWithoutArticlesInputSchema: z.ZodType<Prisma.OrganizationUpsertWithoutArticlesInput> = z.strictObject({
  update: z.union([ z.lazy(() => OrganizationUpdateWithoutArticlesInputSchema), z.lazy(() => OrganizationUncheckedUpdateWithoutArticlesInputSchema) ]),
  create: z.union([ z.lazy(() => OrganizationCreateWithoutArticlesInputSchema), z.lazy(() => OrganizationUncheckedCreateWithoutArticlesInputSchema) ]),
  where: z.lazy(() => OrganizationWhereInputSchema).optional(),
});

export default OrganizationUpsertWithoutArticlesInputSchema;
