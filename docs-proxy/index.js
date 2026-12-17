const DOCS_ORIGIN = "https://mesilimllc-trackdub.docs7.io";
const DOCS7_HOST = "mesilimllc-trackdub.docs7.io";
// The marketing site keeps /docs for markdown negotiation and redirects HTML to
// the docs subdomain. Docs HTML is only ever served from DOCS_HOST, a separate
// origin, so docs scripts cannot read the trackdub.com Supabase session in
// localStorage.
const SITE_HOST = "trackdub.com";
const DOCS_HOST = "docs.trackdub.com";
const DOCS_PUBLIC_ORIGIN = `https://${DOCS_HOST}`;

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
  // Range requests must reach Docs7, or it answers 200 and drops the 206 path
  // the response allowlist already advertises (Accept-Ranges, Content-Range).
  "if-range",
  "range",
];

// Only these upstream response headers are applied to the docs subdomain
// response. Set-Cookie, Clear-Site-Data, HSTS, and CORS headers are deliberately
// excluded so Docs7 cannot alter the security policy. The subdomain applies its
// own CSP below.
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

// Report-only for now: Docs7 asset origins are not verified yet, so an
// enforcing policy could break the docs. Violations are reported in the
// browser console and can be tightened after checking them.
const DOCS_CSP_REPORT_ONLY =
  "default-src 'self' https: data: blob:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'";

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

// Docs7 serves the documentation under /docs. The docs subdomain maps its root
// onto that prefix: docs.trackdub.com/x → Docs7 /docs/x.
// The root maps to Docs7's canonical /docs (probed: /docs is 200, /docs/ is a
// 308 back to /docs). Paths already under /docs are Docs7's own absolute asset
// and page links from its HTML, so they are not prefixed a second time.
function upstreamPathFor(pathname) {
  if (pathname === "/") return "/docs";
  if (pathname === "/docs" || pathname.startsWith("/docs/")) return pathname;
  return `/docs${pathname}`;
}

// Inverse of upstreamPathFor: Docs7 /docs/x → docs.trackdub.com/x.
function subdomainPathFor(pathname) {
  if (pathname === "/docs" || pathname === "/docs/") return "/";
  if (pathname.startsWith("/docs/")) return pathname.slice("/docs".length);
  return pathname;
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

// True when following the redirect reissues the same request: a redirect status
// that keeps the method (307/308), or any redirect for a GET/HEAD request. A
// POST answered with 301/302/303 is re-issued as GET, so it is not a repeat.
function redirectRepeatsRequest(status, method) {
  if (status === 307 || status === 308) return true;
  // 301/302 turn only POST into GET; every other method is re-issued unchanged.
  if (status === 301 || status === 302) return method !== "POST";
  // 303 turns every method except GET/HEAD into GET.
  if (status === 303) return method === "GET" || method === "HEAD";
  return false;
}

function rewriteLocation(location, upstreamUrl) {
  const target = new URL(location, upstreamUrl);
  // Compare hostnames, not origins: an upstream http:// Location must still be
  // rewritten. External locations are returned unchanged.
  if (target.hostname !== DOCS7_HOST) return location;

  const path = subdomainPathFor(target.pathname) + target.search + target.hash;
  // Root-relative Locations stay relative to the docs subdomain; anything else
  // gets the public docs origin.
  // A path that begins with // would become a protocol-relative Location, which
  // browsers resolve off-site, so it takes the absolute public-origin branch.
  if (location.startsWith("/") && !location.startsWith("//") && !path.startsWith("//")) {
    return path;
  }
  return `${DOCS_PUBLIC_ORIGIN}${path}`;
}

async function proxyToDocs7(request, incoming, fetchImpl) {
  const upstream = new URL(upstreamPathFor(incoming.pathname) + incoming.search, DOCS_ORIGIN);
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
    const rewritten = rewriteLocation(location, upstream);
    // Only a Docs7 redirect that the client would re-issue against the same
    // docs URL can loop. Other responses keep their Location untouched.
    if (
      redirectRepeatsRequest(upstreamResponse.status, request.method) &&
      new URL(rewritten, incoming).origin === incoming.origin
    ) {
      const target = new URL(rewritten, incoming);
      if (target.pathname + target.search === incoming.pathname + incoming.search) {
        return new Response("Docs redirect loop", { status: 502 });
      }
    }
    responseHeaders.set("location", rewritten);
  }

  // Never cache proxied HTML; other asset types keep upstream cache headers.
  const contentType = (responseHeaders.get("content-type") ?? "").toLowerCase();
  if (contentType.includes("text/html")) {
    responseHeaders.set("cache-control", "no-store");
    responseHeaders.set("content-security-policy-report-only", DOCS_CSP_REPORT_ONLY);
  }

  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    statusText: upstreamResponse.statusText,
    headers: responseHeaders,
  });
}

export async function proxyDocsRequest(request, options = {}) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const incoming = new URL(request.url);

  if (incoming.hostname === DOCS_HOST) {
    return proxyToDocs7(request, incoming, fetchImpl);
  }

  if (incoming.hostname !== SITE_HOST || !isDocsPath(incoming.pathname)) {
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

  // HTML docs live on the docs subdomain, a separate origin. Vary on Accept
  // because this URL returns markdown to some clients.
  return new Response(null, {
    status: 301,
    headers: {
      location: `${DOCS_PUBLIC_ORIGIN}${subdomainPathFor(incoming.pathname)}${incoming.search}`,
      vary: "accept",
    },
  });
}

export default {
  async fetch(request) {
    return proxyDocsRequest(request);
  },
};
