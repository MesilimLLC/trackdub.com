const DOCS_ORIGIN = "https://mesilimllc-trackdub.docs7.io";

export function isDocsPath(pathname) {
  return pathname === "/docs" || pathname.startsWith("/docs/");
}

export async function proxyDocsRequest(request, options = {}) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const incoming = new URL(request.url);

  if (!isDocsPath(incoming.pathname)) {
    return new Response("Not Found", { status: 404 });
  }

  const upstream = new URL(incoming.pathname + incoming.search, DOCS_ORIGIN);
  const headers = new Headers();
  // Forward only safe, content-negotiation headers to the upstream.
  for (const name of ["accept", "accept-encoding", "accept-language", "content-type", "content-length"]) {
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

  const responseHeaders = new Headers(upstreamResponse.headers);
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
