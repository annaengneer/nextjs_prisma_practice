import type { Prisma } from '../..';

import { z } from 'zod';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { ArticleUpdateOneRequiredWithoutArticleTagsNestedInputSchema } from './ArticleUpdateOneRequiredWithoutArticleTagsNestedInputSchema';
import { TagUpdateOneRequiredWithoutArticleTagsNestedInputSchema } from './TagUpdateOneRequiredWithoutArticleTagsNestedInputSchema';

export const ArticleTagUpdateInputSchema: z.ZodType<Prisma.ArticleTagUpdateInput> = z.strictObject({
  createAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  article: z.lazy(() => ArticleUpdateOneRequiredWithoutArticleTagsNestedInputSchema).optional(),
  tag: z.lazy(() => TagUpdateOneRequiredWithoutArticleTagsNestedInputSchema).optional(),
});

export default ArticleTagUpdateInputSchema;
