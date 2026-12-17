const DOCS_ORIGIN = "https://mesilimllc-trackdub.docs7.io";

// Only content-negotiation headers are safe to forward upstream; copying the
// full incoming set would leak Cookie/Authorization and CF-* headers to Docs7.
const FORWARDED_REQUEST_HEADERS = [
  "accept",
  "accept-encoding",
  "accept-language",
  "content-encoding",
  "content-type",
  "content-length",
  // Conditional headers let Docs7 answer 304 for assets the browser already has.
  "if-none-match",
  "if-modified-since",
];

// Only these upstream response headers are applied to the trackdub.com
// response. Set-Cookie, Clear-Site-Data, HSTS, CSP, and CORS headers are
// deliberately excluded so Docs7 cannot alter the main site's security policy.
const FORWARDED_RESPONSE_HEADERS = [
  "accept-ranges",
  "cache-control",
  "content-encoding",
  "content-length",
  "content-range",
  "content-type",
  "etag",
  "expires",
  "last-modified",
  "location",
  "vary",
];

// Curated markdown for /docs, kept in sync with
// src/lib/agent-discovery/markdown.ts (PAGE_MARKDOWN["/docs"]) so
// Accept: text/markdown negotiation still works after the cutover.
const DOCS_MARKDOWN = `---
title: Docs · Trackdub
description: CLI usage, pipeline stages, execution providers, and the bundled model manifest.
---

# Docs · Trackdub

Trackdub ships as a local-first Windows desktop workstation and CLI. Pipeline stages (ASR, translation, diarization, TTS, alignment, mix) run on-device by default.

See also: https://trackdub.com/llms.txt
`;

export function isDocsPath(pathname) {
  return pathname === "/docs" || pathname.startsWith("/docs/");
}

function prefersMarkdown(accept) {
  if (!accept) return false;
  const ranges = accept.split(",").map((part) => {
    const [type, ...params] = part.trim().split(";");
    let q = 1;
    for (const param of params) {
      const [key, value] = param.trim().split("=");
      // Media-type parameter names are case-insensitive.
      if (key?.trim().toLowerCase() === "q" && value) q = Number(value) || 0;
    }
    return { type: (type ?? "").trim().toLowerCase(), q };
  });

  // Only an explicit text/markdown range can select Markdown; wildcards may
  // still lower HTML's quality below.
  if (!ranges.some((r) => r.type === "text/markdown")) return false;

  // RFC 9110: the most specific matching range sets a media type's quality
  // (exact type > type/* > */*), so a wildcard cannot mask an explicit entry.
  const qualityFor = (mediaType) => {
    let bestSpecificity = 0;
    let quality = 0;
    for (const r of ranges) {
      let specificity = 0;
      if (r.type === mediaType) specificity = 3;
      else if (r.type === "*/*") specificity = 1;
      else if (r.type.endsWith("/*") && mediaType.startsWith(r.type.slice(0, -1))) specificity = 2;
      if (specificity > bestSpecificity) {
        bestSpecificity = specificity;
        quality = r.q;
      }
    }
    return quality;
  };

  const markdownQ = qualityFor("text/markdown");
  return markdownQ > 0 && markdownQ >= qualityFor("text/html");
}

function markdownResponse() {
  // Rough token estimate matching estimateTokens in
  // src/lib/agent-discovery/markdown.ts.
  const tokens = Math.max(1, Math.ceil(DOCS_MARKDOWN.length / 4));
  return new Response(DOCS_MARKDOWN, {
    status: 200,
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "cache-control": "public, max-age=300",
      vary: "accept",
      "x-markdown-tokens": String(tokens),
      "content-signal": "ai-train=yes, search=yes, ai-input=yes",
    },
  });
}

function rewriteLocation(location, upstreamUrl, downstreamUrl) {
  // Only absolute URLs are rewritten; root-relative (/docs/new) and
  // relative locations already stay on trackdub.com. Protocol-relative
  // (//host/...) locations count as absolute.
  if (location.startsWith("/") && !location.startsWith("//")) return location;
  const target = new URL(location, upstreamUrl);
  // Rewrite absolute Docs7 redirects back onto trackdub.com so users never
  // land on the Docs7 host; external locations are unchanged.
  // Compare hostnames, not origins: an upstream http:// Location must still be
  // rewritten, and the scheme is replaced below.
  if (target.hostname !== new URL(DOCS_ORIGIN).hostname) return location;

  target.protocol = downstreamUrl.protocol;
  target.hostname = downstreamUrl.hostname;
  target.port = downstreamUrl.port;
  return target.toString();
}

export async function proxyDocsRequest(request, options = {}) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const incoming = new URL(request.url);

  if (!isDocsPath(incoming.pathname)) {
    return new Response("Not Found", { status: 404 });
  }

  // Preserve the root site's curated markdown negotiation for /docs
  // (trailing slash normalized, matching markdownForPath on the root site).
  const normalizedPath =
    incoming.pathname.length > 1 && incoming.pathname.endsWith("/")
      ? incoming.pathname.slice(0, -1)
      : incoming.pathname;
  if (
    request.method === "GET" &&
    normalizedPath === "/docs" &&
    prefersMarkdown(request.headers.get("accept"))
  ) {
    return markdownResponse();
  }

  const upstream = new URL(incoming.pathname + incoming.search, DOCS_ORIGIN);
  const headers = new Headers();
  for (const name of FORWARDED_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value !== null) headers.set(name, value);
  }
  headers.set("Host", upstream.host);

  const upstreamResponse = await fetchImpl(
    new Request(upstream, {
      method: request.method,
      headers,
      body: request.body,
      redirect: "manual",
      duplex: "half",
    }),
  );

  const responseHeaders = new Headers();
  for (const name of FORWARDED_RESPONSE_HEADERS) {
    const value = upstreamResponse.headers.get(name);
    if (value !== null) responseHeaders.set(name, value);
  }
  const location = responseHeaders.get("location");
  if (location) {
    responseHeaders.set("location", rewriteLocation(location, upstream, incoming));
  }

  // Never cache proxied HTML; other asset types keep upstream cache headers.
  const contentType = (responseHeaders.get("content-type") ?? "").toLowerCase();
  if (contentType.includes("text/html")) {
    responseHeaders.set("cache-control", "no-store");
  }

  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    statusText: upstreamResponse.statusText,
    headers: responseHeaders,
  });
}

export default {
  async fetch(request) {
    return proxyDocsRequest(request);
  },
};
