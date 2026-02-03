import type { Prisma } from '../..';

import { z } from 'zod';
import { TagCreateWithoutArticleTagsInputSchema } from './TagCreateWithoutArticleTagsInputSchema';
import { TagUncheckedCreateWithoutArticleTagsInputSchema } from './TagUncheckedCreateWithoutArticleTagsInputSchema';
import { TagCreateOrConnectWithoutArticleTagsInputSchema } from './TagCreateOrConnectWithoutArticleTagsInputSchema';
import { TagWhereUniqueInputSchema } from './TagWhereUniqueInputSchema';

export const TagCreateNestedOneWithoutArticleTagsInputSchema: z.ZodType<Prisma.TagCreateNestedOneWithoutArticleTagsInput> = z.strictObject({
  create: z.union([ z.lazy(() => TagCreateWithoutArticleTagsInputSchema), z.lazy(() => TagUncheckedCreateWithoutArticleTagsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => TagCreateOrConnectWithoutArticleTagsInputSchema).optional(),
  connect: z.lazy(() => TagWhereUniqueInputSchema).optional(),
});

export default TagCreateNestedOneWithoutArticleTagsInputSchema;
