import { T, Var, useGT } from "gt-react";
import { Link } from "@tanstack/react-router";
import { Container, SectionNumber, SiteShell } from "@/components/site-shell";
import { SectionHeading } from "@/components/section-heading";

export function DocsPage() {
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
  const gt = useGT();
  return (
    <section className="border-b border-border">
      <Container className="py-20 sm:py-28">
        <SectionNumber n="00" label={gt("Docs")} />
        <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.03] tracking-tight text-foreground sm:text-6xl">
          <T>How the pipeline actually works.</T>
        </h1>
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
          <T>
            This is an early set of docs: CLI usage, pipeline stages, execution providers, and the
            model manifest. A full reference lands with v1.
          </T>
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
  const gt = useGT();
  return (
    <section id="quickstart" className="border-b border-border bg-surface/40">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow={<SectionNumber n="01" label={gt("CLI quickstart")} />}
          title={gt("The CLI runs the same pipeline the desktop app runs.")}
          lead={gt(
            "No separate headless engine, no feature gap: same stages, same models, scriptable for batch localization or CI. Included on every tier, Free included.",
          )}
        />
        <div className="mt-10 space-y-4">
          <Pre>{`trackdub dub --media ./video.mp4 --target-language es`}</Pre>
          <Pre>{`trackdub dub --media ./video.mp4 --target-language de \\
  --model asr:whisper-small --model tts:kokoro-onnx`}</Pre>
          <Pre>{`trackdub dub --preset my-preset --input-dir ./videos`}</Pre>
        </div>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <T>
            Re-running the same project skips already-completed stages; only what changed reruns.
          </T>
        </p>
      </Container>
    </section>
  );
}

function Stages() {
  const gt = useGT();
  const stages = [
    [
      "01",
      gt("Ingest", { $context: "Video dubbing pipeline stage" }),
      gt("Probe the container, extract audio, detect scenes and speech."),
    ],
    [
      "02",
      gt("Transcribe", { $context: "Video dubbing pipeline stage" }),
      gt("Source-language ASR with word-level timestamps."),
    ],
    [
      "03",
      gt("Translate", { $context: "Video dubbing pipeline stage" }),
      gt("Per-line MT against an editable target script and glossary."),
    ],
    [
      "04",
      gt("Diarize", { $context: "Video dubbing pipeline stage" }),
      gt("Cluster speakers, attach a voice reference to each."),
    ],
    [
      "05",
      gt("Voice", { $context: "Video dubbing pipeline stage" }),
      gt("Per-speaker zero-shot TTS. Any single line can regenerate on its own."),
    ],
    [
      "06",
      gt("Mix", { $context: "Video dubbing pipeline stage" }),
      gt("Align to source timing, duck under preserved music/SFX, mux the export."),
    ],
  ];
  return (
    <section className="border-b border-border">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow={<SectionNumber n="02" label={gt("Pipeline stages")} />}
          title={gt("Six stages. Each one a real, inspectable artifact.")}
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
          <T>
            Full interactive walkthrough on the{" "}
            <a href="/#pipeline" className="text-foreground hover:text-accent">
              homepage
            </a>
            .
          </T>
        </p>
      </Container>
    </section>
  );
}

function Providers() {
  const gt = useGT();
  const providers: [string, string, string][] = [
    ["TensorRT RTX", "Windows · RTX 30/40/50", gt("Auto-selected on supported GPUs.")],
    [
      "DirectML",
      gt("Windows · any DX12 GPU"),
      gt("Broadest Windows GPU coverage, incl. Intel Arc, AMD Radeon."),
    ],
    ["CUDA", "Windows / Linux · NVIDIA", gt("Used on non-RTX NVIDIA cards.")],
    ["CoreML", "macOS · Apple Silicon", gt("Neural Engine + GPU, auto-selected on M-series.")],
    [
      "CPU (ONNX Runtime)",
      gt("All platforms"),
      gt("Always available. No GPU required to complete a project."),
    ],
  ];
  return (
    <section className="border-b border-border bg-surface/40">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow={<SectionNumber n="03" label={gt("Execution providers")} />}
          title={gt("Fallback is per-stage, not per-project.")}
          lead={gt(
            "A missing provider on one stage doesn't disable the rest of the pipeline; each stage picks the fastest provider your hardware supports and falls back on its own.",
          )}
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
  const gt = useGT();
  return (
    <section id="manifest" className="border-b border-border">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow={<SectionNumber n="04" label={gt("Model manifest")} />}
          title={gt("Every bundled model, declared, not implied.")}
          lead={
            <T>
              <code className="rounded-sm bg-surface px-1.5 py-0.5 font-mono text-[14px]">
                <Var>bundled-models.manifest.json</Var>
              </code>{" "}
              lists every model Trackdub ships: task, license, whether commercial use is allowed,
              and a checksum. No research-only or non-commercial-only checkpoint ships in any tier.
            </T>
          }
        />
        <div className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            "VAD",
            "ASR",
            gt("Diarization"),
            gt("Translation"),
            "TTS",
            gt("Source separation"),
            gt("Forced alignment"),
            gt("Lip sync"),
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
  const gt = useGT();
  return (
    <section className="border-b border-border bg-surface">
      <Container className="py-20 text-center sm:py-28">
        <SectionNumber n="05" label={gt("More")} />
        <p className="mx-auto mt-6 max-w-2xl font-serif text-3xl leading-[1.15] tracking-tight text-foreground sm:text-4xl">
          <T>Full API and SDK reference lands with v1.</T>
        </p>
        <p className="mx-auto mt-6 max-w-xl text-[16px] leading-relaxed text-muted-foreground">
          <T>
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
              <Var>hello@trackdub.com</Var>
            </a>{" "}
            and we'll loop you in as it ships.
          </T>
        </p>
      </Container>
    </section>
  );
}
