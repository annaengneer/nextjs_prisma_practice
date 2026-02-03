import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { withAuth } from '@/lib/api/handler';
import { paginationQuerySchema, pathIdSchema } from '@/schemas/requestSchema';
import { validateRequest } from '../../../validation';

export const GET = withAuth<{ id: string }>(
  async (request, userId, context) => {
    const { id } = await context.params;

    const idValidation = validateRequest({ id }, pathIdSchema);
    if (!idValidation.success) {
      return idValidation.error;
    }
    const searchParams = request.nextUrl.searchParams;
    const query = Object.fromEntries(searchParams);
    const queryValidation = validateRequest(query, paginationQuerySchema);

    if (!queryValidation.success) {
      return queryValidation.error;
    }

    const { take, skip } = queryValidation.data;

    const articles = await prisma.article.findMany({
      where: {
        articleTags: {
          some: {
            tagId: Number(id),
          },
        },
      },
      include: {
        user: {
          select: { id: true, username: true },
        },
      },
      take,
      skip,
      orderBy: {
        createAt: 'desc',
      },
    });
    return NextResponse.json(articles);
  }
);
