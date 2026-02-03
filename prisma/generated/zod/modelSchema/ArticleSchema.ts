import { z } from 'zod';
import { UserWithRelationsSchema, UserPartialWithRelationsSchema, UserOptionalDefaultsWithRelationsSchema } from './UserSchema'
import type { UserWithRelations, UserPartialWithRelations, UserOptionalDefaultsWithRelations } from './UserSchema'
import { ArticleTagWithRelationsSchema, ArticleTagPartialWithRelationsSchema, ArticleTagOptionalDefaultsWithRelationsSchema } from './ArticleTagSchema'
import type { ArticleTagWithRelations, ArticleTagPartialWithRelations, ArticleTagOptionalDefaultsWithRelations } from './ArticleTagSchema'
import { OrganizationWithRelationsSchema, OrganizationPartialWithRelationsSchema, OrganizationOptionalDefaultsWithRelationsSchema } from './OrganizationSchema'
import type { OrganizationWithRelations, OrganizationPartialWithRelations, OrganizationOptionalDefaultsWithRelations } from './OrganizationSchema'

/////////////////////////////////////////
// ARTICLE SCHEMA
/////////////////////////////////////////

export const ArticleSchema = z.object({
  id: z.number().int(),
  title: z.string().min(1).max(100),
  content: z.string().min(1),
  userId: z.number().int(),
  organizationId: z.number().int().nullable(),
  createAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})

export type Article = z.infer<typeof ArticleSchema>

/////////////////////////////////////////
// ARTICLE PARTIAL SCHEMA
/////////////////////////////////////////

export const ArticlePartialSchema = ArticleSchema.partial()

export type ArticlePartial = z.infer<typeof ArticlePartialSchema>

/////////////////////////////////////////
// ARTICLE OPTIONAL DEFAULTS SCHEMA
/////////////////////////////////////////

export const ArticleOptionalDefaultsSchema = ArticleSchema.merge(z.object({
  id: z.number().int().optional(),
  createAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
}))

export type ArticleOptionalDefaults = z.infer<typeof ArticleOptionalDefaultsSchema>

/////////////////////////////////////////
// ARTICLE RELATION SCHEMA
/////////////////////////////////////////

export type ArticleRelations = {
  user: UserWithRelations;
  articleTags: ArticleTagWithRelations[];
  organization?: OrganizationWithRelations | null;
};

export type ArticleWithRelations = z.infer<typeof ArticleSchema> & ArticleRelations

export const ArticleWithRelationsSchema: z.ZodType<ArticleWithRelations> = ArticleSchema.merge(z.object({
  user: z.lazy(() => UserWithRelationsSchema),
  articleTags: z.lazy(() => ArticleTagWithRelationsSchema).array(),
  organization: z.lazy(() => OrganizationWithRelationsSchema).nullable(),
}))

/////////////////////////////////////////
// ARTICLE OPTIONAL DEFAULTS RELATION SCHEMA
/////////////////////////////////////////

export type ArticleOptionalDefaultsRelations = {
  user: UserOptionalDefaultsWithRelations;
  articleTags: ArticleTagOptionalDefaultsWithRelations[];
  organization?: OrganizationOptionalDefaultsWithRelations | null;
};

export type ArticleOptionalDefaultsWithRelations = z.infer<typeof ArticleOptionalDefaultsSchema> & ArticleOptionalDefaultsRelations

export const ArticleOptionalDefaultsWithRelationsSchema: z.ZodType<ArticleOptionalDefaultsWithRelations> = ArticleOptionalDefaultsSchema.merge(z.object({
  user: z.lazy(() => UserOptionalDefaultsWithRelationsSchema),
  articleTags: z.lazy(() => ArticleTagOptionalDefaultsWithRelationsSchema).array(),
  organization: z.lazy(() => OrganizationOptionalDefaultsWithRelationsSchema).nullable(),
}))

/////////////////////////////////////////
// ARTICLE PARTIAL RELATION SCHEMA
/////////////////////////////////////////

export type ArticlePartialRelations = {
  user?: UserPartialWithRelations;
  articleTags?: ArticleTagPartialWithRelations[];
  organization?: OrganizationPartialWithRelations | null;
};

export type ArticlePartialWithRelations = z.infer<typeof ArticlePartialSchema> & ArticlePartialRelations

export const ArticlePartialWithRelationsSchema: z.ZodType<ArticlePartialWithRelations> = ArticlePartialSchema.merge(z.object({
  user: z.lazy(() => UserPartialWithRelationsSchema),
  articleTags: z.lazy(() => ArticleTagPartialWithRelationsSchema).array(),
  organization: z.lazy(() => OrganizationPartialWithRelationsSchema).nullable(),
})).partial()

export type ArticleOptionalDefaultsWithPartialRelations = z.infer<typeof ArticleOptionalDefaultsSchema> & ArticlePartialRelations

export const ArticleOptionalDefaultsWithPartialRelationsSchema: z.ZodType<ArticleOptionalDefaultsWithPartialRelations> = ArticleOptionalDefaultsSchema.merge(z.object({
  user: z.lazy(() => UserPartialWithRelationsSchema),
  articleTags: z.lazy(() => ArticleTagPartialWithRelationsSchema).array(),
  organization: z.lazy(() => OrganizationPartialWithRelationsSchema).nullable(),
}).partial())

export type ArticleWithPartialRelations = z.infer<typeof ArticleSchema> & ArticlePartialRelations

export const ArticleWithPartialRelationsSchema: z.ZodType<ArticleWithPartialRelations> = ArticleSchema.merge(z.object({
  user: z.lazy(() => UserPartialWithRelationsSchema),
  articleTags: z.lazy(() => ArticleTagPartialWithRelationsSchema).array(),
  organization: z.lazy(() => OrganizationPartialWithRelationsSchema).nullable(),
}).partial())

export default ArticleSchema;
