# Restore Previous Cream-to-Deep-Red Chapter Panes

Restore the site's previous Autumn Harvest chapter styling (the look immediately before the dark-only oxblood theme was applied) so the top pane returns to warm creamy white and scrolling moves through the darker burgundy, rust, warm cream, and charred-ink panes.

## What will change

- **Top pane and page shell**: Return to the warm creamy white (`#f5ede0`) background with dark charred-ink text and warm amber accents across the header, hero, pipeline intro, footer, and subpages.
- **Scrolling chapter panes**: Restore the distinct per-section chapter palettes as you scroll:
  - Warm creamy white paper: `#top`, `#pipeline`, `#architecture`
  - Charred ink: `#walkthrough`, `#performance`, `#faq`
  - Deep burgundy wine: `#resume`, `#privacy`
  - Warm gold-tinted cream: `#control`, `#pricing`
  - Dark rust: `#requirements`
- **Buttons and hero accents**: Restore the burgundy/rust/cream primary and outline button styling and the burgundy `01` numeral and rust eyebrow in the pipeline section.
- **Loading screen**: Return the boot splash to the matching warm cream background with dark ink text and warm rust/amber accents.

## What stays unchanged

- Your newly uploaded transparent Dub loop logo and browser icons remain in place across the header, footer, loading screen, and browser tab.
- All page copy, interactive demos, waitlist form, pricing, SEO metadata, and navigation stay as they are.

## Design system note

Because the attached Design System Studio library uses a dark-only oxblood palette, restoring the creamy white top pane and multi-chapter burgundy/rust/ink colors intentionally overrides its theme in the app stylesheet. The library files themselves will not be edited. If you later want to disconnect Design System Studio completely, you can remove it from Project Settings -> Project -> Design system.

## Technical details

- `src/styles.css`: Replace the Design System Studio stylesheet import with `tw-animate-css` and restore the pre-`f9fa2ad` `@theme inline`, `:root` Autumn Harvest tokens (`--paper`, `--paper-2`, `--ink-raw`, `--ash`, `--burgundy`, `--rust`, `--amber`, `--gold`, `--cream`), `band-dark` text token, `.chapter-*` token recipes, and section ID assignments.
- `src/components/home/home-page.tsx`: Restore `InkButton`'s burgundy/rust/cream classes (removing the Design System Studio `Button` import) and restore `text-[var(--burgundy)]` on the `01` numeral and `text-[var(--rust)]` on the `The pipeline` eyebrow.
- `src/components/root-layout.tsx`: Restore the cream `bootSplashCss` colors and `@/components/ui/sonner` `Toaster` import.
- `src/routes/__root.tsx`: Remove the unused Barlow Condensed Google Fonts `<link>` while preserving the current transparent Dub loop favicon links.
- `AGENTS.md`: Update the theme rule to note the restored Autumn Harvest chapter palette as an explicit user override.
- Verification: Check desktop and mobile screenshots of the top creamy white pane and scrolled burgundy/rust/ink panes, confirm logo legibility on the cream header/footer, verify `/pricing` and `/privacy`, and confirm build and tests pass.
