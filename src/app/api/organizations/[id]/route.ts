import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { withOrganizationAuth } from '@/lib/api/handler';
import { validateRequest } from '../../validation';
import OrganizationUpdateInputSchema from '../../../../../prisma/generated/zod/inputTypeSchemas/OrganizationUpdateInputSchema';

export const GET = withOrganizationAuth(
  async (_request: NextRequest, _userId: number, organizationId: number) => {
    const organization = await prisma.organization.findUnique({
      where: {
        id: organizationId,
      },
      include: {
        articles: true,
        userOrganizations: {
          include: {
            user: {
              select: {
                id: true,
                username: true,
              },
            },
          },
        },
      },
    });

    if (!organization) {
      return NextResponse.json(
        { error: '組織が見つかりません' },
        { status: 404 }
      );
    }

    return NextResponse.json(organization);
  }
);

export const PUT = withOrganizationAuth(
  async (request: NextRequest, userId: number, organizationId: number) => {
    const body = await request.json();

    const bodyValidation = validateRequest(body, OrganizationUpdateInputSchema);
    if (!bodyValidation.success) {
      return bodyValidation.error;
    }

    const updateOrganization = await prisma.organization.update({
      where: {
        id: organizationId,
      },
      data: bodyValidation.data,
    });

    return NextResponse.json(updateOrganization);
  }
);

export const DELETE = withOrganizationAuth(
  async (_request: NextRequest, _userId: number, organizationId: number) => {
    await prisma.organization.delete({
      where: {
        id: organizationId,
      },
    });

    return NextResponse.json({ message: '組織を削除しました' });
  }
);
