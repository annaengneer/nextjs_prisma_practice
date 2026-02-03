import { withErrorHandler } from '@/lib/api/handler';

import { deleteAuthToken } from '@/lib/api/auth';

export const DELETE = withErrorHandler(async () => {
  await deleteAuthToken();
  return Response.json({
    message: 'ログアウトしました。',
  });
});
