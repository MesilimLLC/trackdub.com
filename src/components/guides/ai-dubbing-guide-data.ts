export const PUBLISHED = "2026-07-01";
export const MODIFIED = "2026-07-27";
export const URL = "https://trackdub.com/guides/ai-dubbing-guide";
export const OG_IMAGE = "https://trackdub.com/og-ai-dubbing-guide.png";

export const TOC: { id: string; label: string }[] = [
  { id: "what-is-dubbing-ai", label: "What is dubbing AI?" },
  { id: "six-stages", label: "The six stages" },
  { id: "cloud-vs-local", label: "Cloud vs local-first" },
  { id: "buyer-criteria", label: "What to look for" },
  { id: "limitations", label: "Honest limitations" },
  { id: "when-to-use-what", label: "When to use what" },
  { id: "trackdub-workflow", label: "How Trackdub runs it" },
  { id: "checklist", label: "Workflow checklist" },
  { id: "faq", label: "FAQ" },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What is dubbing AI?",
    a: "Dubbing AI is a chain of models that transcribes source speech, translates it, assigns speakers, generates target-language voices, and mixes them back with the original music and effects. It's a pipeline, not a single model.",
  },
  {
    q: "What is the best AI dubbing software in 2026?",
    a: "The best AI dubbing software depends on the work. Cloud services are fine for one-off social clips. For serial work, NDA footage, or client backlogs, a local-first AI dubbing tool like Trackdub gives you stage-level control, resumable jobs, and no per-minute billing.",
  },
  {
    q: "Can I dub a video with AI locally on my own PC?",
    a: "Yes. A modern consumer GPU with DirectML or TensorRT RTX runs the full AI video dubbing stack — ASR, translation, TTS, and mix — faster than real-time. CPU fallback keeps a laptop usable for shorter jobs.",
  },
  {
    q: "Is AI voice dubbing accurate enough for professional work?",
    a: "Modern AI voice dubbing handles tone, pacing, and speaker identity well, but no model is perfect on names, jargon, or overlapping speech. Professional results come from tools that let you edit the transcript, translation, speaker map, and individual TTS takes without rerunning the whole pipeline.",
  },
  {
    q: "Is there a free AI dubbing tool?",
    a: "Most cloud AI dubbing services offer a limited free tier with watermarks and per-minute caps. Trackdub ships a free desktop tier with a five-minute project limit and a watermark, and a one-time Pro license at $149 for unlimited local use with no watermark.",
  },
  {
    q: "How much does AI dubbing cost?",
    a: "Cloud tools typically bill per minute of output, often forever. Traditional studio dubbing can run tens of dollars per finished minute. Trackdub's Free tier is watermarked and capped at five minutes; Pro is a $149 one-time license with unlimited local runs and no per-minute fee.",
  },
  {
    q: "Does AI dubbing include lip sync?",
    a: "Some cloud products regenerate mouth movements frame by frame. Trackdub focuses on audio dubbing: transcription, translation, speaker-aware TTS, timing, and mix. Lip sync is on the roadmap as an inspectable stage, not a black-box default. If on-camera mouth match is the primary deliverable today, evaluate a lip-sync-first cloud tool alongside a local audio workstation.",
  },
  {
    q: "AI dubbing vs subtitles: which should I use?",
    a: "Subtitles are cheaper and preserve the original performance; they fail when viewers can't or won't read. AI dubbing reaches broader audiences and keeps eyes on the picture, but it needs editable stages for names, tone, and timing. Many teams ship both: a dubbed mix for immersion and captions for accessibility.",
  },
  {
    q: "How many languages does AI video dubbing support?",
    a: "Language coverage depends on the underlying ASR, MT, and TTS models. Trackdub ships with dozens of source and target languages at launch and adds more as upstream models improve.",
  },
  {
    q: "Does local AI dubbing keep my footage private?",
    a: "Yes — that's the point of a local-first workflow. Media, transcripts, and voice prints stay on your machine. Cloud stages are opt-in per project, per stage, and never implicit.",
  },
];

export const CHECKLIST_URL = "/downloads/trackdub-local-first-dubbing-checklist.pdf";
export const CHECKLIST_ABSOLUTE_URL =
  "https://trackdub.com/downloads/trackdub-local-first-dubbing-checklist.pdf";
export const CHECKLIST_ANCHOR_URL = `${URL}#checklist`;

export const TITLE = "Dubbing AI in 2026: A Practical Guide to Local-First AI Video Dubbing";
export const DESCRIPTION =
  "How dubbing AI works stage by stage in 2026 — ASR, translation, diarization, TTS, and mix — plus how local AI video dubbing software compares to cloud services.";
