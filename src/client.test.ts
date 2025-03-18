// @vitest-enviroment edge-runtime

import { describe, it, expect } from "vitest";

import { getConsts, getHttpClient } from "./client";

describe('HttpClient', () => {
  it('should return a FetchHttpClient', () => {
    const client = getHttpClient();
    expect(client).toBeDefined();
    const prototype = Object.getPrototypeOf(client);
    expect(prototype.constructor.name).toBe('FetchHttpClient'); // 'NodeHttpClient' received.
  });
});

describe('Consts', () => {
  it('should return correct isBrowser and isNodeLike', () => {
    const {
      isBrowser,
      isNodeLike,
    } = getConsts();
    expect(typeof isBrowser).toBe('boolean');
    expect(typeof isNodeLike).toBe('boolean');
    expect(isBrowser).toBe(false);
    expect(isNodeLike).toBe(false); // true received.
  });
});
