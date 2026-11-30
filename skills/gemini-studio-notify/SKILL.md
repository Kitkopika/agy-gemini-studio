---
name: gemini-studio-notify
description: Configure zero-token Stop Hook mobile push notifications (Telegram, ntfy, Bark, Feishu, DingTalk, WeCom, ServerChan, Webhook) for Antigravity via Gemini Studio.
---

# Gemini Studio Mobile Push

Gemini Studio listens to Antigravity's `Stop` hook via `hooks.json` -> `scripts/notify-stop.mjs` so task completion alerts cost zero model tokens.

## Setup

1. Open the **Gemini Studio** sidecar panel -> `Settings` -> `Mobile Push` (or `Tools` -> `Mobile Push`).
2. Select a notification channel (Telegram Bot, ntfy, Bark, Feishu, DingTalk, WeCom, ServerChan, or Custom Webhook).
3. Enter the required credentials (saved locally to `~/.gemini/antigravity/claude-style/notify.json`, separate from synced config).
4. Click **Send Test** to verify delivery.

## Behavior Controls

- `minDurationSec`: skip notifications for short turns; errors ignore this threshold and alert immediately.
- `onlyFullyIdle`: wait until subagents and background tasks finish before notifying.
- `skipUserCanceled`: suppress alerts when you stop a response manually.
- `includeSummary`: include a brief excerpt of the latest reply.
