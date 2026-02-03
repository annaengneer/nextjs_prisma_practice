import { NextResponse } from 'next/server';
import z from 'zod';

export const validateRequest = <T>(
  data: unknown,
  schemas: z.ZodType<T>
): { success: true; data: T } | { success: false; error: Response } => {
  const bodyValidation = schemas.safeParse(data);
  if (!bodyValidation.success) {
    return {
      success: false,
      error: NextResponse.json(
        { errors: bodyValidation.error.issues },
        { status: 400 }
      ),
    };
  }
  return {
    success: true,
    data: bodyValidation.data,
  };
};
