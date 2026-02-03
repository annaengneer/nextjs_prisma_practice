import { z } from 'zod';

export const ArticleScalarFieldEnumSchema = z.enum(['id','title','content','userId','organizationId','createAt','updatedAt']);

export default ArticleScalarFieldEnumSchema;
