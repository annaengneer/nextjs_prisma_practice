import type { Prisma } from '../..';

import { z } from 'zod';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { ArticleUpdateOneRequiredWithoutArticleTagsNestedInputSchema } from './ArticleUpdateOneRequiredWithoutArticleTagsNestedInputSchema';

export const ArticleTagUpdateWithoutTagInputSchema: z.ZodType<Prisma.ArticleTagUpdateWithoutTagInput> = z.strictObject({
  createAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  article: z.lazy(() => ArticleUpdateOneRequiredWithoutArticleTagsNestedInputSchema).optional(),
});

export default ArticleTagUpdateWithoutTagInputSchema;
