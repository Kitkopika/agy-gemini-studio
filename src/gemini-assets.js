(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.__agGsMascotAssets = factory();
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  const STAR_BODY_PATHS =
    '<path d="M 11,1 H 12 V 3 H 13 V 5 H 14 V 7 H 15 V 8 H 16 V 9 H 18 V 10 H 20 V 11 H 22 V 12 H 20 V 13 H 18 V 14 H 16 V 15 H 15 V 16 H 14 V 18 H 13 V 20 H 12 V 22 H 11 V 20 H 10 V 18 H 9 V 16 H 8 V 15 H 7 V 14 H 5 V 13 H 3 V 12 H 1 V 11 H 3 V 10 H 5 V 9 H 7 V 8 H 8 V 7 H 9 V 5 H 10 V 3 H 11 Z"/>' +
    '<path d="M 4,15 H 5 V 16 H 6 V 17 H 5 V 18 H 4 V 17 H 3 V 16 H 4 Z"/>' +
    '<path d="M 18,15 H 19 V 16 H 20 V 17 H 19 V 18 H 18 V 17 H 17 V 16 H 18 Z"/>';

  function buildPixelGeminiSvg(faceMarkup, extraMarkup = '') {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 23 23" width="69" height="69" shape-rendering="crispEdges">' +
      '<defs>' +
      '<linearGradient id="gmGrad" gradientUnits="userSpaceOnUse" x1="1" y1="7" x2="22" y2="16">' +
      '<stop offset="0%" stop-color="#C7A6F5"/>' +
      '<stop offset="45%" stop-color="#8AA8FA"/>' +
      '<stop offset="100%" stop-color="#64D2FF"/>' +
      '</linearGradient>' +
      '</defs>' +
      `<g fill="url(#gmGrad)">${STAR_BODY_PATHS}</g>` +
      faceMarkup +
      extraMarkup +
      '</svg>';
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  const GEMINI_CHAN_POSES = {
    idle: buildPixelGeminiSvg(
      '<rect x="9" y="10" width="1" height="3" fill="#0B0F1A"/><rect x="13" y="10" width="1" height="3" fill="#0B0F1A"/>'
    ),
    thinking: buildPixelGeminiSvg(
      '<rect x="10" y="9" width="1" height="2" fill="#0B0F1A"/><rect x="14" y="9" width="1" height="2" fill="#0B0F1A"/>',
      '<rect x="16" y="6" width="1" height="1" fill="#8AA8FA"/><rect x="18" y="4" width="1" height="1" fill="#64D2FF"/><rect x="20" y="2" width="1" height="1" fill="#C7A6F5"/>'
    ),
    'idle-look': buildPixelGeminiSvg(
      '<rect x="10" y="10" width="1" height="2" fill="#0B0F1A"/><rect x="14" y="10" width="1" height="2" fill="#0B0F1A"/>',
      '<rect x="17" y="4" width="1" height="1" fill="#8AA8FA"/>'
    ),
    typing: buildPixelGeminiSvg(
      '<rect x="9" y="11" width="1" height="2" fill="#0B0F1A"/><rect x="13" y="11" width="1" height="2" fill="#0B0F1A"/>',
      '<rect x="17" y="19" width="2" height="1" fill="#34D399"/><rect x="20" y="19" width="1" height="1" fill="#64D2FF"/>'
    ),
    'idle-wave': buildPixelGeminiSvg(
      '<rect x="8" y="11" width="1" height="1" fill="#0B0F1A"/><rect x="9" y="10" width="1" height="1" fill="#0B0F1A"/><rect x="10" y="11" width="1" height="1" fill="#0B0F1A"/>' +
        '<rect x="13" y="10" width="1" height="3" fill="#0B0F1A"/>' +
        '<rect x="7" y="12" width="1" height="1" fill="#F472B6"/><rect x="15" y="12" width="1" height="1" fill="#F472B6"/>',
      '<rect x="17" y="8" width="1" height="1" fill="#8AA8FA"/><rect x="18" y="7" width="1" height="1" fill="#64D2FF"/>' +
        '<rect x="19" y="5" width="2" height="2" fill="#64D2FF"/><rect x="20" y="4" width="1" height="1" fill="#C7A6F5"/>'
    ),
    'idle-laptop': buildPixelGeminiSvg(
      '<rect x="9" y="9" width="1" height="2" fill="#0B0F1A"/><rect x="13" y="9" width="1" height="2" fill="#0B0F1A"/>',
      '<rect x="7" y="13" width="9" height="5" fill="#0F172A"/>' +
        '<rect x="8" y="14" width="7" height="3" fill="#1E293B"/>' +
        '<rect x="9" y="14" width="3" height="1" fill="#34D399"/>' +
        '<rect x="9" y="15" width="5" height="1" fill="#38BDF8"/>' +
        '<rect x="6" y="18" width="11" height="1" fill="#334155"/>'
    ),
    music: buildPixelGeminiSvg(
      '<rect x="8" y="11" width="1" height="1" fill="#0B0F1A"/><rect x="9" y="10" width="1" height="1" fill="#0B0F1A"/><rect x="10" y="11" width="1" height="1" fill="#0B0F1A"/>' +
        '<rect x="12" y="11" width="1" height="1" fill="#0B0F1A"/><rect x="13" y="10" width="1" height="1" fill="#0B0F1A"/><rect x="14" y="11" width="1" height="1" fill="#0B0F1A"/>' +
        '<rect x="7" y="12" width="1" height="1" fill="#F472B6"/><rect x="15" y="12" width="1" height="1" fill="#F472B6"/>',
      '<path d="M 6,8 V 6 H 8 V 5 H 15 V 6 H 17 V 8 H 16 V 7 H 14 V 6 H 9 V 7 H 7 V 8 Z" fill="#38BDF8"/>' +
        '<rect x="4" y="8" width="2" height="4" fill="#1E293B"/><rect x="4" y="9" width="1" height="2" fill="#38BDF8"/>' +
        '<rect x="17" y="8" width="2" height="4" fill="#1E293B"/><rect x="18" y="9" width="1" height="2" fill="#38BDF8"/>' +
        '<rect x="19" y="1" width="3" height="1" fill="#64D2FF"/><rect x="19" y="1" width="1" height="4" fill="#64D2FF"/>' +
        '<rect x="18" y="4" width="2" height="2" fill="#64D2FF"/>'
    ),
    happy: buildPixelGeminiSvg(
      '<rect x="8" y="11" width="1" height="1" fill="#0B0F1A"/><rect x="9" y="10" width="1" height="1" fill="#0B0F1A"/><rect x="10" y="11" width="1" height="1" fill="#0B0F1A"/>' +
        '<rect x="12" y="11" width="1" height="1" fill="#0B0F1A"/><rect x="13" y="10" width="1" height="1" fill="#0B0F1A"/><rect x="14" y="11" width="1" height="1" fill="#0B0F1A"/>',
      '<rect x="4" y="4" width="1" height="1" fill="#FBBF24"/><rect x="3" y="5" width="3" height="1" fill="#FBBF24"/><rect x="4" y="6" width="1" height="1" fill="#FBBF24"/>' +
        '<rect x="18" y="3" width="1" height="1" fill="#38BDF8"/><rect x="17" y="4" width="3" height="1" fill="#38BDF8"/><rect x="18" y="5" width="1" height="1" fill="#38BDF8"/>'
    ),
    tickle: buildPixelGeminiSvg(
      '<path d="M 8,10 H 9 V 11 H 10 V 12 H 9 V 13 H 8 V 12 H 9 V 11 H 8 Z M 14,10 H 15 V 11 H 14 V 12 H 15 V 13 H 14 V 12 H 13 V 11 H 14 Z" fill="#0B0F1A"/>' +
        '<rect x="7" y="13" width="1" height="1" fill="#F472B6"/><rect x="15" y="13" width="1" height="1" fill="#F472B6"/>' +
        '<rect x="11" y="13" width="1" height="1" fill="#0B0F1A"/>',
      '<rect x="4" y="5" width="1" height="1" fill="#FBBF24"/><rect x="18" y="5" width="1" height="1" fill="#FBBF24"/>' +
        '<rect x="3" y="11" width="1" height="1" fill="#38BDF8"/><rect x="19" y="11" width="1" height="1" fill="#38BDF8"/>'
    ),
    'poke-left': buildPixelGeminiSvg(
      '<rect x="10" y="10" width="1" height="3" fill="#0B0F1A"/><rect x="14" y="10" width="1" height="3" fill="#0B0F1A"/>' +
        '<rect x="8" y="13" width="1" height="1" fill="#F472B6"/><rect x="14" y="13" width="1" height="1" fill="#F472B6"/>'
    ),
    'poke-right': buildPixelGeminiSvg(
      '<rect x="8" y="10" width="1" height="3" fill="#0B0F1A"/><rect x="12" y="10" width="1" height="3" fill="#0B0F1A"/>' +
        '<rect x="8" y="13" width="1" height="1" fill="#F472B6"/><rect x="14" y="13" width="1" height="1" fill="#F472B6"/>'
    ),
    drag: buildPixelGeminiSvg(
      '<rect x="8" y="10" width="2" height="2" fill="#0B0F1A"/><rect x="9" y="10" width="1" height="1" fill="#FFFFFF"/>' +
        '<rect x="13" y="10" width="2" height="2" fill="#0B0F1A"/><rect x="14" y="10" width="1" height="1" fill="#FFFFFF"/>' +
        '<rect x="11" y="13" width="1" height="1" fill="#0B0F1A"/>',
      '<rect x="5" y="6" width="1" height="2" fill="#64D2FF"/><rect x="17" y="6" width="1" height="2" fill="#64D2FF"/>'
    ),
    waking: buildPixelGeminiSvg(
      '<rect x="8" y="11" width="2" height="1" fill="#0B0F1A"/><rect x="13" y="10" width="1" height="2" fill="#0B0F1A"/>' +
        '<rect x="11" y="13" width="1" height="1" fill="#0B0F1A"/>',
      '<rect x="17" y="6" width="1" height="1" fill="#8AA8FA"/>'
    ),
    error: buildPixelGeminiSvg(
      '<path d="M 8,10 H 9 V 11 H 10 V 12 H 9 V 13 H 8 V 12 H 9 V 11 H 8 Z M 14,10 H 15 V 11 H 14 V 12 H 15 V 13 H 14 V 12 H 13 V 11 H 14 Z" fill="#0B0F1A"/>',
      '<rect x="8" y="13" width="1" height="2" fill="#22D3EE"/><rect x="14" y="13" width="1" height="2" fill="#22D3EE"/>'
    ),
    sleeping: buildPixelGeminiSvg(
      '<rect x="8" y="11" width="2" height="1" fill="#0B0F1A"/><rect x="13" y="11" width="2" height="1" fill="#0B0F1A"/>',
      '<rect x="17" y="3" width="3" height="1" fill="#8AA8FA"/><rect x="19" y="4" width="1" height="1" fill="#8AA8FA"/>' +
        '<rect x="18" y="5" width="1" height="1" fill="#8AA8FA"/><rect x="17" y="6" width="1" height="1" fill="#8AA8FA"/>' +
        '<rect x="17" y="7" width="3" height="1" fill="#8AA8FA"/>' +
        '<rect x="15" y="8" width="2" height="1" fill="#64D2FF"/><rect x="15" y="9" width="1" height="1" fill="#64D2FF"/><rect x="15" y="10" width="2" height="1" fill="#64D2FF"/>'
    ),
  };

  const GEMINI_CHAN_HEAD = GEMINI_CHAN_POSES.idle;

  const POSE_FOR_ANIM = Object.freeze({
    idle: 'idle',
    thinking: 'thinking',
    typing: 'typing',
    happy: 'happy',
    tickle: 'tickle',
    error: 'error',
    sleeping: 'sleeping',
    waking: 'waking',
    drag: 'drag',
    attention: 'happy',
    notification: 'happy',
    'poke-left': 'poke-left',
    'poke-right': 'poke-right',
    'idle-look': 'idle-look',
    'idle-wave': 'idle-wave',
    'idle-laptop': 'idle-laptop',
    music: 'music',
  });

  return {
    GEMINI_CHAN_POSES,
    GEMINI_PIXEL_POSES: GEMINI_CHAN_POSES,
    GEMINI_CHAN_HEAD,
    POSE_FOR_ANIM,
  };
});
