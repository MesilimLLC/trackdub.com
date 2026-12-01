import { msg } from "gt-react";

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: msg("Does my video get uploaded anywhere?"),
    a: msg(
      "No. Trackdub runs the whole pipeline on your machine by default. Cloud endpoints exist for teams that want them, but they're opt-in per project and per stage, never implicit.",
    ),
  },
  {
    q: msg("What happens to my data if I uninstall?"),
    a: msg(
      "Your projects, source media, and generated output live in folders you chose, so they stay where they are until you delete them. The app data directory (model cache, preferences, and logs) can be removed during uninstall or manually from %LOCALAPPDATA%\\Trackdub.",
    ),
  },
  {
    q: msg("Can I use it commercially?"),
    a: msg(
      "Yes, on every tier, including Free. Free exports carry a small watermark and cap at 5 minutes; Pro removes both. Every bundled model is commercial-safe by manifest, so nothing research-only ever loads.",
    ),
  },
  {
    q: msg("How is the voice cloning handled?"),
    a: msg(
      "Each detected speaker gets one short reference clip you can review or replace. The voicing stage uses that reference: one voice per person, not one 'AI voice' for the whole video. References stay on your disk.",
    ),
  },
  {
    q: msg("What if the ASR gets a word wrong?"),
    a: msg(
      "Fix it in the transcript. The translation for that line invalidates, the voicing for that line queues for a regen, and nothing else rebuilds. Every stage declares its inputs, so edits propagate exactly as far as they need to.",
    ),
  },
  {
    q: msg("Do I need a GPU?"),
    a: msg(
      "No. CPU execution is the portable baseline. Compatible hardware can use TensorRT RTX, CUDA, DirectML, CoreML, MIGraphX, OpenVINO, or QNN per stage, with automatic fallback when a provider or model combination is unavailable.",
    ),
  },
  {
    q: msg("Can I automate it?"),
    a: msg(
      "Yes. The CLI ships in every tier, Free included. The same pipeline the app runs is scriptable for batch localization, CI, or an on-prem REST worker via the SDK.",
    ),
  },
  {
    q: msg("Can the whole pipeline run offline?"),
    a: msg(
      "Yes. Once the models you selected are downloaded, every bundled stage can run without an internet connection. Hosted translation or voice providers are optional and configured one stage at a time.",
    ),
  },
  {
    q: msg("Can I choose which accelerator Trackdub uses?"),
    a: msg(
      "Yes. Automatic mode selects the best compatible provider per stage, while an execution policy lets you prefer or exclude providers. A stage can fall back without changing the rest of the project.",
    ),
  },
  {
    q: msg("What operating systems are supported?"),
    a: msg(
      "Trackdub targets Windows, macOS, and Linux with the same project format. Available acceleration providers differ by operating system and hardware, but CPU execution remains the portable fallback.",
    ),
  },
  {
    q: msg("Can I use a cloud provider for only one stage?"),
    a: msg(
      "Yes. You can route translation or voice generation to a provider you configure while keeping ingest, transcription, timing, mixing, and the rest of the project local.",
    ),
  },
  {
    q: msg("How are model licenses handled?"),
    a: msg(
      "Every bundled model is declared in the model manifest with its source, checksum, and commercial-use lane. Unknown or research-only licenses are not treated as safe bundled defaults.",
    ),
  },
];
