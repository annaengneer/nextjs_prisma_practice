import type { Prisma } from '../..';

import { z } from 'zod';
import { StringFieldUpdateOperationsInputSchema } from './StringFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { UserUpdateOneRequiredWithoutArticlesNestedInputSchema } from './UserUpdateOneRequiredWithoutArticlesNestedInputSchema';
import { ArticleTagUpdateManyWithoutArticleNestedInputSchema } from './ArticleTagUpdateManyWithoutArticleNestedInputSchema';

export const ArticleUpdateWithoutOrganizationInputSchema: z.ZodType<Prisma.ArticleUpdateWithoutOrganizationInput> = z.strictObject({
  title: z.union([ z.string().min(1).max(100),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.string().min(1),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutArticlesNestedInputSchema).optional(),
  articleTags: z.lazy(() => ArticleTagUpdateManyWithoutArticleNestedInputSchema).optional(),
});

export default ArticleUpdateWithoutOrganizationInputSchema;
