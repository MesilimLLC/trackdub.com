import { createFileRoute, redirect } from "@tanstack/react-router";
import { DocsPage } from "@/components/docs-page";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "Docs · Trackdub" },
      {
        name: "description",
        content:
          "Trackdub documentation: CLI usage, pipeline stages, execution providers, system requirements, and the bundled model manifest.",
      },
      { property: "og:title", content: "Docs · Trackdub" },
      {
        property: "og:description",
        content: "CLI usage, pipeline stages, execution providers, and the bundled model manifest.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/docs" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: "/docs" }],
  }),
  // The docs-proxy Worker routes trackdub.com/docs and /docs/* only. Cloudflare
  // route patterns ignore query strings, so /docs?utm=... never reaches Docs7.
  // Redirect it to /docs/ with the query kept, which the Worker does match.
  beforeLoad: ({ location }) => {
    if (location.pathname === "/docs" && location.searchStr && location.searchStr !== "?") {
      // Keep the fragment (e.g. #manifest): the redirect destination is rebuilt
      // from searchStr, so the hash has to be appended explicitly.
      // Location values must be ASCII, so percent-encode any non-ASCII character
      // (a non-ASCII hash would make redirect() throw). Printable ASCII is left
      // alone, so existing % escapes are not encoded twice.
      const asciiSafe = (value: string) => value.replace(/[^ -~]/gu, (c) => encodeURIComponent(c));
      const hash = location.hash ? `#${asciiSafe(location.hash)}` : "";
      // reloadDocument sends this as a full document request, so the Worker
      // handles /docs/?query instead of the client router repeating the redirect
      // (the router strips the trailing slash and lands on /docs again).
      throw redirect({
        href: `/docs/${asciiSafe(location.searchStr)}${hash}`,
        replace: true,
        reloadDocument: true,
      });
    }
  },
  component: DocsPage,
});
