import { type QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext } from "@tanstack/react-router";
import { getLocale, getTranslationsSnapshot } from "gt-tanstack-start";

import appCss from "../styles.css?url";
import {
  ErrorComponent,
  NotFoundComponent,
  RootComponent,
  RootShell,
} from "@/components/root-layout";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async () => {
    const locale = getLocale();
    return {
      locale,
      translations: await getTranslationsSnapshot(locale),
    };
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "google-site-verification", content: "OvegrRrv7UT8aKYqmMOQAcjG8MOIvughh7HSyub8vZM" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Trackdub · Dub videos without giving up control" },
      {
        name: "description",
        content:
          "A Windows desktop workstation for AI video dubbing. Translate, voice, and mix in one workflow. Inspect every stage and fix what needs fixing.",
      },
      { name: "author", content: "Trackdub" },
      { property: "og:title", content: "Trackdub · Dub videos without giving up control" },
      {
        property: "og:description",
        content:
          "A Windows desktop workstation for AI video dubbing. Inspect every stage and fix what needs fixing.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Trackdub" },
      { property: "og:image", content: "https://trackdub.com/og.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Trackdub · dub videos into other languages without giving up control",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Trackdub · Dub videos without giving up control" },
      {
        name: "twitter:description",
        content: "A Windows desktop workstation for AI video dubbing.",
      },
      { name: "twitter:image", content: "https://trackdub.com/og.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.ico?v=dub-loop-wine-flush", type: "image/x-icon" },
      { rel: "icon", href: "/favicon.svg?v=dub-loop-wine-flush", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.png?v=dub-loop-wine-flush", type: "image/png" },
      { rel: "apple-touch-icon", href: "/icon-512.png?v=dub-loop-clean" },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/instrument-serif-400.woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/ibm-plex-sans-400.woff2",
        crossOrigin: "anonymous",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Trackdub",
          url: "https://trackdub.com",
          logo: "https://trackdub.com/icon-512.png",
          image: "https://trackdub.com/og.png",
          description: "Local-first desktop workstation for AI video dubbing.",
          email: "hello@trackdub.com",
          contactPoint: [
            {
              "@type": "ContactPoint",
              email: "hello@trackdub.com",
              contactType: "customer support",
            },
            {
              "@type": "ContactPoint",
              email: "press@trackdub.com",
              contactType: "public relations",
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});
