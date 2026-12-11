import { bindings, defineConfig, defineWorker } from "cf/config";

const previewWorker = defineWorker({
  name: "mesalim-company-preview",
  entrypoint: "./worker.mjs",
  compatibilityDate: "2026-07-29",
  workersDev: true,
  assets: {
    runWorkerFirst: true,
    htmlHandling: "drop-trailing-slash",
    notFoundHandling: "404-page",
  },
  observability: {
    enabled: false,
  },
  env: {
    ASSETS: bindings.assets(),
    SITE_ENV: bindings.text("preview"),
  },
});

const productionWorker = defineWorker({
  name: "mesalim-company",
  entrypoint: "./worker.mjs",
  compatibilityDate: "2026-07-29",
  workersDev: false,
  domains: ["mesalim.com", "www.mesalim.com"],
  assets: {
    runWorkerFirst: true,
    htmlHandling: "drop-trailing-slash",
    notFoundHandling: "404-page",
  },
  observability: {
    enabled: false,
  },
  env: {
    ASSETS: bindings.assets(),
    SITE_ENV: bindings.text("production"),
  },
});

export default defineConfig(({ mode }) => {
  switch (mode) {
    case "prod":
      return { worker: productionWorker };
    default:
      return { worker: previewWorker };
  }
});
