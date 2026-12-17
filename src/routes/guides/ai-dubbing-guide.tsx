import { mFallback } from "gt-react";
import { getMessages } from "gt-tanstack-start";
import { createFileRoute } from "@tanstack/react-router";
import { GuidePage } from "@/components/guides/ai-dubbing-guide-page";
import {
  CHECKLIST_ABSOLUTE_URL,
  CHECKLIST_ANCHOR_URL,
  DESCRIPTION,
  FAQS,
  MODIFIED,
  OG_IMAGE,
  OG_IMAGE_ALT,
  PUBLISHED,
  SOCIAL_DESCRIPTION,
  TITLE,
  TWITTER_DESCRIPTION,
  URL,
} from "@/components/guides/ai-dubbing-guide-data";

export const Route = createFileRoute("/guides/ai-dubbing-guide")({
  loader: async () => {
    const m = await getMessages();
    return {
      title: m(TITLE),
      description: m(DESCRIPTION),
      socialDescription: m(SOCIAL_DESCRIPTION),
      twitterDescription: m(TWITTER_DESCRIPTION),
      imageAlt: m(OG_IMAGE_ALT),
      faqs: FAQS.map(({ q, a }) => ({ q: m(q), a: m(a) })),
    };
  },
  head: ({ loaderData }) => {
    const title = loaderData?.title ?? mFallback(TITLE);
    const description = loaderData?.description ?? mFallback(DESCRIPTION);
    const socialDescription = loaderData?.socialDescription ?? mFallback(SOCIAL_DESCRIPTION);
    const twitterDescription = loaderData?.twitterDescription ?? mFallback(TWITTER_DESCRIPTION);
    const imageAlt = loaderData?.imageAlt ?? mFallback(OG_IMAGE_ALT);
    const faqs = loaderData?.faqs ?? FAQS.map(({ q, a }) => ({ q: mFallback(q), a: mFallback(a) }));
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: socialDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: URL },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: imageAlt },
        { property: "article:published_time", content: PUBLISHED },
        { property: "article:modified_time", content: MODIFIED },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: twitterDescription },
        { name: "twitter:image", content: OG_IMAGE },
        { name: "robots", content: "index,follow" },
      ],
      links: [{ rel: "canonical", href: URL }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title,
            description,
            image: [OG_IMAGE],
            datePublished: PUBLISHED,
            dateModified: MODIFIED,
            author: { "@type": "Organization", name: "Trackdub", url: "https://trackdub.com/" },
            publisher: {
              "@type": "Organization",
              name: "Trackdub",
              url: "https://trackdub.com/",
              logo: {
                "@type": "ImageObject",
                url: "https://trackdub.com/icon-512.png",
              },
            },
            mainEntityOfPage: { "@type": "WebPage", "@id": URL },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Trackdub", item: "https://trackdub.com/" },
              {
                "@type": "ListItem",
                position: 2,
                name: "Guides",
                item: "https://trackdub.com/guides",
              },
              { "@type": "ListItem", position: 3, name: "Dubbing AI", item: URL },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Trackdub",
            applicationCategory: "MultimediaApplication",
            operatingSystem: "Windows, macOS, Linux",
            description: "Local-first desktop workstation for AI video dubbing.",
            url: "https://trackdub.com/",
            offers: [
              {
                "@type": "Offer",
                name: "Free",
                price: "0",
                priceCurrency: "USD",
                description: "Watermarked exports, 5-minute project cap",
              },
              {
                "@type": "Offer",
                name: "Pro",
                price: "149",
                priceCurrency: "USD",
                description: "One-time license, unlimited local runs, no watermark",
              },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "DigitalDocument",
            "@id": CHECKLIST_ANCHOR_URL,
            name: "Local-First Dubbing Workflow Checklist",
            headline: "Local-First Dubbing Workflow Checklist",
            description:
              "A printable, stage-by-stage checklist for shipping AI-dubbed video without giving up control — ingest, ASR, translation, diarization, TTS, mix, reliability, and privacy.",
            url: CHECKLIST_ANCHOR_URL,
            contentUrl: CHECKLIST_ABSOLUTE_URL,
            encodingFormat: "application/pdf",
            fileFormat: "application/pdf",
            numberOfPages: 2,
            inLanguage: "en",
            isAccessibleForFree: true,
            datePublished: PUBLISHED,
            dateModified: MODIFIED,
            author: { "@type": "Organization", name: "Trackdub" },
            publisher: {
              "@type": "Organization",
              name: "Trackdub",
              url: "https://trackdub.com/",
            },
            license: "https://creativecommons.org/licenses/by/4.0/",
            isPartOf: { "@type": "Article", "@id": URL },
            potentialAction: {
              "@type": "DownloadAction",
              name: "Download the Local-First Dubbing Workflow Checklist",
              target: {
                "@type": "EntryPoint",
                urlTemplate: CHECKLIST_ABSOLUTE_URL,
                contentType: "application/pdf",
              },
            },
          }),
        },
      ],
    };
  },
  component: GuidePage,
});
