import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

test('plugin manifests and package scripts are valid and branded for agy-gemini-studio', () => {
  const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
  const manifest = JSON.parse(readFileSync(join(ROOT, 'plugin.json'), 'utf8'));
  const sidecar = JSON.parse(readFileSync(join(ROOT, 'sidecars/studio/sidecar.json'), 'utf8'));
  const mcp = JSON.parse(readFileSync(join(ROOT, 'mcp_config.json'), 'utf8'));
  const hooks = JSON.parse(readFileSync(join(ROOT, 'hooks.json'), 'utf8'));

  assert.equal(pkg.name, 'agy-gemini-studio');
  assert.equal(manifest.name, 'agy-gemini-studio');
  assert.equal(manifest.displayName, 'Gemini Studio');
  assert.equal(sidecar.display_name, 'Gemini Studio');
  assert.equal(sidecar.ui_config?.views?.[0]?.title, 'Gemini Studio');
  assert.ok(mcp.mcpServers['agy-gemini-studio-host']);
  assert.ok(Array.isArray(hooks['gemini-studio-notify']?.Stop) && hooks['gemini-studio-notify'].Stop.length > 0);
  assert.ok(existsSync(join(ROOT, manifest.logo)));
});

test('cdp defaults and bundle inject/remove target Gemini Studio and Astral theme', () => {
  const cdp = require(join(ROOT, 'src/cdp.js'));
  assert.equal(cdp.STYLE_ID, 'ag-gemini-studio-css');
  assert.equal(cdp.DEFAULT_CONFIG.language, 'en');
  assert.equal(cdp.DEFAULT_CONFIG.palette, 'host');
  assert.equal(cdp.DEFAULT_CONFIG.mascot, 'gemini-chan');
  assert.equal(cdp.DEFAULT_CONFIG.effortSliderStyle, 'astral');
  assert.equal(cdp.DEFAULT_CONFIG.pinRightPane, 'off');
  assert.equal(cdp.DEFAULT_CONFIG.turnBadges, false);
  assert.equal(cdp.DEFAULT_CONFIG.periodicSelector, false);
  assert.equal(cdp.DEFAULT_CONFIG.orchestratorSwitch, false);
  assert.equal(cdp.DEFAULT_CONFIG.hudTopBar, false);
  assert.equal(cdp.DEFAULT_CONFIG.homeRipple, false);
  assert.equal(cdp.DEFAULT_CONFIG.pluginPageTranslate, false);
  assert.equal(cdp.DEFAULT_CONFIG.autoCompactEnabled, false);
  assert.equal(cdp.DEFAULT_CONFIG.autoCompactThresholdPct, 60);

  assert.equal(cdp.validateConfigSetting('autoCompactEnabled', true), true);
  assert.equal(cdp.validateConfigSetting('autoCompactEnabled', 'yes'), false);
  assert.equal(cdp.validateConfigSetting('autoCompactThresholdPct', 60), true);
  assert.equal(cdp.validateConfigSetting('autoCompactThresholdPct', 10), false);
  assert.equal(cdp.validateConfigSetting('autoCompactThresholdPct', 99), false);

  const sanitized = cdp.sanitizeConfig({
    palette: 'claude-dark',
    effortSliderStyle: 'claude',
    mascot: 'crab',
    autoCompactEnabled: true,
    autoCompactThresholdPct: 120,
  });
  assert.equal(sanitized.palette, 'host');
  assert.equal(sanitized.effortSliderStyle, 'astral');
  assert.equal(sanitized.mascot, 'gemini-chan');
  assert.equal(sanitized.autoCompactEnabled, true);
  assert.equal(sanitized.autoCompactThresholdPct, 60);

  const bundle = cdp.readRuntimeBundle();
  assert.match(bundle, /window\.__agGeminiStudio/);
  assert.match(bundle, /__agGsMascotAssets/);
  assert.match(bundle, /__agGsMascotCore/);
  assert.match(bundle, /maybeTriggerAutoCompact/);

  const expr = cdp.buildInjectExpression(cdp.DEFAULT_CONFIG);
  assert.match(expr, /ag-gemini-studio-css/);
  assert.doesNotThrow(() => new Function(expr));
  assert.doesNotThrow(() => new Function(cdp.REMOVE_EXPRESSION));
});

test('pixel Gemini mascot assets and state machine match cleanly', () => {
  const assets = require(join(ROOT, 'src/gemini-assets.js'));
  const mascot = require(join(ROOT, 'src/mascot-core.js'));
  const requiredPoses = [
    'idle',
    'thinking',
    'typing',
    'happy',
    'error',
    'sleeping',
    'idle-look',
    'idle-wave',
    'idle-laptop',
    'music',
    'tickle',
    'drag',
    'waking',
    'poke-left',
    'poke-right',
  ];

  for (const pose of requiredPoses) {
    assert.ok(
      typeof assets.GEMINI_CHAN_POSES[pose] === 'string' &&
        assets.GEMINI_CHAN_POSES[pose].startsWith('data:image/svg+xml'),
      `Missing valid SVG pose: ${pose}`
    );
  }
  assert.ok(assets.GEMINI_CHAN_HEAD.startsWith('data:image/svg+xml'));
  for (const [animKey, poseKey] of Object.entries(assets.POSE_FOR_ANIM)) {
    assert.ok(requiredPoses.includes(poseKey), `POSE_FOR_ANIM[${animKey}] -> ${poseKey}`);
  }

  const stage = mascot.freshStage(1000);
  mascot.takeMoment(stage, 'attention', 1100);
  const next = mascot.decideStage(stage, 1100, mascot.levelFromActiveInfo(null), {
    extras: mascot.MASCOT_EXTRAS,
    extrasAllowed: false,
  });
  assert.equal(next.key, 'happy');
});

test('effort-core, usage-core, periodic-core, and studio-locales follow Antigravity & antislop rules', () => {
  const effort = require(join(ROOT, 'src/effort-core.js'));
  assert.equal(effort.normalizeEffortStyle(undefined), 'astral');
  assert.equal(effort.normalizeEffortStyle('claude'), 'matrix');
  assert.equal(effort.normalizeEffortStyle('off'), 'off');
  assert.deepEqual(effort.CODEX_COLOR_BLUE, [66, 133, 244]);
  assert.doesNotMatch(effort.codexFillBackgroundFor(0.8), /147,\s*51,\s*234/);

  const usage = require(join(ROOT, 'src/usage-core.js'));
  const agg = usage.aggregateUsageRollup([], '7d', 0, 'en');
  assert.equal(agg.funBook, null);
  const md = usage.buildTelemetryReport({ cid: 'c-1', data: {}, ring: {}, totalW: 1000000, draftEst: { tokens: 0, chars: 0 }, activeQuota: null, lang: 'en' });
  assert.match(md, /Gemini Studio/);

  const periodic = require(join(ROOT, 'src/periodic-core.js'));
  const syncPrompt = periodic.buildPeriodicSyncPrompt('en');
  assert.match(syncPrompt, /agy-gemini-studio/);
  assert.doesNotMatch(syncPrompt, /agy-claude-studio/);

  const locales = require(join(ROOT, 'src/studio-locales.js'));
  const ui = locales.getUiStrings('en');
  assert.ok(ui && ui.optAstralDark && ui.psTriggerTooltip);
  assert.match(ui.psTriggerTooltip, /Gemini 4/);
  assert.doesNotMatch(JSON.stringify(ui), /\u2014/);
});

test('style.css and sidecar index.html contain zero Claude terracotta or AI slop artifacts', () => {
  const css = readFileSync(join(ROOT, 'src/style.css'), 'utf8');
  assert.doesNotMatch(css, /#d97757/i);
  assert.match(css, /\[data-ag-cs-palette="astral-dark"\]/);
  assert.match(css, /\.ag-gs-mascot-img/);
  assert.match(css, /\.ag-cs-home-decor/);

  const html = readFileSync(join(ROOT, 'sidecars/studio/index.html'), 'utf8');
  assert.match(html, /^<!doctype html>\s*<html lang="en">/i);
  assert.match(html, /<title>Gemini Studio<\/title>/);
  assert.doesNotMatch(html, /#d97757/i);
  assert.doesNotMatch(html, /Claude Studio/i);
  assert.doesNotMatch(html, /\bClawd\b/);
  assert.doesNotMatch(html, /id="status-dot"/);

  const scriptMatch = html.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/i);
  assert.ok(scriptMatch, 'Inline script in sidecars/studio/index.html must exist');
  assert.doesNotThrow(() => new Function(scriptMatch[1]), 'Inline sidecar script must parse cleanly');
});

test('mcp-host responds to initialize and tools/list over stdio', async () => {
  const child = spawn(process.execPath, [join(ROOT, 'plugin/mcp-host.js')], {
    cwd: ROOT,
    stdio: ['pipe', 'pipe', 'pipe'],
  });

  const responses = [];
  let buf = '';
  child.stdout.on('data', (chunk) => {
    buf += chunk.toString('utf8');
    const lines = buf.split('\n');
    buf = lines.pop();
    for (const line of lines) {
      if (line.trim()) responses.push(JSON.parse(line));
    }
  });

  const initMsg = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } } }) + '\n';
  const listMsg = JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }) + '\n';
  child.stdin.write(initMsg + listMsg);

  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('MCP host timed out')), 4000);
    const poll = setInterval(() => {
      if (responses.length >= 2) {
        clearTimeout(timer);
        clearInterval(poll);
        resolve();
      }
    }, 30);
  });

  child.kill();
  assert.equal(responses[0].result.serverInfo.name, 'agy-gemini-studio-host');
  assert.deepEqual(responses[1].result.tools, []);
});
