import { createDefaultHttpClient } from "@azure/core-rest-pipeline";

export const runtime = 'edge';

export function D() {
  const client = createDefaultHttpClient();
  console.log(client);
  console.log(Object.getPrototypeOf(client).constructor.name);
  return client;
};

export default async function handler(req: Request): Promise<Response> {
  D();
  return new Response(JSON.stringify({ message: 'Hello from Edge Runtime!' }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
