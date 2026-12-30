import { createContext, useContext, type HTMLAttributes, type Ref } from "react";
import { cn } from "./lib/utils";

export const EDITORIAL_CHAPTERS = ["paper", "cream", "burgundy", "rust", "ink", "ash"] as const;
export type EditorialChapter = (typeof EDITORIAL_CHAPTERS)[number];
export type SurfaceMode = "booth" | "editorial";
export interface SurfaceSettings {
  mode: SurfaceMode;
  chapter: EditorialChapter;
}
export const DEFAULT_SURFACE: SurfaceSettings = { mode: "booth", chapter: "paper" };
const SurfaceContext = createContext<SurfaceSettings>(DEFAULT_SURFACE);
export function useSurface(): SurfaceSettings {
  return useContext(SurfaceContext);
}
export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  mode?: SurfaceMode;
  chapter?: EditorialChapter;
  ref?: Ref<HTMLDivElement>;
}
/** Scope semantic tokens to a workspace or editorial chapter. React context also follows portals. */
export function Surface({
  mode = "booth",
  chapter = "paper",
  className,
  ref,
  children,
  ...props
}: SurfaceProps) {
  return (
    <SurfaceContext.Provider value={{ mode, chapter }}>
      <div
        {...props}
        ref={ref}
        data-surface={mode}
        data-chapter={chapter}
        className={cn("bg-background text-foreground", className)}
      >
        {children}
      </div>
    </SurfaceContext.Provider>
  );
}
/** Attributes for a portal content element; nested Editorial panes retain their colour recipe. */
export function useSurfaceAttributes() {
  const { mode, chapter } = useSurface();
  return { "data-surface": mode, "data-chapter": chapter } as const;
}
