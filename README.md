# Gemini Studio (`agy-gemini-studio`)

An Antigravity-native UI, productivity, and companion plugin inspired by `eosglyph/agy-claude-studio`, tailored for Antigravity with an Astral Periwinkle design system and **Chibi Gemini-chan** companion mascot.

## Features

- **Astral Themes**: Verified WCAG AA palettes (`Astral Dark`, `Astral Light`, `Obsidian Dark`, `Paper Light`, and `Host Default`).
- **Chibi Gemini-chan Companion**: Interactive composer mascot and loading indicator with state-driven poses (`idle`, `thinking`, `typing`, `happy`, `error`, `sleeping`) plus poke, tickle, and drag reactions.
- **Gemini 4 Periodic Table Model Selector**: Element-inspired model browser and quick Orchestrator toggle.
- **Astral Effort Stepper**: Tactile reasoning-effort slider popover with keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`, `Escape`).
- **Live Context & Token HUD**: Asymmetric home summary + 26-week activity heatmap, per-turn token breakdown, and remaining quota telemetry.
- **Pinned Sidecar Dock & Mobile Push**: Persistent 3-column dock, custom script runner, and zero-token Stop Hook notifications (Telegram, ntfy, Bark, Feishu, DingTalk, WeCom, ServerChan, Webhook).

## Quick Start

1. Relaunch Antigravity with `--remote-debugging-port=0` (or click **Relaunch with Debug Port** in the Gemini Studio sidecar).
2. Inject or run tests:
   ```powershell
   npm test
   node src/inject.js --once
   ```
3. To revert all injected host modifications:
   ```powershell
   node src/remove.js
   ```
