import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

import { withAuth } from '@/lib/api/handler';
import { validateRequest } from '../validation';
import { paginationQuerySchema } from '@/schemas/requestSchema';
import TagCreateWithoutArticleTagsInputSchema from '../../../../prisma/generated/zod/inputTypeSchemas/TagCreateWithoutArticleTagsInputSchema';

export const GET = withAuth(async (request: NextRequest) => {
  const searchParams = request.nextUrl.searchParams;
  const query = Object.fromEntries(searchParams);
  const queryValidation = validateRequest(query, paginationQuerySchema);

  if (!queryValidation.success) {
    return queryValidation.error;
  }

  const { take, skip } = queryValidation.data;
  const tags = await prisma.tag.findMany({
    take,
    skip,
    orderBy: {
      createAt: 'desc',
    },
  });

  return NextResponse.json(tags);
});

export const POST = withAuth(async (request: NextRequest) => {
  const body = await request.json();
  const bodyValidation = validateRequest(
    body,
    TagCreateWithoutArticleTagsInputSchema
  );

  if (!bodyValidation.success) {
    return bodyValidation.error;
  }
  const { name } = bodyValidation.data;
  const article = await prisma.tag.create({
    data: {
      name,
    },
  });

  return NextResponse.json(article);
});
