import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { withAuth } from '@/lib/api/handler';
import { pathIdSchema } from '@/schemas/requestSchema';
import { validateRequest } from '../../validation';
import ArticleUpdateWithoutUserInputSchema from '../../../../../prisma/generated/zod/inputTypeSchemas/ArticleUpdateWithoutUserInputSchema';

export const GET = withAuth<{ id: string }>(
  async (_request, userId, context) => {
    const { id } = context.params;

    const idValidation = validateRequest({ id }, pathIdSchema);
    if (!idValidation.success) {
      return idValidation.error;
    }

    const article = await prisma.article.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        user: {
          select: { id: true, username: true },
        },
        articleTags: {
          include: {
            tag: true,
          },
        },
      },
    });

    if (!article) {
      return NextResponse.json(
        { error: '記事が見つかりません' },
        { status: 404 }
      );
    }

    if (article.userId !== userId) {
      return NextResponse.json({ error: '権限がありません' }, { status: 403 });
    }

    return NextResponse.json(article);
  }
);

export const PUT = withAuth<{ id: string }>(
  async (request, userId, context) => {
    const { id } = context.params;
    const { tagIds, ...body } = await request.json();

    const idValidation = validateRequest({ id }, pathIdSchema);
    if (!idValidation.success) {
      return idValidation.error;
    }

    const bodyValidation = validateRequest(
      body,
      ArticleUpdateWithoutUserInputSchema
    );
    if (!bodyValidation.success) {
      return bodyValidation.error;
    }

    const article = await prisma.article.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!article) {
      return NextResponse.json(
        { error: '記事が見つかりません' },
        { status: 404 }
      );
    }

    if (article.userId !== userId) {
      return NextResponse.json({ error: '権限がありません' }, { status: 403 });
    }

    const updatedArticle = await prisma.$transaction(async (tx) => {
      await tx.articleTag.deleteMany({
        where: {
          articleId: Number(id),
        },
      });

      return tx.article.update({
        where: {
          id: Number(id),
        },
        data: {
          ...bodyValidation.data,
          articleTags: {
            create: tagIds.map((tagId: number) => ({
              tag: {
                connect: { id: tagId },
              },
            })),
          },
        },
      });
    });

    return NextResponse.json(updatedArticle);
  }
);

export const DELETE = withAuth<{ id: string }>(
  async (_request, userId, context) => {
    const { id } = context.params;

    const idValidation = validateRequest({ id }, pathIdSchema);
    if (!idValidation.success) {
      return idValidation.error;
    }

    const article = await prisma.article.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!article) {
      return NextResponse.json(
        { error: '記事が見つかりません' },
        { status: 404 }
      );
    }

    if (article.userId !== userId) {
      return NextResponse.json({ error: '権限がありません' }, { status: 403 });
    }

    await prisma.article.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({ message: '記事を削除しました' });
  }
);
