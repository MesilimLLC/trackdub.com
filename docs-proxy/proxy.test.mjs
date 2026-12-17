import assert from "node:assert/strict";
import test from "node:test";

import worker, { isDocsPath, proxyDocsRequest } from "./index.js";

const ORIGIN = "https://mesilimllc-trackdub.docs7.io";
const DOCS = "https://docs.trackdub.com";
const SITE = "https://trackdub.com";

test("matches only /docs and /docs/* paths", () => {
  assert.equal(isDocsPath("/docs"), true);
  assert.equal(isDocsPath("/docs/getting-started"), true);
  assert.equal(isDocsPath("/docs/"), true);
  assert.equal(isDocsPath("/"), false);
  assert.equal(isDocsPath("/documentation"), false);
  assert.equal(isDocsPath("/docsx"), false);
});

test("redirects trackdub.com/docs HTML to the docs subdomain", async () => {
  const response = await proxyDocsRequest(new Request(`${SITE}/docs`), {
    fetchImpl: async () => {
      throw new Error("trackdub.com must not proxy docs HTML");
    },
  });

  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), `${DOCS}/`);
  assert.equal(response.headers.get("vary"), "accept");
});

test("redirects nested trackdub.com/docs paths and keeps the query", async () => {
  const nested = await proxyDocsRequest(new Request(`${SITE}/docs/guides/intro?lang=en`), {
    fetchImpl: async () => new Response("unused"),
  });
  assert.equal(nested.headers.get("location"), `${DOCS}/guides/intro?lang=en`);

  const withQuery = await proxyDocsRequest(new Request(`${SITE}/docs?utm_source=email`), {
    fetchImpl: async () => new Response("unused"),
  });
  assert.equal(withQuery.status, 301);
  assert.equal(withQuery.headers.get("location"), `${DOCS}/?utm_source=email`);
});

test("proxies the docs subdomain root to the Docs7 /docs path with the Docs7 Host header", async () => {
  let upstreamRequest;
  const response = await proxyDocsRequest(new Request(`${DOCS}/`), {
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

test("does not forward cookies, authorization, or CF-* headers upstream", async () => {
  let upstreamRequest;
  await proxyDocsRequest(
    new Request(`${DOCS}/`, {
      headers: {
        cookie: "session=secret",
        authorization: "Bearer token",
        "cf-connecting-ip": "1.2.3.4",
        accept: "text/html",
        "accept-language": "en-US",
      },
    }),
    {
      fetchImpl: async (request) => {
        upstreamRequest = request;
        return new Response("ok", { headers: { "content-type": "text/plain" } });
      },
    },
  );

  assert.equal(upstreamRequest.headers.get("cookie"), null);
  assert.equal(upstreamRequest.headers.get("authorization"), null);
  assert.equal(upstreamRequest.headers.get("cf-connecting-ip"), null);
  assert.equal(upstreamRequest.headers.get("accept"), "text/html");
  assert.equal(upstreamRequest.headers.get("accept-language"), "en-US");
});

test("maps nested docs subdomain paths and query strings onto /docs", async () => {
  let upstreamRequest;
  await proxyDocsRequest(new Request(`${DOCS}/guides/intro?lang=en`), {
    fetchImpl: async (request) => {
      upstreamRequest = request;
      return new Response("ok", { headers: { "content-type": "text/plain" } });
    },
  });

  assert.equal(upstreamRequest.url, `${ORIGIN}/docs/guides/intro?lang=en`);
});

test("does not cache HTML responses and adds the docs CSP in report-only mode", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/`), {
    fetchImpl: async () =>
      new Response("<html>docs</html>", {
        headers: {
          "content-type": "Text/HTML; charset=utf-8",
          "cache-control": "public, max-age=3600",
        },
      }),
  });

  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.match(
    response.headers.get("content-security-policy-report-only"),
    /default-src 'self'.*frame-ancestors 'none'/,
  );
  assert.equal(response.headers.get("content-security-policy"), null);
});

test("keeps upstream cache headers for non-HTML assets", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/app.css`), {
    fetchImpl: async () =>
      new Response("body{}", {
        headers: { "content-type": "text/css", "cache-control": "public, max-age=86400" },
      }),
  });

  assert.equal(response.headers.get("cache-control"), "public, max-age=86400");
  assert.equal(response.headers.get("content-security-policy-report-only"), null);
});

test("strips security-sensitive upstream response headers", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/`), {
    fetchImpl: async () =>
      new Response("<html>docs</html>", {
        headers: {
          "content-type": "text/html",
          "set-cookie": "session=evil; Path=/",
          "clear-site-data": '"cookies"',
          "strict-transport-security": "max-age=63072000",
          "content-security-policy": "default-src 'none'",
          "access-control-allow-origin": "*",
          etag: '"abc123"',
        },
      }),
  });

  assert.equal(response.headers.get("set-cookie"), null);
  assert.equal(response.headers.get("clear-site-data"), null);
  assert.equal(response.headers.get("strict-transport-security"), null);
  assert.equal(response.headers.get("content-security-policy"), null);
  assert.equal(response.headers.get("access-control-allow-origin"), null);
  assert.equal(response.headers.get("etag"), '"abc123"');
});

test("forwards request methods and bodies", async () => {
  let upstreamRequest;
  const response = await proxyDocsRequest(
    new Request(`${DOCS}/search`, {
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

  assert.equal(upstreamRequest.url, `${ORIGIN}/docs/search`);
  assert.equal(upstreamRequest.method, "POST");
  assert.equal(await upstreamRequest.text(), JSON.stringify({ q: "dub" }));
  assert.equal(await response.text(), "{}");
});

test("maps root-relative Docs7 redirects onto the docs subdomain", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/old`), {
    fetchImpl: async () => new Response(null, { status: 301, headers: { location: "/docs/new" } }),
  });

  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "/new");
});

test("rewrites absolute Docs7 redirects onto the docs subdomain", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/old`), {
    fetchImpl: async () =>
      new Response(null, {
        status: 302,
        headers: { location: `${ORIGIN}/docs/new?from=old` },
      }),
  });

  assert.equal(response.status, 302);
  assert.equal(response.headers.get("location"), `${DOCS}/new?from=old`);
});

test("rewrites protocol-relative Docs7 redirects onto the docs subdomain", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/old`), {
    fetchImpl: async () =>
      new Response(null, {
        status: 302,
        headers: { location: "//mesilimllc-trackdub.docs7.io/docs/new" },
      }),
  });

  assert.equal(response.headers.get("location"), `${DOCS}/new`);
});

test("leaves external redirects unchanged", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/old`), {
    fetchImpl: async () =>
      new Response(null, {
        status: 302,
        headers: { location: "https://example.com/elsewhere" },
      }),
  });

  assert.equal(response.headers.get("location"), "https://example.com/elsewhere");
});

test("serves curated markdown for Accept: text/markdown on trackdub.com/docs", async () => {
  let called = false;
  const response = await proxyDocsRequest(
    new Request(`${SITE}/docs`, { headers: { accept: "text/markdown" } }),
    {
      fetchImpl: async () => {
        called = true;
        return new Response("should not be proxied");
      },
    },
  );

  assert.equal(called, false);
  assert.equal(response.headers.get("content-type"), "text/markdown; charset=utf-8");
  assert.equal(response.headers.get("vary"), "accept");
  const body = await response.text();
  assert.match(body, /# Docs · Trackdub/);
  assert.equal(
    response.headers.get("x-markdown-tokens"),
    String(Math.max(1, Math.ceil(body.length / 4))),
  );
});

test("serves curated markdown for trackdub.com/docs/ with trailing slash", async () => {
  let called = false;
  const response = await proxyDocsRequest(
    new Request(`${SITE}/docs/`, { headers: { accept: "text/markdown" } }),
    {
      fetchImpl: async () => {
        called = true;
        return new Response("should not be proxied");
      },
    },
  );

  assert.equal(called, false);
  assert.equal(response.headers.get("content-type"), "text/markdown; charset=utf-8");
  assert.match(await response.text(), /# Docs · Trackdub/);
});

test("redirects trackdub.com/docs when HTML is preferred over markdown", async () => {
  const response = await proxyDocsRequest(
    new Request(`${SITE}/docs`, {
      headers: { accept: "text/html, text/markdown;q=0.5" },
    }),
    {
      fetchImpl: async () => {
        throw new Error("trackdub.com must not proxy docs HTML");
      },
    },
  );

  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), `${DOCS}/`);
});

test("returns 404 for non-docs paths and unknown hosts", async () => {
  const pricing = await proxyDocsRequest(new Request(`${SITE}/pricing`), {
    fetchImpl: async () => new Response("should not be called"),
  });
  assert.equal(pricing.status, 404);

  const unknownHost = await proxyDocsRequest(new Request("https://example.com/docs"), {
    fetchImpl: async () => new Response("should not be called"),
  });
  assert.equal(unknownHost.status, 404);
});

test("default export is a worker with a fetch handler", () => {
  assert.equal(typeof worker.fetch, "function");
});

test("forwards conditional and content-encoding request headers upstream", async () => {
  let upstreamRequest;
  await proxyDocsRequest(
    new Request(`${DOCS}/assets/app.js`, {
      method: "POST",
      headers: {
        "content-encoding": "gzip",
        "if-none-match": '"abc"',
        "if-modified-since": "Wed, 21 Oct 2015 07:28:00 GMT",
      },
      body: "compressed",
      duplex: "half",
    }),
    {
      fetchImpl: async (request) => {
        upstreamRequest = request;
        return new Response(null, { status: 304 });
      },
    },
  );

  assert.equal(upstreamRequest.headers.get("content-encoding"), "gzip");
  assert.equal(upstreamRequest.headers.get("if-none-match"), '"abc"');
  assert.equal(upstreamRequest.headers.get("if-modified-since"), "Wed, 21 Oct 2015 07:28:00 GMT");
});

test("treats media-type q parameter names case-insensitively", async () => {
  const response = await proxyDocsRequest(
    new Request(`${SITE}/docs`, { headers: { accept: "text/markdown;Q=0" } }),
    {
      fetchImpl: async () => new Response("unused"),
    },
  );

  // Markdown is refused (q=0), so the HTML redirect applies.
  assert.equal(response.status, 301);
});

test("a wildcard does not mask an explicit Markdown preference", async () => {
  const response = await proxyDocsRequest(
    new Request(`${SITE}/docs`, {
      headers: { accept: "text/markdown;q=0.8, text/html;q=0.7, text/*;q=0.9" },
    }),
    { fetchImpl: async () => new Response("unused") },
  );

  assert.equal(response.headers.get("content-type"), "text/markdown; charset=utf-8");
});

test("rewrites same-host http:// Docs7 redirects onto the docs subdomain", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/`), {
    fetchImpl: async () =>
      new Response(null, {
        status: 301,
        headers: { location: "http://mesilimllc-trackdub.docs7.io/docs/new" },
      }),
  });

  assert.equal(response.headers.get("location"), `${DOCS}/new`);
});

test("requests the canonical /docs upstream for the docs subdomain root", async () => {
  const requested = [];
  await proxyDocsRequest(new Request(`${DOCS}/`), {
    fetchImpl: async (request) => {
      requested.push(new URL(request.url).pathname);
      return new Response("<html>docs</html>", { headers: { "content-type": "text/html" } });
    },
  });

  assert.deepEqual(requested, ["/docs"]);
});

test("does not double the /docs prefix on Docs7 absolute asset paths", async () => {
  const requested = [];
  await proxyDocsRequest(new Request(`${DOCS}/docs/_favicons/mark-32.png`), {
    fetchImpl: async (request) => {
      requested.push(new URL(request.url).pathname);
      return new Response("png", { headers: { "content-type": "image/png" } });
    },
  });

  assert.deepEqual(requested, ["/docs/_favicons/mark-32.png"]);
});

test("does not loop when Docs7 redirects the docs root back onto itself", async () => {
  // Docs7 answers /docs/ with a redirect to /docs. Rewriting that to the
  // subdomain root would send the browser straight back to the Worker.
  const response = await proxyDocsRequest(new Request(`${DOCS}/`), {
    fetchImpl: async () => new Response(null, { status: 301, headers: { location: "/docs" } }),
  });

  assert.equal(response.status, 502);
});

test("does not loop on an absolute Docs7 redirect back to the same docs URL", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/guides`), {
    fetchImpl: async () =>
      new Response(null, {
        status: 301,
        headers: { location: `${ORIGIN}/docs/guides` },
      }),
  });

  assert.equal(response.status, 502);
});

test("keeps an external same-path redirect unchanged", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/guides?x=1`), {
    fetchImpl: async () =>
      new Response(null, {
        status: 301,
        headers: { location: "https://example.com/guides?x=1" },
      }),
  });

  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "https://example.com/guides?x=1");
});

test("keeps a non-redirect response with a same-URL Location unchanged", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/guides`), {
    fetchImpl: async () =>
      new Response("created", {
        status: 201,
        headers: { location: `${ORIGIN}/docs/guides` },
      }),
  });

  assert.equal(response.status, 201);
});

test("does not treat a POST answered with 303 as a loop", async () => {
  const response = await proxyDocsRequest(
    new Request(`${DOCS}/guides`, { method: "POST", body: "a=1" }),
    {
      fetchImpl: async () =>
        new Response(null, {
          status: 303,
          headers: { location: `${ORIGIN}/docs/guides` },
        }),
    },
  );

  assert.equal(response.status, 303);
});

test("does not loop when Docs7 redirects to the public docs URL it already serves", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/guides`), {
    fetchImpl: async () =>
      new Response(null, {
        status: 302,
        headers: { location: `${DOCS}/guides` },
      }),
  });

  assert.equal(response.status, 502);
});

test("forwards Range and If-Range so Docs7 can answer 206", async () => {
  let upstreamRequest;
  await proxyDocsRequest(
    new Request(`${DOCS}/media/clip.mp4`, {
      headers: { range: "bytes=0-99", "if-range": '"v1"' },
    }),
    {
      fetchImpl: async (request) => {
        upstreamRequest = request;
        return new Response("x", { status: 206, headers: { "content-type": "video/mp4" } });
      },
    },
  );

  assert.equal(upstreamRequest.headers.get("range"), "bytes=0-99");
  assert.equal(upstreamRequest.headers.get("if-range"), '"v1"');
});

test("does not emit a protocol-relative Location from a //-leading docs path", async () => {
  const response = await proxyDocsRequest(new Request(`${DOCS}/`), {
    fetchImpl: async () =>
      new Response(null, { status: 301, headers: { location: "/docs//evil.example" } }),
  });

  const location = response.headers.get("location");
  assert.ok(location && !location.startsWith("//"), `unexpected location ${location}`);
  assert.equal(new URL(location).origin, DOCS);
});

test("loops are caught for a same-URL 301 on a non-POST method", async () => {
  const response = await proxyDocsRequest(
    new Request(`${DOCS}/guides`, { method: "PUT", body: "x" }),
    {
      fetchImpl: async () =>
        new Response(null, { status: 301, headers: { location: `${ORIGIN}/docs/guides` } }),
    },
  );

  assert.equal(response.status, 502);
});
