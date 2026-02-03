import type { Prisma } from '../..';

import { z } from 'zod';
import { TagWhereInputSchema } from './TagWhereInputSchema';
import { TagUpdateWithoutArticleTagsInputSchema } from './TagUpdateWithoutArticleTagsInputSchema';
import { TagUncheckedUpdateWithoutArticleTagsInputSchema } from './TagUncheckedUpdateWithoutArticleTagsInputSchema';

export const TagUpdateToOneWithWhereWithoutArticleTagsInputSchema: z.ZodType<Prisma.TagUpdateToOneWithWhereWithoutArticleTagsInput> = z.strictObject({
  where: z.lazy(() => TagWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => TagUpdateWithoutArticleTagsInputSchema), z.lazy(() => TagUncheckedUpdateWithoutArticleTagsInputSchema) ]),
});

export default TagUpdateToOneWithWhereWithoutArticleTagsInputSchema;
