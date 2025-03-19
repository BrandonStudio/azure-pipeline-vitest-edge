import { createDefaultHttpClient } from '@azure/core-rest-pipeline';
import {
  isBrowser,
  isNodeLike,
} from '@azure/core-util';

export const runtime = 'edge';

export function getHttpClient() {
  const client = createDefaultHttpClient();
  console.log(client);
  console.log(Object.getPrototypeOf(client).constructor.name);
  return client;
};

export function getConsts() {
  console.log(`typeof isBrowser: ${typeof isBrowser}`);
  console.log(`typeof isNodeLike: ${typeof isNodeLike}`);
  console.log(`isBrowser: ${isBrowser}`);
  console.log(`isNodeLike: ${isNodeLike}`);
  return {
    isBrowser,
    isNodeLike,
  };
};
