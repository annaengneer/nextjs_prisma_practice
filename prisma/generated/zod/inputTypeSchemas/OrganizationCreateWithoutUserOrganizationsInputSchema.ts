import type { Prisma } from '../..';

import { z } from 'zod';
import { ArticleCreateNestedManyWithoutOrganizationInputSchema } from './ArticleCreateNestedManyWithoutOrganizationInputSchema';

export const OrganizationCreateWithoutUserOrganizationsInputSchema: z.ZodType<Prisma.OrganizationCreateWithoutUserOrganizationsInput> = z.strictObject({
  name: z.string().min(1).max(30),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  articles: z.lazy(() => ArticleCreateNestedManyWithoutOrganizationInputSchema).optional(),
});

export default OrganizationCreateWithoutUserOrganizationsInputSchema;
