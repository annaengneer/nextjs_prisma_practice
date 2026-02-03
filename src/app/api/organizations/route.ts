import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

import { withAuth } from '@/lib/api/handler';
import { validateRequest } from '../validation';
import { paginationQuerySchema } from '@/schemas/requestSchema';
import OrganizationCreateInputSchema from '../../../../prisma/generated/zod/inputTypeSchemas/OrganizationCreateInputSchema';

export const GET = withAuth(async (request: NextRequest) => {
  const searchParams = request.nextUrl.searchParams;
  const query = Object.fromEntries(searchParams);
  const queryValidation = validateRequest(query, paginationQuerySchema);

  if (!queryValidation.success) {
    return queryValidation.error;
  }

  const { take, skip } = queryValidation.data;
  const articles = await prisma.organization.findMany({
    take,
    skip,
    orderBy: {
      createAt: 'desc',
    },
  });

  return NextResponse.json(articles);
});

export const POST = withAuth(async (request: NextRequest, userId: number) => {
  const body = await request.json();

  const bodyValidation = validateRequest(
    {
      ...body,
      userOrganizations: {
        create: [
          {
            role: 'ADMIN',
            user: {
              connect: { id: userId },
            },
          },
        ],
      },
    },
    OrganizationCreateInputSchema
  );

  if (!bodyValidation.success) {
    return bodyValidation.error;
  }

  const organization = await prisma.organization.create({
    data: bodyValidation.data,
  });

  return NextResponse.json(organization);
});
