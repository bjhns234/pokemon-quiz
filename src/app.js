// Browser bootstrap. Loads the split modules, starts the game, and exposes the
// same globals the Playwright suite already reads.
import * as audio from './audio.js';
import * as constants from './constants.js';
import * as dom from './dom.js';
import * as gym from './gym.js';
import * as log from './log.js';
import * as mastery from './mastery.js';
import * as pokemon from './pokemon.js';
import * as questions from './questions.js';
import * as save from './save.js';
import * as scoring from './scoring.js';
import * as sprites from './sprites.js';
import * as state from './state.js';
import * as ui from './ui.js';

const namespaces = [audio, constants, dom, gym, log, mastery, pokemon, questions, save, scoring, sprites, state, ui];

const setters = {
  subjectBag: state.setSubjectBag,
  lastSubject: state.setLastSubject,
  importingSave: state.setImportingSave,
  saveFailed: state.setSaveFailed,
  unreadableActive: state.setUnreadableActive,
  pendingImport: state.setPendingImport,
  backupMsg: state.setBackupMsg,
  profiles: state.setProfiles,
  openingWho: state.setOpeningWho,
  whoMode: state.setWhoMode,
  whoDraft: state.setWhoDraft,
  addingTrainer: state.setAddingTrainer,
  pendingWelcomeIds: state.setPendingWelcomeIds,
  welcomeOnCommit: state.setWelcomeOnCommit,
  heldTrainer: state.setHeldTrainer,
  pendingDelete: state.setPendingDelete,
  parentUnlocked: state.setParentUnlocked,
  parentQuiz: state.setParentQuiz,
  parentMsg: state.setParentMsg,
  parentDraft: state.setParentDraft,
  viewBeforeParent: state.setViewBeforeParent,
  gameStale: state.setGameStale,
  st: state.setSt,
  view: state.setView,
  gymTick: state.setGymTick,
  catchSpoken: state.setCatchSpoken,
  catchSpokenQ: state.setCatchSpokenQ,
  _audioCtx: state.set_audioCtx,
  _sfxNodes: state.set_sfxNodes,
  hist: state.setHist,
  navReady: state.setNavReady,
  navLock: state.setNavLock,
  navSilent: state.setNavSilent,
  momentGen: state.setMomentGen,
  progressOpen: state.setProgressOpen,
  playStarterReveal: ui.setPlayStarterReveal,
  render: ui.setRender,
  playEvolution: ui.setPlayEvolution,
  choosePickedStarter: ui.setChoosePickedStarter,
  rollShiny: scoring.setRollShiny,
  save: save.setSave,
};

for (const ns of namespaces) {
  for (const key of Object.keys(ns)) {
    if (key.startsWith('set') && key !== 'setMuted' && key !== 'setGymTimerEnabled') continue;
    const desc = {
      configurable: true,
      enumerable: true,
      get() { return ns[key]; },
    };
    if (setters[key]) desc.set = (v) => setters[key](v);
    Object.defineProperty(window, key, desc);
  }
}

state.setSt(save.mkState(save.loadSaved()));
(function applyPendingGrade() {
  const kid = save.activeKid();
  if (kid && !kid.data && kid.settings) {
    state.st.grade = 0;
  }
})();
state.setView(state.openingWho ? 'who' : 'game');

document.getElementById('nav-game').addEventListener('click', () => {
  if (state.view === 'game') return;
  ui.switchView('game');
  if (state.hist[state.hist.length - 1] === 'pdx') ui.histDropIf('pdx');
  else ui.histPush('game');
});
document.getElementById('nav-pdx').addEventListener('click', () => {
  if (state.view === 'pdx') return;
  ui.switchView('pdx');
  ui.histPush('pdx');
});
document.getElementById('parents-link').addEventListener('click', ui.openParent);

document.addEventListener('wheel', (e) => {
  if (e.ctrlKey || e.defaultPrevented) return;
  const main = document.getElementById('app-main');
  const t = e.target;
  if (!main || !(t instanceof Element) || main.contains(t)) return;
  if (t.closest('[id$="-overlay"]')) return;
  const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? main.clientHeight : 1;
  main.scrollBy({ top: e.deltaY * unit, left: 0 });
}, { passive: true });

document.getElementById('mute-btn').addEventListener('click', () => audio.setMuted(!audio.soundMuted()));
document.getElementById('welcome-go').addEventListener('click', ui.dismissWelcome);
audio.paintMute();

document.addEventListener('keydown', (e) => {
  const t = e.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (state.view === 'parent' && !state.parentUnlocked) {
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      if (state.parentDraft.length >= 3) return;
      state.setParentDraft(state.parentDraft + e.key);
      const read = document.getElementById('parent-read');
      if (read) { read.textContent = state.parentDraft; read.classList.remove('empty'); }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      ui.submitParentQuiz();
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      state.setParentDraft(state.parentDraft.slice(0, -1));
      const read = document.getElementById('parent-read');
      if (read) {
        read.textContent = state.parentDraft || '—';
        read.classList.toggle('empty', !state.parentDraft);
      }
    }
    return;
  }
  if (state.view !== 'game' || !state.st.q || !questions.isTypedQuestion(state.st.q) || state.st.cor || state.st.wildEscape) return;
  if (/^[0-9]$/.test(e.key)) {
    e.preventDefault();
    ui.typeDigit(e.key, 0);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    ui.submitTyped();
  } else if (e.key === 'Backspace') {
    e.preventDefault();
    ui.eraseDigit();
  }
});

window.addEventListener('pagehide', gym.noteGymHide);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') gym.noteGymHide();
  else gym.armGymTimer();
});

ui.installHistory();
save.paintSaveWarn();
sprites.preloadNeeded();
if (state.unreadableActive) ui.renderRecover();
else if (state.view === 'who') ui.renderWho();
else ui.bootInto();
