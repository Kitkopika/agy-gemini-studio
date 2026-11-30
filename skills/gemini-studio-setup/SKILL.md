---
name: gemini-studio-setup
description: Configure, inject, remove, or troubleshoot Gemini Studio (agy-gemini-studio) UI customization, Astral themes, Chibi Gemini-chan mascot, Effort Slider, and Periodic Table selector in Antigravity.
---

# Gemini Studio Setup

Use this skill when setting up Gemini Studio, enabling Antigravity's local CDP debugging port, changing palettes, or removing injected styles.

## Quick Commands

Run from `C:\Users\minis\.gemini\config\plugins\agy-gemini-studio`:

- Inject once into running Antigravity windows:
  `node src/inject.js --once`
- Inject and stay attached (watch mode):
  `node src/inject.js --watch`
- Remove all injected UI customizations cleanly:
  `node src/remove.js`
- Verify plugin files and tests:
  `npm test`

## Enabling CDP Debug Port on Windows

Antigravity hides its local debugging port unless started with `--remote-debugging-port=0`.

1. Open the **Gemini Studio** sidecar panel (`Tools` tab -> **Relaunch with Debug Port**) to patch desktop launchers and relaunch automatically, OR
2. Launch Antigravity directly with `--remote-debugging-port=0`.

## Configuration Reference

Config is stored in `~/.gemini/antigravity/claude-style.json` (read safely via `src/cdp.js`):

- `palette`: `'astral-dark'` (default), `'astral-light'`, `'obsidian-dark'`, `'paper-light'`, or `'host'`
- `mascot`: `'gemini-chan'` (default), `'off'`
- `geminiLoader`: `true` (chibi Gemini-chan loader icon) or `false`
- `effortSliderStyle`: `'astral'` (default), `'matrix'`, or `'off'`
- `homeRipple`: `false` (default) or `true`
- `language`: `'en'` (default), `'zh-CN'`, `'zh-TW'`, `'yue'`, `'ja'`
