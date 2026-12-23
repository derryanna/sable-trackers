import { readTheme, writeTheme } from '../sable-core/theme.js';
import { VISUAL_DEFAULTS, normalizeVisual } from './settings.js';

export { fitWithin } from '../sable-core/picture.js';

// Themes (SPEC §12): a theme is the whole `visual` object. Pure helpers, no browser globals.

export const THEME_FILE = 'sable-theme.json';

// Personal choices a preset leaves alone: the background image, reading size, phone width, the effects level and the fx set.
export const PRESET_KEEPS = Object.freeze(['bgImage', 'bgDim', 'bgFit', 'effects', 'fx', 'fontSize', 'widthVw', 'cardColors']);

/** Bundled starting points: partial visual objects over the defaults. The user tweaks from there. */
export const PRESETS = Object.freeze({
  glass: Object.freeze({}),
  paper: Object.freeze({ base: '#f4f1ea', accent: '#8a6d1e', titleFont: 'serif', blur: 0, opacity: 0.98 }),
  neon: Object.freeze({ base: '#0b0b14', accent: '#b388ff', chipStyle: 'outline', titleFont: 'mono', border: 0.16 }),
});
export const PRESET_IDS = Object.freeze(Object.keys(PRESETS));

/** The visual object for a preset, keeping the current PRESET_KEEPS values. Unknown ids change nothing. */
export function applyPreset(visual, id) {
  const current = normalizeVisual(visual);
  if (!Object.hasOwn(PRESETS, id)) return current;
  const kept = Object.fromEntries(PRESET_KEEPS.map(key => [key, current[key]]));
  return normalizeVisual({ ...VISUAL_DEFAULTS, ...PRESETS[id], ...kept });
}

/** Id of the preset the look matches exactly (kept keys aside), or '' for a custom look. */
export function presetOf(visual) {
  const current = normalizeVisual(visual);
  return PRESET_IDS.find(id => {
    const preset = applyPreset(current, id);
    return Object.keys(VISUAL_DEFAULTS).every(key => PRESET_KEEPS.includes(key) || preset[key] === current[key]);
  }) ?? '';
}

/** Theme file text: a format tag plus the normalised visual object, background data URL included. */
export const exportTheme = visual => writeTheme(normalizeVisual(visual));

/** Normalised visual object from theme file text (a wrapped export or a bare visual object), or null
 *  when the text is not JSON or has no visual key at all. Unknown keys are dropped, bad values fall back. */
export function parseTheme(text) {
  const visual = readTheme(text, Object.keys(VISUAL_DEFAULTS));
  return visual && normalizeVisual(visual);
}

// Background images from a file: long side at most BG_MAX_SIDE px, JPEG at BG_QUALITY, refused above BG_MAX_STORED characters.
export const BG_MAX_SIDE = 1280;
export const BG_QUALITY = 0.82;
export const BG_MAX_STORED = 600 * 1024;
