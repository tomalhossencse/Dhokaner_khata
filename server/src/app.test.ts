import assert from "node:assert/strict";
import { once } from "node:events";
import { after, test } from "node:test";
import type { Server } from "node:http";
import { app } from "./app.js";

let server: Server | undefined;

after(async () => {
  const runningServer = server;
  if (!runningServer?.listening) {
    return;
  }

  await new Promise<void>((resolve, reject) => {
    runningServer.close((error) => (error ? reject(error) : resolve()));
  });
});

test("health endpoint reports the API as available", async () => {
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");

  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const response = await fetch(`http://127.0.0.1:${address.port}/api/health`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});
