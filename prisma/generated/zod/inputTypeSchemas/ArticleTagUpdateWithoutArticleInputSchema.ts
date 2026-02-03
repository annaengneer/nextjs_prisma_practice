import type { Prisma } from '../..';

import { z } from 'zod';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { TagUpdateOneRequiredWithoutArticleTagsNestedInputSchema } from './TagUpdateOneRequiredWithoutArticleTagsNestedInputSchema';

export const ArticleTagUpdateWithoutArticleInputSchema: z.ZodType<Prisma.ArticleTagUpdateWithoutArticleInput> = z.strictObject({
  createAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  tag: z.lazy(() => TagUpdateOneRequiredWithoutArticleTagsNestedInputSchema).optional(),
});

export default ArticleTagUpdateWithoutArticleInputSchema;
