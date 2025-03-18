// @vitest-enviroment edge-runtime

import { describe, it, expect } from "vitest";

import D from "./index";

describe('D', () => {
  it('should return a FetchHttpClient', () => {
    const client = D();
    expect(client).toBeDefined();
    const prototype = Object.getPrototypeOf(client);
    expect(prototype.constructor.name).toBe('FetchHttpClient');
  });
});
