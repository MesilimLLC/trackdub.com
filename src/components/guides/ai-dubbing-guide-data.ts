import { msg } from "gt-react";

export const PUBLISHED = "2026-07-01";
export const MODIFIED = "2026-07-27";
export const URL = "https://trackdub.com/guides/ai-dubbing-guide";
export const OG_IMAGE = "https://trackdub.com/og-ai-dubbing-guide.png";
// Social-card copy is translated in the loader with the same m() as the title,
// so non-English pages don't show English social previews.
export const SOCIAL_DESCRIPTION = msg(
  "A stage-by-stage guide to dubbing AI — ASR, translation, diarization, TTS, mix — and why local AI dubbing software beats black-box cloud services for serious work.",
);
export const TWITTER_DESCRIPTION = msg(
  "Dubbing AI stage by stage — and why local AI video dubbing software beats black-box cloud pipelines.",
);
export const OG_IMAGE_ALT = msg(
  "Dubbing AI in 2026 — a practical guide to local-first AI video dubbing",
);

export const TOC: { id: string; label: string }[] = [
  { id: "what-is-dubbing-ai", label: msg("What is dubbing AI?") },
  { id: "six-stages", label: msg("The six stages") },
  { id: "cloud-vs-local", label: msg("Cloud vs local-first") },
  { id: "buyer-criteria", label: msg("What to look for") },
  { id: "limitations", label: msg("Honest limitations") },
  { id: "when-to-use-what", label: msg("When to use what") },
  { id: "trackdub-workflow", label: msg("How Trackdub runs it") },
  { id: "checklist", label: msg("Workflow checklist") },
  { id: "faq", label: msg("FAQ") },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: msg("What is dubbing AI?"),
    a: msg(
      "Dubbing AI is a chain of models that transcribes source speech, translates it, assigns speakers, generates target-language voices, and mixes them back with the original music and effects. It's a pipeline, not a single model.",
    ),
  },
  {
    q: msg("What is the best AI dubbing software in 2026?"),
    a: msg(
      "The best AI dubbing software depends on the work. Cloud services are fine for one-off social clips. For serial work, NDA footage, or client backlogs, a local-first AI dubbing tool like Trackdub gives you stage-level control, resumable jobs, and no per-minute billing.",
    ),
  },
  {
    q: msg("Can I dub a video with AI locally on my own PC?"),
    a: msg(
      "Yes. A modern consumer GPU with DirectML or TensorRT RTX runs the full AI video dubbing stack — ASR, translation, TTS, and mix — faster than real-time. CPU fallback keeps a laptop usable for shorter jobs.",
    ),
  },
  {
    q: msg("Is AI voice dubbing accurate enough for professional work?"),
    a: msg(
      "Modern AI voice dubbing handles tone, pacing, and speaker identity well, but no model is perfect on names, jargon, or overlapping speech. Professional results come from tools that let you edit the transcript, translation, speaker map, and individual TTS takes without rerunning the whole pipeline.",
    ),
  },
  {
    q: msg("Is there a free AI dubbing tool?"),
    a: msg(
      "Most cloud AI dubbing services offer a limited free tier with watermarks and per-minute caps. Trackdub ships a free desktop tier with a five-minute project limit and a watermark, and a one-time Pro license at $149 for unlimited local use with no watermark.",
    ),
  },
  {
    q: msg("How much does AI dubbing cost?"),
    a: msg(
      "Cloud tools typically bill per minute of output, often forever. Traditional studio dubbing can run tens of dollars per finished minute. Trackdub's Free tier is watermarked and capped at five minutes; Pro is a $149 one-time license with unlimited local runs and no per-minute fee.",
    ),
  },
  {
    q: msg("Does AI dubbing include lip sync?"),
    a: msg(
      "Some cloud products regenerate mouth movements frame by frame. Trackdub focuses on audio dubbing: transcription, translation, speaker-aware TTS, timing, and mix. Lip sync is on the roadmap as an inspectable stage, not a black-box default. If on-camera mouth match is the primary deliverable today, evaluate a lip-sync-first cloud tool alongside a local audio workstation.",
    ),
  },
  {
    q: msg("AI dubbing vs subtitles: which should I use?"),
    a: msg(
      "Subtitles are cheaper and preserve the original performance; they fail when viewers can't or won't read. AI dubbing reaches broader audiences and keeps eyes on the picture, but it needs editable stages for names, tone, and timing. Many teams ship both: a dubbed mix for immersion and captions for accessibility.",
    ),
  },
  {
    q: msg("How many languages does AI video dubbing support?"),
    a: msg(
      "Language coverage depends on the underlying ASR, MT, and TTS models. Trackdub ships with dozens of source and target languages at launch and adds more as upstream models improve.",
    ),
  },
  {
    q: msg("Does local AI dubbing keep my footage private?"),
    a: msg(
      "Yes — that's the point of a local-first workflow. Media, transcripts, and voice prints stay on your machine. Cloud stages are opt-in per project, per stage, and never implicit.",
    ),
  },
];

export const CHECKLIST_URL = "/downloads/trackdub-local-first-dubbing-checklist.pdf";
export const CHECKLIST_ABSOLUTE_URL =
  "https://trackdub.com/downloads/trackdub-local-first-dubbing-checklist.pdf";
export const CHECKLIST_ANCHOR_URL = `${URL}#checklist`;

export const TITLE = msg("Dubbing AI in 2026: A Practical Guide to Local-First AI Video Dubbing");
export const DESCRIPTION = msg(
  "How dubbing AI works stage by stage in 2026 — ASR, translation, diarization, TTS, and mix — plus how local AI video dubbing software compares to cloud services.",
);
