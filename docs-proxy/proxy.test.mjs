import assert from "node:assert/strict";
import test from "node:test";

import worker, { isDocsPath, proxyDocsRequest } from "./index.js";

const ORIGIN = "https://mesilimllc-trackdub.docs7.io";

test("matches only /docs and /docs/* paths", () => {
  assert.equal(isDocsPath("/docs"), true);
  assert.equal(isDocsPath("/docs/getting-started"), true);
  assert.equal(isDocsPath("/docs/"), true);
  assert.equal(isDocsPath("/"), false);
  assert.equal(isDocsPath("/documentation"), false);
  assert.equal(isDocsPath("/docsx"), false);
});

test("proxies /docs to the Docs7 origin with the Docs7 Host header", async () => {
  let upstreamRequest;
  const response = await proxyDocsRequest(new Request("https://trackdub.com/docs"), {
    fetchImpl: async (request) => {
      upstreamRequest = request;
      return new Response("<html>docs</html>", {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    },
  });

  assert.equal(upstreamRequest.url, `${ORIGIN}/docs`);
  assert.equal(upstreamRequest.headers.get("host"), "mesilimllc-trackdub.docs7.io");
  assert.equal(await response.text(), "<html>docs</html>");
});

test("proxies nested paths and query strings", async () => {
  let upstreamRequest;
  await proxyDocsRequest(new Request("https://trackdub.com/docs/guides/intro?lang=en"), {
    fetchImpl: async (request) => {
      upstreamRequest = request;
      return new Response("ok", { headers: { "content-type": "text/plain" } });
    },
  });

  assert.equal(upstreamRequest.url, `${ORIGIN}/docs/guides/intro?lang=en`);
});

test("does not cache HTML responses", async () => {
  const response = await proxyDocsRequest(new Request("https://trackdub.com/docs"), {
    fetchImpl: async () =>
      new Response("<html>docs</html>", {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" },
      }),
  });

  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("keeps upstream cache headers for non-HTML assets", async () => {
  const response = await proxyDocsRequest(new Request("https://trackdub.com/docs/app.css"), {
    fetchImpl: async () =>
      new Response("body{}", {
        headers: { "content-type": "text/css", "cache-control": "public, max-age=86400" },
      }),
  });

  assert.equal(response.headers.get("cache-control"), "public, max-age=86400");
});

test("forwards request methods and bodies", async () => {
  let upstreamRequest;
  const response = await proxyDocsRequest(
    new Request("https://trackdub.com/docs/search", {
      method: "POST",
      body: JSON.stringify({ q: "dub" }),
      headers: { "content-type": "application/json" },
    }),
    {
      fetchImpl: async (request) => {
        upstreamRequest = request;
        return new Response("{}", { headers: { "content-type": "application/json" } });
      },
    },
  );

  assert.equal(upstreamRequest.method, "POST");
  assert.equal(await upstreamRequest.text(), JSON.stringify({ q: "dub" }));
  assert.equal(await response.text(), "{}");
});

test("passes through redirects without following them", async () => {
  const response = await proxyDocsRequest(new Request("https://trackdub.com/docs/old"), {
    fetchImpl: async () =>
      new Response(null, { status: 301, headers: { location: "/docs/new" } }),
  });

  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "/docs/new");
});

test("returns 404 for non-docs paths", async () => {
  const response = await proxyDocsRequest(new Request("https://trackdub.com/pricing"), {
    fetchImpl: async () => new Response("should not be called"),
  });

  assert.equal(response.status, 404);
});

test("default export is a worker with a fetch handler", () => {
  assert.equal(typeof worker.fetch, "function");
});
