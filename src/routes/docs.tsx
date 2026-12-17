import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { Container, SectionNumber, SiteShell } from "@/components/site-shell";
import { SectionHeading } from "@/components/section-heading";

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
      throw redirect({ href: `/docs/${location.searchStr}`, replace: true });
    }
  },
  component: DocsPage,
});

function DocsPage() {
  return (
    <SiteShell>
      <Header />
      <Quickstart />
      <Stages />
      <Providers />
      <Manifest />
      <MoreDocs />
    </SiteShell>
  );
}

function Header() {
  return (
    <section className="border-b border-border">
      <Container className="py-20 sm:py-28">
        <SectionNumber n="00" label="Docs" />
        <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.03] tracking-tight text-foreground sm:text-6xl">
          How the pipeline actually works.
        </h1>
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
          This is an early set of docs: CLI usage, pipeline stages, execution providers, and the
          model manifest. A full reference lands with v1.
        </p>
      </Container>
    </section>
  );
}

function Pre({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto border border-border bg-surface p-4 font-mono text-[13px] leading-relaxed text-foreground">
      {children}
    </pre>
  );
}

function Quickstart() {
  return (
    <section id="quickstart" className="border-b border-border bg-surface/40">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow={<SectionNumber n="01" label="CLI quickstart" />}
          title="The CLI runs the same pipeline the desktop app runs."
          lead="No separate headless engine, no feature gap: same stages, same models, scriptable for batch localization or CI. Included on every tier, Free included."
        />
        <div className="mt-10 space-y-4">
          <Pre>{`trackdub dub --media ./video.mp4 --target-language es`}</Pre>
          <Pre>{`trackdub dub --media ./video.mp4 --target-language de \\
  --model asr:whisper-small --model tts:kokoro-onnx`}</Pre>
          <Pre>{`trackdub dub --preset my-preset --input-dir ./videos`}</Pre>
        </div>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          Re-running the same project skips already-completed stages; only what changed reruns.
        </p>
      </Container>
    </section>
  );
}

function Stages() {
  const stages = [
    ["01", "Ingest", "Probe the container, extract audio, detect scenes and speech."],
    ["02", "Transcribe", "Source-language ASR with word-level timestamps."],
    ["03", "Translate", "Per-line MT against an editable target script and glossary."],
    ["04", "Diarize", "Cluster speakers, attach a voice reference to each."],
    ["05", "Voice", "Per-speaker zero-shot TTS. Any single line can regenerate on its own."],
    ["06", "Mix", "Align to source timing, duck under preserved music/SFX, mux the export."],
  ];
  return (
    <section className="border-b border-border">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow={<SectionNumber n="02" label="Pipeline stages" />}
          title="Six stages. Each one a real, inspectable artifact."
        />
        <ol className="mt-12 border-t border-border">
          {stages.map(([n, name, body]) => (
            <li key={n} className="grid grid-cols-12 gap-x-4 border-b border-border py-5">
              <div className="col-span-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {n}
              </div>
              <div className="col-span-3 font-serif text-[20px] text-foreground">{name}</div>
              <div className="col-span-8 text-[14px] leading-relaxed text-muted-foreground">
                {body}
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          Full interactive walkthrough on the{" "}
          <a href="/#pipeline" className="text-foreground hover:text-accent">
            homepage
          </a>
          .
        </p>
      </Container>
    </section>
  );
}

function Providers() {
  const providers: [string, string, string][] = [
    ["TensorRT RTX", "Windows · RTX 30/40/50", "Auto-selected on supported GPUs."],
    [
      "DirectML",
      "Windows · any DX12 GPU",
      "Broadest Windows GPU coverage, incl. Intel Arc, AMD Radeon.",
    ],
    ["CUDA", "Windows / Linux · NVIDIA", "Used on non-RTX NVIDIA cards."],
    ["CoreML", "macOS · Apple Silicon", "Neural Engine + GPU, auto-selected on M-series."],
    [
      "CPU (ONNX Runtime)",
      "All platforms",
      "Always available. No GPU required to complete a project.",
    ],
  ];
  return (
    <section className="border-b border-border bg-surface/40">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow={<SectionNumber n="03" label="Execution providers" />}
          title="Fallback is per-stage, not per-project."
          lead="A missing provider on one stage doesn't disable the rest of the pipeline; each stage picks the fastest provider your hardware supports and falls back on its own."
        />
        <div className="mt-12 grid gap-px bg-border md:grid-cols-3">
          {providers.map(([name, platform, note]) => (
            <div key={name} className="bg-background p-5">
              <div className="font-serif text-[20px] text-foreground">{name}</div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {platform}
              </div>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{note}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Manifest() {
  return (
    <section id="manifest" className="border-b border-border">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow={<SectionNumber n="04" label="Model manifest" />}
          title="Every bundled model, declared, not implied."
          lead={
            <>
              <code className="rounded-sm bg-surface px-1.5 py-0.5 font-mono text-[14px]">
                bundled-models.manifest.json
              </code>{" "}
              lists every model Trackdub ships: task, license, whether commercial use is allowed,
              and a checksum. No research-only or non-commercial-only checkpoint ships in any tier.
            </>
          }
        />
        <div className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            "VAD",
            "ASR",
            "Diarization",
            "Translation",
            "TTS",
            "Source separation",
            "Forced alignment",
            "Lip sync",
          ].map((task) => (
            <div key={task} className="bg-background p-4 font-mono text-[12px] text-foreground">
              {task}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function MoreDocs() {
  return (
    <section className="border-b border-border bg-surface">
      <Container className="py-20 text-center sm:py-28">
        <SectionNumber n="05" label="More" />
        <p className="mx-auto mt-6 max-w-2xl font-serif text-3xl leading-[1.15] tracking-tight text-foreground sm:text-4xl">
          Full API and SDK reference lands with v1.
        </p>
        <p className="mx-auto mt-6 max-w-xl text-[16px] leading-relaxed text-muted-foreground">
          New to how the pipeline fits together? Read the{" "}
          <Link
            to="/guides/ai-dubbing-guide"
            className="border-b border-foreground/40 pb-0.5 text-foreground hover:border-accent hover:text-accent"
          >
            AI dubbing guide
          </Link>
          . Building something against the pipeline now? Write to{" "}
          <a
            href="mailto:hello@trackdub.com?subject=Trackdub%20SDK"
            className="border-b border-foreground/40 pb-0.5 text-foreground hover:border-accent hover:text-accent"
          >
            hello@trackdub.com
          </a>{" "}
          and we'll loop you in as it ships.
        </p>
      </Container>
    </section>
  );
}
