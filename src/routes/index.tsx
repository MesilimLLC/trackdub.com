import { getGT, getMessages } from "gt-tanstack-start";
import { createFileRoute } from "@tanstack/react-router";
import { FAQ_ITEMS } from "@/components/home/home-data";
import { HomePage } from "@/components/home/home-page";

export const Route = createFileRoute("/")({
  loader: async () => {
    const gt = await getGT();
    const m = await getMessages();
    return {
      title: gt("Trackdub · A desktop workstation for dubbing video"),
      description: gt(
        "Trackdub is a local-first desktop workstation for dubbing video into other languages. Editable stages, deterministic runs, your media stays on your machine.",
      ),
      socialDescription: gt(
        "Local-first, stage-by-stage dubbing. Editable script, per-line voice, alignment, mix: all inspectable.",
      ),
      schemaDescription: gt(
        "Local-first desktop workstation for AI video dubbing on Windows, macOS, and Linux.",
      ),
      faqItems: FAQ_ITEMS.map((item) => ({ q: m(item.q), a: m(item.a) })),
    };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.title },
      {
        name: "description",
        content: loaderData?.description,
      },
      { property: "og:title", content: loaderData?.title },
      {
        property: "og:description",
        content: loaderData?.socialDescription,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Trackdub",
          url: "https://trackdub.com",
          description: loaderData?.schemaDescription,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: (loaderData?.faqItems ?? []).map((it) => ({
            "@type": "Question",
            name: it.q,
            acceptedAnswer: { "@type": "Answer", text: it.a },
          })),
        }),
      },
    ],
  }),
  component: HomePage,
});
