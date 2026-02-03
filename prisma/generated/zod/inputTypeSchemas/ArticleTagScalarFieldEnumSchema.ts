import { z } from 'zod';

export const ArticleTagScalarFieldEnumSchema = z.enum(['id','articleId','tagId','createAt','updatedAt']);

export default ArticleTagScalarFieldEnumSchema;
