/** The four lanes of every dub, always in this order. */
export const LANES = ["Transcript", "Translation", "Voice", "Mix"] as const;
export type LaneName = (typeof LANES)[number];

export type LaneState = "done" | "fix" | "ready" | "waiting";

/** Every state is given in words as well as colour. */
export const LANE_STATES: Record<LaneState, { word: string; barClass: string }> = {
  done: { word: "Done", barClass: "bg-lane-done" },
  fix: { word: "Needs you", barClass: "bg-lane-fix" },
  ready: { word: "Ready", barClass: "bg-lane-ready" },
  waiting: { word: "Waiting", barClass: "bg-lane-waiting" },
};

export type LaneStates = readonly [LaneState, LaneState, LaneState, LaneState];

const CYCLE: readonly LaneState[] = ["done", "fix", "ready", "waiting"];

export function nextLaneState(state: LaneState): LaneState {
  return CYCLE[(CYCLE.indexOf(state) + 1) % CYCLE.length] ?? "done";
}

/** One short sentence naming what needs the person, or null when nothing does. */
export function needsYouSentence(states: LaneStates): string | null {
  const names = LANES.filter((_, i) => states[i] === "fix");
  if (names.length === 0) return null;
  if (names.length === 1) return `${names[0]} needs you.`;
  const last = names[names.length - 1];
  const list = `${names.slice(0, -1).join(", ")} and ${last}`;
  return `${list.charAt(0)}${list.slice(1).replace(/(?<=, |and )[A-Z]/g, (c) => c.toLowerCase())} need you.`;
}
