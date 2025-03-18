import { createDefaultHttpClient } from "@azure/core-rest-pipeline";

export default function D() {
  const client = createDefaultHttpClient();
  console.log(client);
  console.log(Object.getPrototypeOf(client).constructor.name);
  return client;
};
