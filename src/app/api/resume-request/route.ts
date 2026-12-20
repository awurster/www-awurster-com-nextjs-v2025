import { getRequestContext } from '@cloudflare/next-on-pages';
import { handleResumeRequest } from './handler.mjs';

export const runtime = 'edge';

export function POST(request: Request) {
  return handleResumeRequest(request, getRequestContext().env as unknown as Parameters<typeof handleResumeRequest>[1]);
}
