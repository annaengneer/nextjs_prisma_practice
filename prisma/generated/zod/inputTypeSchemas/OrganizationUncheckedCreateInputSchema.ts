import type { Prisma } from '../..';

import { z } from 'zod';
import { UserOrganizationUncheckedCreateNestedManyWithoutOrganizationInputSchema } from './UserOrganizationUncheckedCreateNestedManyWithoutOrganizationInputSchema';
import { ArticleUncheckedCreateNestedManyWithoutOrganizationInputSchema } from './ArticleUncheckedCreateNestedManyWithoutOrganizationInputSchema';

export const OrganizationUncheckedCreateInputSchema: z.ZodType<Prisma.OrganizationUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  name: z.string().min(1).max(30),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  userOrganizations: z.lazy(() => UserOrganizationUncheckedCreateNestedManyWithoutOrganizationInputSchema).optional(),
  articles: z.lazy(() => ArticleUncheckedCreateNestedManyWithoutOrganizationInputSchema).optional(),
});

export default OrganizationUncheckedCreateInputSchema;
