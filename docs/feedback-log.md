# Feedback log

Every numbered point from the reviews, and the release that did it. The releases themselves are in [roadmap.md](../roadmap.md).

| # | Asked for | Done |
| --- | --- | --- |
| 1 | Move Flagwright onto the suite's shared shell (`@eurth/style`): header, footer and Deluminator. (First done with the suite's tokens and `eu-` classes throughout the tool as well; undone by point 13.) | 0.2.0 |
| 2 | Nothing stored: no localStorage; the theme lasts for the visit; "Saved on this device" gives way to the nation profile file. | 0.2.0 |
| 3 | A flag lives in its link's query string, versioned (`?s=1.…`, `?f=1.…`); old `#s=` and `#f=` links keep opening the same flag. | 0.2.0 |
| 4 | The suite's share dialog, opened by Flagwright's own Share button; the suite's picture sizes among the downloads. | 0.2.0 |
| 5 | Start page title in the suite's pattern; structured data from the suite's builders; a unique description on every page. | 0.2.0 |
| 6 | A signature touch and an easter egg of Flagwright's own; "Nice." on the sliders. | 0.2.0 |
| 7 | The suite's checks: `standardSuites`, axe, the smoke test in real Chrome. (Axe first ran at WCAG 2.2 AAA with 44px targets; see point 14.) | 0.2.0 |
| 8 | Safari can't make WebP and saved a PNG named `.webp`: name a picture for what the browser made, and say so. | 0.2.0 |
| 9 | Random warns before it throws work away: red when pointed at, one question on the first roll over a changed flag, none after a yes (`@eurth/style` 1.4.0). | 0.2.0 |
| 10 | Markdown wherever a result has words: Copy Markdown and a Markdown download, in Flagwright's own buttons with Markdown's own mark. | 0.2.0 |
| 11 | line-md icons where something happens or changes: downloads, the mode switch, the design check's mark. Withdrawn inside the tool by point 13: it keeps the Font Awesome icons it had. | 0.2.0 (header and footer only) |
| 12 | Guide, glossary and templates built from the suite's parts for written pages, each with pictures; white labels on eurth-blue, on the sharing image too. The pages went back to their own look with point 13; the five new glossary pictures, the guide's sources and the sharing image stayed. | 0.2.0 (in part) |
| 13 | "Keep it like it is" (Stijn, 16 November 2026, shown the live site beside the restyled branch): Flagwright's own design is kept exactly as it was perfected. The suite provides only the header and the footer; the tool, with its swatch rows, tiles, flag, Save button and written pages, is restored from the live site. | 0.2.0 |
| 14 | Flagwright is held to WCAG 2.2 AA with 24px targets, like Governmint, since it keeps a design of its own. | 0.2.0 |
| 15 | Copying and saving read as two groups: downloads stay in one row and copies in the next, as on the live site, with Markdown added to each. | 0.2.0 |
| 16 | "On all websites, this part of the header needs to become sticky, with the progress bar underneath. Remember: we're promoting Eurth here." (Stijn, 28 November 2026, of the line with the mark, the tool's name and "by Eurth") | The line pins itself from `@eurth/style` 1.12.0; Flagwright's toolbar, preview and jumps stop under it (`--eu-sticky-top`) |
| 17 | "Can you orchestrate each tool writing its own description?" (Stijn, 2 December 2026, of the About window every tool has from `@eurth/style` 1.15.0) | `about` in `eurth.config.mjs`: two paragraphs in Flagwright's own voice in place of the search description; `keys` lists its undo and redo shortcuts |
| 18 | A typed stripe width of 0.25 went below the slider's 0.5; a typed 60 rays showed in the box while the flag kept 48 (Nosrama, 5 December 2026). The box should keep to the limit, say so, and "full tilt spin" (Nosrama and Stijn). | Every number box keeps to its slider's limits and steps, says what it did, and spins once (not for reduced motion) |
| 19 | The nightly update held `@eurth/style` 1.18.0 back: its new check found Flagwright's tooltips running off a phone's screen (19 December 2026). "Fix both tools" (Stijn, 20 December 2026). | Flagwright's own tooltip rules take the shell's fit (`data-tip-align`, `--eu-tip-room`) and wrap; 1.18.0 is taken with it. |
