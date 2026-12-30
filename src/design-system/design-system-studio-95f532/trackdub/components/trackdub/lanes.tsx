import { type HTMLAttributes, type Ref } from "react";
import { FileText, Languages, Mic, SlidersHorizontal, type LucideIcon } from "lucide-react";

import {
  LANES,
  LANE_STATES,
  type LaneName,
  type LaneState,
  type LaneStates,
} from "../../lib/lanes";
import { cn } from "../../lib/utils";

const LANE_ICONS: Record<LaneName, LucideIcon> = {
  Transcript: FileText,
  Translation: Languages,
  Voice: Mic,
  Mix: SlidersHorizontal,
};

function stateAt(states: LaneStates, index: number): LaneState {
  return states[index] ?? "waiting";
}

/** Four bars side by side, optionally with small labels beneath. */
export interface LaneStripProps extends HTMLAttributes<HTMLUListElement> {
  states: LaneStates;
  labels?: boolean;
  ref?: Ref<HTMLUListElement>;
}
export function LaneStrip({ states, labels = false, className, ref, ...props }: LaneStripProps) {
  return (
    <ul {...props} ref={ref} className={cn("grid grid-cols-4 gap-inline", className)}>
      {LANES.map((lane, i) => {
        const state = stateAt(states, i);
        return (
          <li key={lane} className="min-w-0">
            <div className={cn("lane-bar", LANE_STATES[state].barClass)} />
            {labels ? (
              <p
                className={cn(
                  "type-label-sm mt-stack truncate",
                  state === "fix" ? "text-attention" : "text-muted-foreground",
                )}
              >
                {lane}
              </p>
            ) : null}
            <span className="sr-only">
              {labels ? "" : `${lane}: `}
              {LANE_STATES[state].word}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** One row per lane: icon, lane name, bar, state in words. Rows become buttons when onLanePress is set. */
export interface LaneSheetProps extends HTMLAttributes<HTMLUListElement> {
  states: LaneStates;
  onLanePress?: (index: number) => void;
  ref?: Ref<HTMLUListElement>;
}
export function LaneSheet({ states, onLanePress, className, ref, ...props }: LaneSheetProps) {
  return (
    <ul {...props} ref={ref} className={cn("divide-y divide-border", className)}>
      {LANES.map((lane, i) => {
        const state = stateAt(states, i);
        const fix = state === "fix";
        const Icon = LANE_ICONS[lane];
        const row = (
          <>
            <Icon
              aria-hidden="true"
              className={cn("size-icon shrink-0", fix ? "text-attention" : "text-muted-foreground")}
            />
            <span className="type-label w-lane-label shrink-0 text-left">{lane}</span>
            <span className={cn("lane-bar min-w-0 flex-1", LANE_STATES[state].barClass)} />
            <span
              className={cn(
                "w-lane-state shrink-0 text-right text-(length:--text-secondary)",
                fix ? "font-semibold text-attention" : "text-muted-foreground",
              )}
            >
              {LANE_STATES[state].word}
            </span>
          </>
        );
        const rowClass = "flex min-h-target w-full items-center gap-item px-inset py-stack";
        return (
          <li key={lane}>
            {onLanePress ? (
              <button
                type="button"
                onClick={() => onLanePress(i)}
                className={cn(
                  rowClass,
                  "cursor-pointer transition-colors duration-(--tempo-press) ease-td hover:bg-secondary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                )}
              >
                {row}
              </button>
            ) : (
              <div className={rowClass}>{row}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
