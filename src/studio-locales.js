(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.__agGsLocales = factory();
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  const UI_STRINGS = Object.freeze({
    optAstralDark: 'Astral (Dark)',
    optAstralLight: 'Astral (Light)',
    optObsidianDark: 'Obsidian (Dark)',
    optPaperLight: 'Paper (Light)',
    optHost: 'Follow Host',
    tabOverview: 'Overview',
    tabModels: 'Models',
    kpiSessions: 'Sessions',
    kpiCalls: 'Messages',
    kpiTokens: 'Total tokens',
    kpiDays: 'Active days',
    kpiPeak: 'Peak hour',
    kpiFavModel: 'Top model',
    noModelUsage: 'No recorded model usage yet. Start a conversation to populate activity.',
    noOverviewUsage: 'No recorded sessions yet. Start a conversation to populate activity.',
    sessionsUnit: 'sessions',
    tokenUnit: 'tokens',
    showLess: 'Show less',
    showMoreN: (n) => `Show ${n} more`,
    psTriggerTooltip: 'Gemini 4 Periodic Table Model Selector',
    psTitle: 'Model selection',
    psSyncBtn: 'Sync AI Studio',
    psSyncTooltip: 'Sync latest model catalog and pricing from Google AI Studio',
    psSyncing: 'Syncing...',
    psSearchPlaceholder: 'Search models or agents',
    psTabAll: 'All',
    psTabGemini: 'Gemini',
    psTabOrchestrator: 'Orchestrator',
    psTabClaude: 'Claude',
    psTabOther: 'Other',
    psReleased: 'published',
    psNoResults: 'No matching models',
    orchLabel: 'Orchestrate',
    orchTip: 'Toggle multi-agent orchestrator mode',
    orchLockedTip: 'Orchestrator mode is locked while the agent is running',
    compactLabel: 'Compact',
    contextLabel: 'Context',
    quotaLabel: 'Quota',
  });

  function getUiStrings() {
    return UI_STRINGS;
  }

  return { UI_STRINGS, getUiStrings };
});
