import type { Prisma } from '../..';

import { z } from 'zod';
import { OrganizationWhereUniqueInputSchema } from './OrganizationWhereUniqueInputSchema';
import { OrganizationCreateWithoutArticlesInputSchema } from './OrganizationCreateWithoutArticlesInputSchema';
import { OrganizationUncheckedCreateWithoutArticlesInputSchema } from './OrganizationUncheckedCreateWithoutArticlesInputSchema';

export const OrganizationCreateOrConnectWithoutArticlesInputSchema: z.ZodType<Prisma.OrganizationCreateOrConnectWithoutArticlesInput> = z.strictObject({
  where: z.lazy(() => OrganizationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => OrganizationCreateWithoutArticlesInputSchema), z.lazy(() => OrganizationUncheckedCreateWithoutArticlesInputSchema) ]),
});

export default OrganizationCreateOrConnectWithoutArticlesInputSchema;
