import { z } from 'zod';

export const UserScalarFieldEnumSchema = z.enum(['id','username','email','password','createAt','updatedAt']);

export default UserScalarFieldEnumSchema;
