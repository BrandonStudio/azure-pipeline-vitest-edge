import type { NextRequest } from 'next/server'
import { getConsts, getHttpClient } from './client';

export const config = {
  matcher: '/',
  runtime: 'experimental-edge',
};

export function middleware(request: NextRequest) {
  const client = getHttpClient();
  const clientType = Object.getPrototypeOf(client).constructor.name;
  const {
    isBrowser,
    isNodeLike,
  } = getConsts();
  return Response.json({
    typeIsBrowser: typeof isBrowser,
    typeIsNodeLike: typeof isNodeLike,
    isBrowser: `${isBrowser}`,
    isNodeLike: `${isNodeLike}`,
    clientType: `${clientType}`,
  });
};
