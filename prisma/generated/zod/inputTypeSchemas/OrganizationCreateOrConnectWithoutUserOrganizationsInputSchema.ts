import type { Prisma } from '../..';

import { z } from 'zod';
import { OrganizationWhereUniqueInputSchema } from './OrganizationWhereUniqueInputSchema';
import { OrganizationCreateWithoutUserOrganizationsInputSchema } from './OrganizationCreateWithoutUserOrganizationsInputSchema';
import { OrganizationUncheckedCreateWithoutUserOrganizationsInputSchema } from './OrganizationUncheckedCreateWithoutUserOrganizationsInputSchema';

export const OrganizationCreateOrConnectWithoutUserOrganizationsInputSchema: z.ZodType<Prisma.OrganizationCreateOrConnectWithoutUserOrganizationsInput> = z.strictObject({
  where: z.lazy(() => OrganizationWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => OrganizationCreateWithoutUserOrganizationsInputSchema), z.lazy(() => OrganizationUncheckedCreateWithoutUserOrganizationsInputSchema) ]),
});

export default OrganizationCreateOrConnectWithoutUserOrganizationsInputSchema;
