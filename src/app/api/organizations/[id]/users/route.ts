import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

import { withAuth } from '@/lib/api/handler';
import { pathIdSchema } from '@/schemas/requestSchema';
import { validateRequest } from '@/app/api/validation';
import UserOrganizationCreateInputSchema from '../../../../../../prisma/generated/zod/inputTypeSchemas/UserOrganizationCreateInputSchema';

export const POST = withAuth<{ id: string }>(
  async (request: NextRequest, userId: number, context) => {
    const { id } = context.params;

    const idValidation = validateRequest({ id }, pathIdSchema);
    if (!idValidation.success) {
      return idValidation.error;
    }

    const organizationId = Number(id);

    const body = await request.json();

    const inviteUserId = Number(body.userId);
    const role = body.role;

    const admin = await prisma.userOrganization.findFirst({
      where: {
        userId,
        organizationId,
        role: 'ADMIN',
      },
    });

    if (!admin) {
      return NextResponse.json(
        { error: '組織が存在しない。もしくは権限がありません。' },
        { status: 403 }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        id: inviteUserId,
      },
    });

    if (user == null) {
      return NextResponse.json(
        { error: '招待するユーザが見つかりません' },
        { status: 404 }
      );
    }
    const existingUserOrganization = await prisma.userOrganization.findFirst({
      where: {
        userId: inviteUserId,
        organizationId: Number(id),
      },
    });

    if (existingUserOrganization != null) {
      return NextResponse.json(
        { error: 'このユーザは既に組織に所属しています' },
        { status: 404 }
      );
    }
    const bodyValidation = validateRequest(
      {
        role,
        user: {
          connect: { id: inviteUserId },
        },
        organization: {
          connect: { id: organizationId },
        },
      },
      UserOrganizationCreateInputSchema
    );

    if (!bodyValidation.success) {
      return bodyValidation.error;
    }

    const userOrganization = await prisma.userOrganization.create({
      data: bodyValidation.data,
    });

    return NextResponse.json(userOrganization);
  }
);
