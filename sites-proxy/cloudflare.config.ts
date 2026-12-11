import { defineConfig, defineWorker } from "cf/config";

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
  worker: proxyWorker,
});
