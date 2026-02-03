import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleUncheckedCreateNestedManyWithoutOrganizationInputSchema } from './ArticleUncheckedCreateNestedManyWithoutOrganizationInputSchema';

export const OrganizationUncheckedCreateWithoutUserOrganizationsInputSchema: z.ZodType<Prisma.OrganizationUncheckedCreateWithoutUserOrganizationsInput> = z.strictObject({
  id: z.number().int().optional(),
  name: z.string().min(1).max(30),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  articles: z.lazy(() => ArticleUncheckedCreateNestedManyWithoutOrganizationInputSchema).optional(),
});

export default OrganizationUncheckedCreateWithoutUserOrganizationsInputSchema;
