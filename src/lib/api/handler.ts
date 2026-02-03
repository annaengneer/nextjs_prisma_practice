import { Prisma } from '@/generated/prisma/client';
import { USER_FIELD_NAMES } from '../constants/user';
import { ARTICLE_FIELD_NAMES } from '../constants/article';
import { getAuthToken, verifyJWT } from './auth';
import { NextRequest, NextResponse } from 'next/server';
import prisma from '../prisma';
import { validateRequest } from '@/app/api/validation';
import { pathIdSchema } from '@/schemas/requestSchema';

export type PathParams = { params: Promise<{ [key: string]: string }> };
type ApiHandler = (
  request: NextRequest,
  PathParams?: PathParams
) => Promise<Response>;

export const withErrorHandler = (handler: ApiHandler) => {
  return async (req: NextRequest, PathParams?: PathParams) => {
    try {
      return await handler(req, PathParams);
    } catch (err) {
      console.error(err);

      if (err instanceof Prisma.PrismaClientKnownRequestError) {
        return Response.json(
          { error: getPrismaErrorMessage(err) },
          { status: 500 }
        );
      }

      return Response.json(
        { error: '予期せぬエラーが発生しました。' },
        { status: 500 }
      );
    }
  };
};

export const getPrismaErrorMessage = (
  err: Prisma.PrismaClientKnownRequestError
) => {
  switch (err.code) {
    case 'P2002': {
      const targets = Array.isArray(err.meta?.target)
        ? err.meta?.target
        : [err.meta?.target].filter(Boolean);

      const fieldNames =
        targets
          .map(
            (name) =>
              USER_FIELD_NAMES[name as keyof typeof USER_FIELD_NAMES] ??
              ARTICLE_FIELD_NAMES[name as keyof typeof ARTICLE_FIELD_NAMES] ??
              name
          )
          .join(', ') || '特定のフィールド';

      return `${fieldNames}はすでに登録されている情報です`;
    }

    default: {
      return '予期せぬエラーが発生しました';
    }
  }
};

type HandlerWithoutContext = (
  request: NextRequest,
  userId: number
) => Promise<Response>;

type HandlerWithContext<P extends Record<string, string>> = (
  request: NextRequest,
  userId: number,
  context: RouteContext<P>
) => Promise<Response>;

export function withAuth<
  P extends Record<string, string> = Record<string, never>
>(handler: HandlerWithoutContext | HandlerWithContext<P>) {
  return async (
    request: NextRequest,
    context?: RouteContext<P>
  ): Promise<Response> => {
    const token = await getAuthToken();

    if (!token) {
      return NextResponse.json({ error: '認証が必要です' }, { status: 401 });
    }

    const { userId } = await verifyJWT(token);

    if (context) {
      return (handler as HandlerWithContext<P>)(request, userId, context);
    }

    return (handler as HandlerWithoutContext)(request, userId);
  };
}

type RouteContext<P extends Record<string, string>> = {
  params: P;
};

type OrganizationHandler = (
  request: NextRequest,
  userId: number,
  organizationId: number
) => Promise<Response>;

export const withOrganizationAuth = (handler: OrganizationHandler) =>
  withAuth<{ id: string }>(async (req, userId, context) => {
    const { id } = context.params;

    const idValidation = validateRequest({ id }, pathIdSchema);
    if (!idValidation.success) {
      return idValidation.error;
    }

    const organizationId = Number(id);

    const userOrganization = await prisma.userOrganization.findFirst({
      where: {
        userId,
        organizationId,
        role: 'ADMIN',
      },
    });

    if (!userOrganization) {
      return NextResponse.json(
        { error: '組織が存在しない。もしくは権限がありません。' },
        { status: 403 }
      );
    }

    return handler(req, userId, organizationId);
  });
