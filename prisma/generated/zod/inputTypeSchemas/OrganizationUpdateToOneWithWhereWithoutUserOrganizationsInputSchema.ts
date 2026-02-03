import type { Prisma } from '../..';

import { z } from 'zod';
import { OrganizationWhereInputSchema } from './OrganizationWhereInputSchema';
import { OrganizationUpdateWithoutUserOrganizationsInputSchema } from './OrganizationUpdateWithoutUserOrganizationsInputSchema';
import { OrganizationUncheckedUpdateWithoutUserOrganizationsInputSchema } from './OrganizationUncheckedUpdateWithoutUserOrganizationsInputSchema';

export const OrganizationUpdateToOneWithWhereWithoutUserOrganizationsInputSchema: z.ZodType<Prisma.OrganizationUpdateToOneWithWhereWithoutUserOrganizationsInput> = z.strictObject({
  where: z.lazy(() => OrganizationWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => OrganizationUpdateWithoutUserOrganizationsInputSchema), z.lazy(() => OrganizationUncheckedUpdateWithoutUserOrganizationsInputSchema) ]),
});

export default OrganizationUpdateToOneWithWhereWithoutUserOrganizationsInputSchema;
