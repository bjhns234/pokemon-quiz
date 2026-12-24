// Page elements. Guarded so Node can import game modules without a document.
const rootEl = typeof document !== 'undefined' ? document : null;
export const gameEl = rootEl ? rootEl.getElementById('game') : null;
export const pdxEl = rootEl ? rootEl.getElementById('pokedex-page') : null;
export const profilesEl = rootEl ? rootEl.getElementById('profiles-page') : null;
export const parentEl = rootEl ? rootEl.getElementById('parent-page') : null;
