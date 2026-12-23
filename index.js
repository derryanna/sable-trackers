import { createPanel } from './src/ui/panel.js';
import { announceExternal, createRuntime } from './src/run.js';
import { createDrawer } from './src/ui/drawer.js';
import { createSettings } from './src/ui/settings.js';
import { createAltTurn } from './src/ui/altturn.js';

export let runtime;
export let drawer;
export let panel;
export let settings;
export let altTurn;
export function initialize() {
  if (!runtime && globalThis.SillyTavern?.getContext) {
    runtime = createRuntime();
    runtime.start();
    // The hand-off for other extensions (SPEC §40). Sable Echo starts earlier, so it is told that this is here now.
    globalThis.sableTrackers = { version: 1, setExternalSection: runtime.setExternalSection, usesExternal: runtime.usesExternal };
    announceExternal();
    if (globalThis.document?.body) {
      altTurn = createAltTurn(runtime);
      settings = createSettings(runtime, { altTurnSent: () => altTurn.showLast() });
      drawer = createDrawer(runtime, { altTurn });
      panel = createPanel(runtime, drawer);
    }
  }
  return runtime;
}

if (typeof globalThis.$ === 'function') globalThis.$(initialize);
else initialize();
