import { defineConfig, defineWorker } from "cf/config";

const docsProxyWorker = defineWorker({
  name: "trackdub-docs-proxy",
  entrypoint: "./index.js",
  compatibilityDate: "2025-07-25",
  routes: ["trackdub.com/docs", "trackdub.com/docs/*"],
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
