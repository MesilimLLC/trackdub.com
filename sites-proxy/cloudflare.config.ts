import { defineConfig, defineWorker } from "cf/config";

const accountId = "21cac5947e11018d571c18792118b8b0";

const proxyWorker = defineWorker({
  name: "trackdub-dev-proxy",
  entrypoint: "./index.js",
  compatibilityDate: "2025-07-25",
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
  accountId,
  worker: proxyWorker,
});
