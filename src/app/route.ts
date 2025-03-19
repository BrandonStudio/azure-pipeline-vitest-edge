import { getConsts, getHttpClient } from '../client';

export const runtime = 'edge';

export function GET() {
  const client = getHttpClient();
  const clientType = Object.getPrototypeOf(client).constructor.name;
  const {
    isBrowser,
    isNodeLike,
  } = getConsts();
  return Response.json({
    typeIsBrowser: typeof isBrowser,
    typeIsNodeLike: typeof isNodeLike,
    isBrowser: isBrowser,
    isNodeLike: isNodeLike,
    clientType: clientType,
  });
};
