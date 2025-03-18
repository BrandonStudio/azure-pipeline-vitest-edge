# Azure Pipeline Vitest Edge Runtime Reproduction

This repository contains a minimal reproduction for incompleteness issues when using Vitest's edge-runtime environment with `@azure/core-rest-pipeline`.

## Issue Description

The tests are failing because the edge-runtime environment in Vitest is not properly simulating an edge environment. Specifically:

1. The `FetchHttpClient` should be returned in edge environments, but we're getting a `NodeHttpClient` instead.
2. The environment constants are incorrectly detected - `isNodeLike` is returning `true` when it should be `false` in an edge environment.

## Project Setup

- Next.js application configured to work with edge runtime
- Tests using Vitest with `@vitest-environment edge-runtime` annotation
- Using `@azure/core-rest-pipeline` and `@azure/core-util` packages

## How to Run

```bash
# Install dependencies
npm install

# Run tests
npm test
```

## Expected Behavior

The tests in `client.test.ts` should pass when running with Vitest's edge-runtime environment, correctly identifying the environment as an edge runtime and not Node.js.

Run the `dev` script and GET `/` to see the expected behavior.

## Current Behavior

Tests are failing because:
- `FetchHttpClient` is expected but `NodeHttpClient` is received
- `isNodeLike` should be `false` in edge environment but returns `true`

Run `test` script to see the current behavior.
Besides, failure positions are marked in [`client.test.ts`](./src/client.test.ts).

## Dependencies

- Next.js 13.0.0+
- Vitest 0.34.0
- @azure/core-rest-pipeline 1.19.1
- edge-runtime 1.0.0
