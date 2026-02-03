import { z } from 'zod';

export const UserOrganizationScalarFieldEnumSchema = z.enum(['id','role','userId','organizationId','createAt','updatedAt']);

export default UserOrganizationScalarFieldEnumSchema;
