import type { Prisma } from '../..';

import { z } from 'zod';
import { TagWhereUniqueInputSchema } from './TagWhereUniqueInputSchema';
import { TagCreateWithoutArticleTagsInputSchema } from './TagCreateWithoutArticleTagsInputSchema';
import { TagUncheckedCreateWithoutArticleTagsInputSchema } from './TagUncheckedCreateWithoutArticleTagsInputSchema';

export const TagCreateOrConnectWithoutArticleTagsInputSchema: z.ZodType<Prisma.TagCreateOrConnectWithoutArticleTagsInput> = z.strictObject({
  where: z.lazy(() => TagWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => TagCreateWithoutArticleTagsInputSchema), z.lazy(() => TagUncheckedCreateWithoutArticleTagsInputSchema) ]),
});

export default TagCreateOrConnectWithoutArticleTagsInputSchema;
