import { withErrorHandler } from '@/lib/api/handler';
import prisma from '@/lib/prisma';
import { requestLoginSchema } from '@/schemas/userSchema';
import bcrypt from 'bcryptjs';
import { validateRequest } from '../validation';
import { setAuthToken, signJWT } from '@/lib/api/auth';
import { NextRequest } from 'next/server';

export const POST = withErrorHandler(async (request: NextRequest) => {
  const body = await request.json();
  const bodyValidation = validateRequest(body, requestLoginSchema);

  if (!bodyValidation.success) {
    return bodyValidation.error;
  }

  const { email, password } = bodyValidation.data;
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (user === null) {
    return Response.json(
      {
        error: 'メールアドレス、パスワードが間違っています',
      },
      {
        status: 401,
      }
    );
  }

  const isPasswordVlid = bcrypt.compareSync(password, user.password);
  if (!isPasswordVlid) {
    return Response.json(
      {
        error: 'メールアドレス、パスワードが間違っています',
      },
      {
        status: 401,
      }
    );
  }

  const token = await signJWT({
    userId: user.id,
    username: user.username,
  });

  await setAuthToken(token);

  return Response.json({
    message: 'ログインに成功しました。',
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
    },
  });
});
