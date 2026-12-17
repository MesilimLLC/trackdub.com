import { cp, mkdir, rm } from "node:fs/promises";

// Emit into docs-proxy/dist so paths stay relative to this package
// (docs-proxy/cloudflare.config.ts resolves entrypoint "./index.js" relative to docs-proxy/).
const outDir = new URL("./dist/server/", import.meta.url);

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
await cp(new URL("./index.js", import.meta.url), new URL("./index.js", outDir));
