import { z } from 'zod';

export const TagScalarFieldEnumSchema = z.enum(['id','name','createAt','updatedAt']);

export default TagScalarFieldEnumSchema;
