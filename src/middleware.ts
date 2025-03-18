import type { NextRequest } from 'next/server'
import { D } from './client';

export const config = {
  matcher: '/',
  runtime: 'experimental-edge',
};

export function middleware(request: NextRequest) {
  const client = D();
  const clientType = Object.getPrototypeOf(client).constructor.name;
  return Response.json({ message: `Client Type: ${clientType}` });
};
