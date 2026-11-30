---
name: gemini-studio-doctor
description: Diagnose Gemini Studio CDP connection issues, stale injected bundles, missing Chibi Gemini-chan assets, or Stop Hook problems.
---

# Gemini Studio Doctor

Run these checks when Gemini Studio styles, Chibi Gemini-chan, or the right dock do not appear in Antigravity.

## Checklist

1. **Check CDP port**:
   Ensure Antigravity was started with `--remote-debugging-port=0` and check `~/.gemini/antigravity` or Antigravity `DevToolsActivePort`.
2. **Verify bundle build & unit tests**:
   ```powershell
   cd C:\Users\minis\.gemini\config\plugins\agy-gemini-studio
   npm test
   ```
3. **Inspect watcher logs**:
   Read `%TEMP%\ag-claude-style-watch.log` for injection errors or port timeouts.
4. **Reset or revert UI cleanly**:
   Run `node src/remove.js` to strip `#ag-gemini-studio-css` and `window.__agGeminiStudio`, then re-run `node src/inject.js --once`.
