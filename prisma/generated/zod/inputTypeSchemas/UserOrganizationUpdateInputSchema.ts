import type { Prisma } from '../..';

import { z } from 'zod';
import { RoleSchema } from './RoleSchema';
import { EnumRoleFieldUpdateOperationsInputSchema } from './EnumRoleFieldUpdateOperationsInputSchema';
import { DateTimeFieldUpdateOperationsInputSchema } from './DateTimeFieldUpdateOperationsInputSchema';
import { UserUpdateOneRequiredWithoutUserOrganizationsNestedInputSchema } from './UserUpdateOneRequiredWithoutUserOrganizationsNestedInputSchema';
import { OrganizationUpdateOneRequiredWithoutUserOrganizationsNestedInputSchema } from './OrganizationUpdateOneRequiredWithoutUserOrganizationsNestedInputSchema';

export const UserOrganizationUpdateInputSchema: z.ZodType<Prisma.UserOrganizationUpdateInput> = z.strictObject({
  role: z.union([ z.lazy(() => RoleSchema), z.lazy(() => EnumRoleFieldUpdateOperationsInputSchema) ]).optional(),
  createAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  user: z.lazy(() => UserUpdateOneRequiredWithoutUserOrganizationsNestedInputSchema).optional(),
  organization: z.lazy(() => OrganizationUpdateOneRequiredWithoutUserOrganizationsNestedInputSchema).optional(),
});

export default UserOrganizationUpdateInputSchema;
