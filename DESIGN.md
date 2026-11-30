# Design Direction: Gemini Studio (`agy-gemini-studio`)

Design Read: Reading this as an Antigravity desktop UI customization plugin and sidecar control panel for developers, in an Astral Studio editorial-tool style, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## 1. Visual Identity & Purpose Decisions (R-31)

- **Why these palettes (R-01, R-29, R-34):**
  - **Astral Dark (default):** Deep space-ink (`#11131a`) with slate cards (`#181b24`) and one deliberate Astral Periwinkle accent (`#7b8cff` text/highlight, `#4e5ee6` solid button fill) echoes Antigravity and Gemini-chan's dark indigo + periwinkle identity without resorting to generic purple-black neon or full-page gradients.
  - **Astral Light:** Cool starlight paper (`#f7f8fc`) with pure white cards (`#ffffff`) and deep indigo accent (`#4353d9`) preserves crisp readability in bright environments.
  - **Obsidian Dark / Paper Light / Host:** Neutral slate, warm paper, and host-following options give users control without Claude terracotta branding.
  - Every foreground/background pair is verified >= 4.5:1 for normal text and >= 3:1 for large text/controls via `contrast-check.py` (R-25).
- **Why this layout & hierarchy (R-05, R-14, C-3):**
  - **Home panel:** Leads with one primary metric (total tokens and active days) alongside compact secondary counts and the daily activity heatmap, replacing the uniform 6-card grid and removing gimmicky book-count comparisons.
  - **Sidecar (`Chat | Tools | Settings`):** Organizes live workspace context, local script execution, and grouped settings cleanly with zero decorative capsule-pill stacks or pulsing status dots.
  - **Model picker & Effort control:** Uses crisp 6px segmented tabs, tabular numbers, and a 4-stop Astral stepper track (`Low / Medium / High / XHigh`) instead of pill-badge clutter or nebula-gradient glow sliders.
- **Why Chibi Gemini-chan (R-22, R-23):**
  - Replaces Clawd with an original chibi Gemini-chan companion derived directly from the user's character sheet and crying-meme references (periwinkle-to-pink hair, cat ears/tail, magenta/gold heterochromia, 4-point Gemini star pins, dark indigo star outfit), reacting to real assistant states (idle, thinking, typing, happy, error, sleeping, poke, tickle, drag).
- **Why motion & glass limits (R-10, R-19):**
  - `MOTION 1` outside the opt-in companion mascot: subtle hover/focus transitions and clean popover entry, disabled under `prefers-reduced-motion: reduce`.
  - Frosted glass (`backdrop-filter`) is capped at floating overlays only (periodic drawer and effort popover), leaving the sidebar, main canvas, and sidecar solid for hierarchy.
