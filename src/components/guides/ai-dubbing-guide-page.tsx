import { T, Var, DateTime, Num, useGT, useMessages } from "gt-react";
import { Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import {
  CHECKLIST_URL,
  FAQS,
  MODIFIED,
  PUBLISHED,
  TOC,
} from "@/components/guides/ai-dubbing-guide-data";

export function GuidePage() {
  const gt = useGT();
  const m = useMessages();
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <nav className="mb-10 text-sm" aria-label={gt("Breadcrumb")}>
          <ol className="flex flex-wrap items-center gap-2 text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-foreground">
                Trackdub
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <T>
                <Link to="/guides" className="hover:text-foreground">
                  Guides
                </Link>
              </T>
            </li>
            <li aria-hidden>/</li>
            <li className="text-foreground">
              <T>Dubbing AI</T>
            </li>
          </ol>
        </nav>

        <article className="space-y-10 leading-relaxed">
          <header className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <T>Guide · Dubbing AI</T>
            </p>
            <h1 className="font-serif text-4xl md:text-5xl leading-[1.05]">
              <T>Dubbing AI in 2026: a practical guide to local-first AI video dubbing</T>
            </h1>
            <p className="text-lg text-muted-foreground">
              <T>
                Everything that happens between a source clip and a finished dub — how modern AI
                video dubbing works stage by stage, what breaks, and why serious teams are moving AI
                dubbing software off cloud services and onto local workstations.
              </T>
            </p>
            <p className="text-xs text-muted-foreground">
              <T>
                Published <DateTime options={{ timeZone: "UTC" }}>{new Date(PUBLISHED)}</DateTime> ·
                Updated <DateTime options={{ timeZone: "UTC" }}>{new Date(MODIFIED)}</DateTime> · 12
                min read
              </T>
            </p>
          </header>

          <nav
            aria-label={gt("On this page")}
            className="rounded-md border border-border bg-muted/20 p-5 md:p-6"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <T>On this page</T>
            </p>
            <ol className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {TOC.map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-foreground hover:text-accent underline-offset-4 hover:underline"
                  >
                    <span className="mr-2 font-mono text-[11px] text-muted-foreground">
                      <Num options={{ minimumIntegerDigits: 2 }}>{i + 1}</Num>
                    </span>
                    {m(item.label)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <section id="what-is-dubbing-ai" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl">
              <T>What is dubbing AI?</T>
            </h2>
            <p>
              <T>
                Dubbing AI is a chain of models, not a single one. A source video is transcribed,
                translated, cut into speaker turns, revoiced with synthesized speech, and mixed back
                against the original music and effects. AI video dubbing tools stitch these stages
                into one pipeline; the quality of the finished dub is the quality of the weakest
                link. Every stage has its own failure modes — mistranscribed names, off-tone
                translations, the wrong speaker on a line, a TTS take that overruns the shot.
              </T>
            </p>
            <p>
              <T>
                Searchers call this stack many names: AI dubbing, AI video dubbing, AI voice
                dubbing, or simply “dub a video with AI.” Under every label, the same six-stage
                pipeline does the work. What changes between tools is how much of that pipeline you
                can inspect, edit, and re-run without starting over.
              </T>
            </p>
          </section>

          <section id="six-stages" className="scroll-mt-24 space-y-6">
            <h2 className="font-serif text-2xl">
              <T>How AI video dubbing works: the six stages</T>
            </h2>
            <p>
              <T>
                Treat each stage as a contract with clear inputs and outputs. When something sounds
                wrong in the final mix, the fix almost always lives in one of these six places — not
                in “regenerate everything.”
              </T>
            </p>

            <div className="space-y-5">
              <Stage
                n="01"
                title={gt("Ingest", { $context: "Video dubbing pipeline stage" })}
                body={gt(
                  "Demux the source, normalize sample rate, keep the original picture untouched. Good ingest preserves stems and timing metadata so later stages don't invent sync problems. Failures here look like dropped channels, wrong frame rates, or exports that drift from the timeline.",
                )}
              />
              <Stage
                n="02"
                title={gt("AI transcription (ASR)")}
                body={gt(
                  "Turn source speech into timestamped text. This is where names, jargon, accents, and overlapping speech get mangled. Catch errors here: a wrong proper noun will poison translation and TTS. Editable transcripts with per-line timing beat opaque “confidence scores” you can't act on.",
                )}
              />
              <Stage
                n="03"
                title={gt("AI translation")}
                body={gt(
                  "Convert the transcript into the target language with context — idioms, register, on-screen text, brand glossary. Word-for-word MT produces stiff dubs. The tools that win let you lock terminology, rewrite a line for length, and regenerate only that line's voice.",
                )}
              />
              <Stage
                n="04"
                title={gt("Diarization & speaker assignment")}
                body={gt(
                  "Group turns by speaker so the right voice reads the right lines. Panels, interviews, and overlapping dialogue are the hard cases. If speaker maps aren't editable, one mis-assign forces a full re-dub. Local workstations should show the map and let you split, merge, or reassign turns.",
                )}
              />
              <Stage
                n="05"
                title={gt("AI voice dubbing (TTS)")}
                body={gt(
                  "Synthesize each line in a voice that fits the speaker and the timing budget of the shot. Prosody, pace, and identity matter more than raw clarity. Professional workflows regenerate a single take without invalidating neighboring lines or the mix.",
                )}
              />
              <Stage
                n="06"
                title={gt("Mix & preview")}
                body={gt(
                  "Duck the original dialogue, keep music and effects, and render a preview you can actually judge. Stem-aware mix is the difference between a demo and a deliverable. Export muxed video, stems, or captions from the same project state.",
                )}
              />
            </div>
          </section>

          <section id="cloud-vs-local" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl">
              <T>Cloud AI dubbing software vs. local-first workstations</T>
            </h2>
            <p>
              <T>
                Cloud AI dubbing services are convenient for one-off clips. For real work — a
                series, a client backlog, footage under NDA — the tradeoffs against a local AI
                dubbing tool add up quickly.
              </T>
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-border">
                <thead>
                  <tr className="bg-muted/40 text-left">
                    <th className="p-3 border-b border-border">
                      <T>Concern</T>
                    </th>
                    <th className="p-3 border-b border-border">
                      <T>Cloud AI dubbing service</T>
                    </th>
                    <th className="p-3 border-b border-border">
                      <T>Local AI dubbing workstation</T>
                    </th>
                  </tr>
                </thead>
                <tbody className="align-top">
                  <tr>
                    <td className="p-3 border-b border-border">
                      <T>Control</T>
                    </td>
                    <td className="p-3 border-b border-border">
                      <T>One button, opaque pipeline</T>
                    </td>
                    <td className="p-3 border-b border-border">
                      <T>Every stage inspectable and re-runnable</T>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border-b border-border">
                      <T>Fixing one line</T>
                    </td>
                    <td className="p-3 border-b border-border">
                      <T>Usually re-runs everything</T>
                    </td>
                    <td className="p-3 border-b border-border">
                      <T>Regenerate that line, keep the rest</T>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border-b border-border">
                      <T>Cost model</T>
                    </td>
                    <td className="p-3 border-b border-border">
                      <T>Per-minute, forever</T>
                    </td>
                    <td className="p-3 border-b border-border">
                      <T>One-time license, unlimited local runs</T>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border-b border-border">
                      <T>Data</T>
                    </td>
                    <td className="p-3 border-b border-border">
                      <T>Media uploaded to a third party</T>
                    </td>
                    <td className="p-3 border-b border-border">
                      <T>Stays on your machine unless you opt in</T>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3">
                      <T>Reliability</T>
                    </td>
                    <td className="p-3">
                      <T>Fails whole jobs on transient errors</T>
                    </td>
                    <td className="p-3">
                      <T>Resumable jobs, typed failure classes</T>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              <T>
                Modern consumer GPUs run the entire dubbing AI stack fast enough for production.
                DirectML and TensorRT RTX push ASR and AI voice dubbing well past real-time on a
                mid-range card; CPU fallback keeps the pipeline usable on laptops. Once inference
                lives on your hardware, sovereignty, cost, and iteration speed change at once.
              </T>
            </p>
          </section>

          <section id="buyer-criteria" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl">
              <T>What to look for in an AI dubbing tool</T>
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <T>Every stage is editable, not just the final output.</T>
              </li>
              <li>
                <T>Fixing one line doesn't invalidate the rest of the project.</T>
              </li>
              <li>
                <T>Jobs are resumable after crashes, OOMs, or cancellations.</T>
              </li>
              <li>
                <T>Errors name the stage and the cause, not a generic “failed”.</T>
              </li>
              <li>
                <T>
                  Local acceleration is real — DirectML, TensorRT RTX, or equivalent — with an
                  honest CPU fallback.
                </T>
              </li>
              <li>
                <T>Stems (vocals, music, effects) can be separated and re-mixed.</T>
              </li>
              <li>
                <T>
                  Pricing matches the work: free evaluation without a card, then a clear path to
                  unlimited local use. Trackdub's Free tier is watermarked and capped at five
                  minutes; Pro is $149 one-time with no per-minute billing.
                </T>
              </li>
            </ul>
          </section>

          <section id="limitations" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl">
              <T>Honest limitations</T>
            </h2>
            <p>
              <T>
                No AI dubbing tool is magic. Overlapping speech, heavy accents, on-screen text that
                contradicts the spoken line, and music-bed bleed still need human judgment. Lip-sync
                regeneration is a separate problem from audio dubbing: some cloud products lead
                there today; Trackdub prioritizes inspectable audio stages and treats lip sync as a
                future pipeline stage, not a hidden rewrite of your picture.
              </T>
            </p>
            <p>
              <T>
                If your deliverable is a talking-head with perfect mouth match in twenty languages
                by tomorrow morning, a lip-sync-first cloud stack may be the right first pass. If
                your deliverable is a season under NDA with glossary control and per-line fixes,
                local-first audio dubbing is the durable workstation.
              </T>
            </p>
          </section>

          <section id="when-to-use-what" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl">
              <T>When to use what</T>
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <T>
                  <strong>Cloud end-to-end dubbing</strong> (tools in the Rask / HeyGen / similar
                  lane): fast one-offs, social clips, demos where upload risk is acceptable.
                </T>
              </li>
              <li>
                <T>
                  <strong>Voice-first APIs</strong> (ElevenLabs and peers): custom pipelines when
                  you already own ASR/translation and only need TTS.
                </T>
              </li>
              <li>
                <T>
                  <strong>Editor suites with light dubbing</strong> (Descript-style): short form
                  inside an existing edit bay, not a localization factory.
                </T>
              </li>
              <li>
                <T>
                  <strong>Local-first workstations</strong> (Trackdub): serial volume, privacy,
                  stage edits, resumable jobs, and predictable cost after a one-time license.
                </T>
              </li>
            </ul>
            <p className="text-sm text-muted-foreground">
              <T>
                Categories blur. Evaluate on your own footage, not vendor demos — especially names,
                multi-speaker turns, and music beds.
              </T>
            </p>
          </section>

          <section id="trackdub-workflow" className="scroll-mt-24 space-y-3">
            <h2 className="font-serif text-2xl">
              <T>How to dub a video with AI in Trackdub</T>
            </h2>
            <p>
              <T>
                Trackdub is a desktop workstation built around this philosophy: dubbing AI as a
                pipeline you drive, not a service you submit to. Drop in a clip, pick a target
                language, and Trackdub runs ingest, ASR, translation, diarization, AI voice dubbing,
                and mix as separate, inspectable stages. Fix one line, reassign a speaker, swap a
                voice — the rest of the project stays intact. Media stays local unless you
                explicitly opt a stage into a cloud model.
              </T>
            </p>
            <p>
              <Link to="/" className="underline underline-offset-4">
                <T>See the full workflow on the Trackdub homepage →</T>
              </Link>
              {" · "}
              <Link to="/pricing" className="underline underline-offset-4">
                <T>Pricing</T>
              </Link>
              {" · "}
              {/* Plain anchor: /docs is served by the docs-proxy Worker, so this must
                  be a full document navigation, not a client-side route change. */}
              <a href="/docs" className="underline underline-offset-4">
                <T>Docs</T>
              </a>
            </p>
          </section>

          <section
            id="checklist"
            className="scroll-mt-24 space-y-4 rounded-md border border-border bg-muted/30 p-6 md:p-8"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <T>Free download · PDF · 2 pages</T>
            </p>
            <h2 className="font-serif text-2xl">
              <T>Local-First Dubbing Workflow Checklist</T>
            </h2>
            <p>
              <T>
                A printable, stage-by-stage checklist for shipping AI-dubbed video without giving up
                control. Eight sections covering ingest, ASR, translation, diarization, TTS, mix,
                reliability, and privacy — every item is a concrete thing to verify before you call
                a pipeline production-ready.
              </T>
            </p>
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              <li>
                <T>Audit an existing dubbing AI pipeline against a fixed spec.</T>
              </li>
              <li>
                <T>Spec a new local AI dubbing workflow from scratch.</T>
              </li>
              <li>
                <T>Free to share and adapt with attribution.</T>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={CHECKLIST_URL}
                download
                type="application/pdf"
                aria-label={gt(
                  "Download the Local-First Dubbing Workflow Checklist (PDF, 2 pages)",
                )}
                className="inline-flex items-center gap-2 rounded-md border border-foreground bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90"
              >
                <T>Download the checklist (PDF)</T>
              </a>
              <a
                href={CHECKLIST_URL}
                target="_blank"
                rel="noopener"
                type="application/pdf"
                aria-label={gt("Preview the checklist PDF in a new tab")}
                className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-muted/50"
              >
                <T>Preview in browser →</T>
              </a>
            </div>
            <p className="text-xs text-muted-foreground">
              <T>
                Linking to this checklist? Point to{" "}
                <code className="text-foreground">
                  <Var>trackdub.com/guides/ai-dubbing-guide#checklist</Var>
                </code>
                .
              </T>
            </p>
          </section>

          <section className="space-y-4 scroll-mt-24" id="faq">
            <h2 className="font-serif text-2xl">
              <T>Dubbing AI FAQ</T>
            </h2>
            <div className="divide-y divide-border border-t border-b border-border">
              {FAQS.map(({ q, a }) => (
                <details key={q} className="group py-4">
                  <summary className="cursor-pointer list-none font-medium flex items-start justify-between gap-4">
                    <span>{m(q)}</span>
                    <span
                      aria-hidden
                      className="text-muted-foreground transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-muted-foreground">{m(a)}</p>
                </details>
              ))}
            </div>
          </section>
        </article>
      </div>
    </SiteShell>
  );
}

function Stage({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="border-t border-border pt-4">
      <h3 className="font-serif text-xl text-foreground">
        <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
          {n}
        </span>
        {title}
      </h3>
      <p className="mt-2 text-[15px] text-muted-foreground">{body}</p>
    </div>
  );
}
