import { defineConfig, defineWorker } from "cf/config";

const docsProxyWorker = defineWorker({
  name: "trackdub-docs-proxy",
  entrypoint: "./index.js",
  compatibilityDate: "2025-07-25",
  triggers: [
    { type: "fetch", pattern: "trackdub.com/docs", zone: "trackdub.com" },
    { type: "fetch", pattern: "trackdub.com/docs/*", zone: "trackdub.com" },
    // Docs HTML is served from its own origin so docs scripts cannot read
    // trackdub.com localStorage. The docs host needs a proxied DNS record.
    { type: "fetch", pattern: "docs.trackdub.com/*", zone: "trackdub.com" },
  ],
  observability: {
    logs: {
      enabled: true,
      invocationLogs: true,
    },
    traces: {
      enabled: true,
    },
  },
});

export default defineConfig({
  worker: docsProxyWorker,
});
