import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import UserCreateInputSchema from '../../../../prisma/generated/zod/inputTypeSchemas/UserCreateInputSchema';
import { requestPasswordSchema } from '@/schemas/userSchema';
import bcrypt from 'bcryptjs';
import { withErrorHandler } from '@/lib/api/handler';
import { validateRequest } from '../validation';

export const POST = withErrorHandler(async (request: NextRequest) => {
  const body = await request.json();
  const bodyValidation = validateRequest(body, UserCreateInputSchema);

  if (!bodyValidation.success) {
    return bodyValidation.error;
  }
  const { username, email, password } = bodyValidation.data;

  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ username }, { email }],
    },
  });

  if (existingUser != null) {
    return Response.json(
      {
        error: 'このメールアドレスまたはユーザ名はすでに使用されています',
      },
      {
        status: 409,
      }
    );
  }

  const passwordValidation = validateRequest(password, requestPasswordSchema);
  if (!passwordValidation.success) {
    return passwordValidation.error;
  }

  const hash = bcrypt.hashSync(passwordValidation.data, 10);

  const user = await prisma.user.create({
    select: {
      id: true,
    },
    data: {
      username,
      email,
      password: hash,
    },
  });

  return NextResponse.json(user, { status: 201 });
});
