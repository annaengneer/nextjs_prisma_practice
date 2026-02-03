import { PrismaClient } from '../../prisma/generated/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { z } from 'zod';

export const userSchema = z.object({
  username: z
    .string()
    .min(1, 'ユーザー名は必須です')
    .max(30, '30文字以内で入力してください'),

  email: z.email('正しいメールアドレスを入力してください'),

  password: z
    .string()
    .min(8, '8文字以上で入力してください')
    .regex(/[a-zA-Z]/, '英字を含めてください')
    .regex(/[0-9]/, '数字を含めてください'),
});

const globalForPrisma = global as unknown as {
  prisma: PrismaClient;
};

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
