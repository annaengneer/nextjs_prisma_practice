import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

import { withAuth } from '@/lib/api/handler';
import { validateRequest } from '../validation';
import { paginationQuerySchema } from '@/schemas/requestSchema';
import { ArticleCreateRequestSchema } from '@/schemas/articleRequestSchema';

export const GET = withAuth(async (request: NextRequest) => {
  const searchParams = request.nextUrl.searchParams;
  const query = Object.fromEntries(searchParams);
  const queryValidation = validateRequest(query, paginationQuerySchema);

  if (!queryValidation.success) {
    return queryValidation.error;
  }

  const { take, skip } = queryValidation.data;
  const articles = await prisma.article.findMany({
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
      articleTags: {
        include: {
          tag: true,
        },
      },
    },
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

  const validation = validateRequest(body, ArticleCreateRequestSchema);
  if (!validation.success) {
    return validation.error;
  }

  const { tagIds, organizationId, title, content } = validation.data;

  const article = await prisma.article.create({
    data: {
      title,
      content,
      user: {
        connect: { id: userId },
      },
      ...(organizationId != null && {
        organization: {
          connect: { id: organizationId },
        },
      }),
      articleTags: {
        create: tagIds.map((tagId) => ({
          tag: { connect: { id: tagId } },
        })),
      },
    },
  });

  return NextResponse.json(article);
});
