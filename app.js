'use strict';

// Mental Bullets — minimal index-card deck with full-cycle Fisher-Yates shuffle,
// local bookmarks, #id deep linking, crisp card-flick sound, and 18-language shell.
const STORAGE_KEY = 'mental-bullets:state:v1';
const SCHEMA_VERSION = 1;
const BULLETS = typeof MENTAL_BULLETS !== 'undefined' ? MENTAL_BULLETS : [];
const BULLET_BY_ID = new Map(BULLETS.map(b => [b.id, b]));
const TAG_CODES = {
  systems: 'SYS',
  cognition: 'COG',
  incentives: 'INC',
  strategy: 'STR',
  probability: 'PRB',
  epistemology: 'EPI',
  complexity: 'CPX',
  decision: 'DEC'
};

let state = {
  schemaVersion: SCHEMA_VERSION,
  lang: '',
  sound: true,
  bilingual: false,
  deck: [],
  cursor: 0,
  bookmarks: []
};

let currentLang = 'en';
let activeBulletId = '';
let audioCtx = null;
let toastTimer = null;
let turnTimer = null;
let undoAction = null;

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted private browsing failures.
  }
}

function clearStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}

function shuffledIds(avoidFirstId) {
  const arr = BULLETS.map(b => b.id);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidFirstId && arr.length > 1 && arr[0] === avoidFirstId) {
    const swap = 1 + Math.floor(Math.random() * (arr.length - 1));
    [arr[0], arr[swap]] = [arr[swap], arr[0]];
  }
  return arr;
}

function sanitizeDeck(deck) {
  if (!Array.isArray(deck) || deck.length !== BULLETS.length) return null;
  const seen = new Set();
  for (const id of deck) {
    if (!BULLET_BY_ID.has(id) || seen.has(id)) return null;
    seen.add(id);
  }
  return deck.slice();
}

function loadState() {
  const saved = readStorage();
  if (saved) {
    if (typeof saved.lang === 'string' && (!saved.lang || Object.hasOwn(messages, saved.lang))) {
      state.lang = saved.lang;
    }
    if (typeof saved.sound === 'boolean') state.sound = saved.sound;
    if (typeof saved.bilingual === 'boolean') state.bilingual = saved.bilingual;
    if (Array.isArray(saved.bookmarks)) {
      const unique = [];
      const seen = new Set();
      for (const id of saved.bookmarks) {
        if (typeof id === 'string' && BULLET_BY_ID.has(id) && !seen.has(id)) {
          seen.add(id);
          unique.push(id);
        }
      }
      state.bookmarks = unique;
    }
    const cleanDeck = sanitizeDeck(saved.deck);
    if (cleanDeck) {
      state.deck = cleanDeck;
      if (Number.isInteger(saved.cursor) && saved.cursor >= 0 && saved.cursor < cleanDeck.length) {
        state.cursor = saved.cursor;
      }
    }
  }
  if (!state.deck.length && BULLETS.length) {
    state.deck = shuffledIds();
    state.cursor = 0;
  }
}

function resolveLanguage() {
  const params = new URLSearchParams(location.search);
  const urlLang = matchLanguage(params.get('lang'));
  if (urlLang) return urlLang;
  if (state.lang && Object.hasOwn(messages, state.lang)) return state.lang;
  return detectLanguage(navigator.languages, navigator.language);
}

function glossKey(lang) {
  return lang === 'zh-TW' ? 'zh' : 'en';
}

function padIndex(n) {
  const width = Math.max(4, String(BULLETS.length).length);
  return String(n).padStart(width, '0');
}

function showToast(text, onUndo) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const undoBtn = document.getElementById('toastUndo');
  if (!toast || !toastText) return;
  if (toastTimer) clearTimeout(toastTimer);
  toastText.textContent = text;
  undoAction = typeof onUndo === 'function' ? onUndo : null;
  if (undoBtn) {
    undoBtn.hidden = !undoAction;
    undoBtn.textContent = messages[currentLang].bookmarkUndo;
  }
  toast.hidden = false;
  toastTimer = setTimeout(() => {
    toast.hidden = true;
    undoAction = null;
  }, undoAction ? 3600 : 1900);
}

// Crisp index-card flick + muted low mechanical tap (synthesized, zero external audio).
function playCardSound() {
  if (!state.sound) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  try {
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const now = audioCtx.currentTime;

    // Short cardstock snap
    const snapDur = 0.036;
    const frameCount = Math.max(1, Math.floor(audioCtx.sampleRate * snapDur));
    const buffer = audioCtx.createBuffer(1, frameCount, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      const env = Math.pow(1 - i / frameCount, 2.2);
      data[i] = (Math.random() * 2 - 1) * env * 0.28;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1400;

    const nGain = audioCtx.createGain();
    nGain.gain.setValueAtTime(0.11, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + snapDur);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(audioCtx.destination);
    noise.start(now);
    noise.stop(now + snapDur + 0.005);

    // Subtle damped mechanical click body
    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.028);

    const oGain = audioCtx.createGain();
    oGain.gain.setValueAtTime(0.055, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);

    osc.connect(oGain);
    oGain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.036);
  } catch {
    // Softly ignore autoplay or audio hardware errors.
  }
}

function closeAudioQuietly() {
  if (!audioCtx) return;
  try {
    if (audioCtx.state !== 'closed') audioCtx.close().catch(() => {});
  } catch {}
  audioCtx = null;
}

function updateFeedbackLink() {
  const feedback = document.getElementById('feedback');
  if (!feedback) return;
  const rel = typeof RELEASE === 'string' ? RELEASE : 'v001';
  feedback.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?app=mental-bullets&v=' +
    encodeURIComponent(rel) + '&lang=' + encodeURIComponent(currentLang));
}

function renderCard(item, animate) {
  if (!item) return;
  const card = document.getElementById('card');
  const apply = () => {
    activeBulletId = item.id;
    const t = messages[currentLang];
    const gk = glossKey(currentLang);
    const altKey = gk === 'zh' ? 'en' : 'zh';
    const deckPos = state.deck.indexOf(item.id);
    const idxNum = deckPos >= 0 ? deckPos + 1 : 1;
    const code = TAG_CODES[item.tag] || 'GEN';
    const tagLabel = t['tag_' + item.tag] || item.tag;

    document.getElementById('cardIndex').textContent = padIndex(idxNum) + ' / ' + padIndex(BULLETS.length);
    document.getElementById('cardTag').textContent = '[' + code + '] ' + tagLabel;
    document.getElementById('cardOrigin').textContent = item.origin[gk];
    document.getElementById('bulletTitle').textContent = item.title[gk];

    const subText = gk === 'zh' ? item.title.en : item.title.zh;
    const subEl = document.getElementById('bulletSub');
    subEl.textContent = subText === item.title[gk] ? '' : subText;

    document.getElementById('bulletText').textContent = item.bullet[gk];

    const altEl = document.getElementById('bulletAlt');
    if (state.bilingual) {
      altEl.textContent = item.bullet[altKey];
      altEl.hidden = false;
    } else {
      altEl.hidden = true;
      altEl.textContent = '';
    }

    document.getElementById('bulletEdge').textContent = item.edge[gk] || '';
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
      searchBtn.setAttribute('href', 'https://www.google.com/search?q=' + encodeURIComponent(item.query));
    }

    const isSaved = state.bookmarks.includes(item.id);
    const bmBtn = document.getElementById('bookmarkBtn');
    if (bmBtn) {
      bmBtn.setAttribute('aria-pressed', String(isSaved));
      bmBtn.setAttribute('aria-label', isSaved ? t.bookmarkRemove : t.bookmarkAdd);
    }
  };

  const reduceMotion = typeof matchMedia === 'function' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!animate || !card || reduceMotion) {
    apply();
    return;
  }
  if (turnTimer) clearTimeout(turnTimer);
  card.classList.add('is-turning');
  turnTimer = setTimeout(() => {
    apply();
    card.classList.remove('is-turning');
  }, 95);
}

function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  const empty = document.getElementById('bookmarkEmpty');
  const count = document.getElementById('bookmarkCount');
  if (!list || !empty || !count) return;

  const t = messages[currentLang];
  const gk = glossKey(currentLang);
  count.textContent = String(state.bookmarks.length);
  empty.hidden = state.bookmarks.length > 0;
  list.replaceChildren();

  for (const id of state.bookmarks) {
    const item = BULLET_BY_ID.get(id);
    if (!item) continue;
    const li = document.createElement('li');
    li.className = 'bookmark-item';

    const jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'bookmark-jump';
    const title = document.createElement('strong');
    title.textContent = item.title[gk] + (gk === 'zh' ? ' · ' + item.title.en : '');
    const sub = document.createElement('span');
    sub.textContent = item.origin[gk] + ' — ' + item.bullet[gk];
    jump.append(title, sub);
    jump.addEventListener('click', () => {
      const idx = state.deck.indexOf(id);
      if (idx >= 0) {
        state.cursor = idx;
        writeStorage();
      }
      renderCard(item, true);
      updateHash(id);
      const dlg = document.getElementById('helpDialog');
      if (dlg?.open) dlg.close();
    });

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'bookmark-del';
    del.textContent = '×';
    del.setAttribute('aria-label', t.bookmarkRemoveLabel + ' ' + item.title[gk]);
    del.addEventListener('click', () => removeBookmark(id));

    li.append(jump, del);
    list.append(li);
  }
}

function updatePrefsUI() {
  const t = messages[currentLang];
  const soundBtn = document.getElementById('soundToggle');
  if (soundBtn) {
    soundBtn.setAttribute('aria-pressed', String(state.sound));
    soundBtn.textContent = state.sound ? t.soundOn : t.soundOff;
  }
  const biBtn = document.getElementById('bilingualToggle');
  if (biBtn) {
    biBtn.setAttribute('aria-pressed', String(state.bilingual));
    biBtn.textContent = state.bilingual ? t.bilingualBoth : t.bilingualSingle;
  }
}

function applyLanguage(lang) {
  currentLang = Object.hasOwn(messages, lang) ? lang : 'en';
  const t = messages[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appName;

  const titleEl = document.getElementById('appTitle');
  if (titleEl) titleEl.textContent = t.appName;

  const versionEl = document.getElementById('version');
  if (versionEl && typeof RELEASE === 'string') {
    versionEl.textContent = RELEASE + ' · Beta';
  }

  for (const el of document.querySelectorAll('[data-text]')) {
    const key = el.dataset.text;
    if (key && Object.hasOwn(t, key)) {
      el.textContent = t[key];
    }
  }

  const langSelect = document.getElementById('language');
  if (langSelect) {
    langSelect.setAttribute('aria-label', t.language);
    langSelect.value = state.lang;
  }
  const helpBtn = document.getElementById('help');
  if (helpBtn) helpBtn.setAttribute('aria-label', t.help);
  const closeBtn = document.getElementById('close');
  if (closeBtn) closeBtn.setAttribute('aria-label', t.close);
  const otherApps = document.getElementById('otherApps');
  if (otherApps) otherApps.setAttribute('aria-label', t.otherAppsAria);

  updateFeedbackLink();
  updatePrefsUI();
  renderBookmarks();

  const currentItem = BULLET_BY_ID.get(activeBulletId) || BULLET_BY_ID.get(state.deck[state.cursor]) || BULLETS[0];
  renderCard(currentItem, false);
}

function populateLanguageSelect() {
  const select = document.getElementById('language');
  if (!select) return;
  select.replaceChildren();
  const autoOpt = document.createElement('option');
  autoOpt.value = '';
  autoOpt.dataset.text = 'auto';
  autoOpt.textContent = messages[currentLang].auto;
  select.append(autoOpt);
  for (const [code, dict] of Object.entries(messages)) {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = dict.name;
    select.append(opt);
  }
}

function updateHash(id) {
  if (!id || !BULLET_BY_ID.has(id)) return;
  try {
    if (location.protocol !== 'file:') {
      history.replaceState(history.state, '', '#' + encodeURIComponent(id));
    } else {
      location.hash = encodeURIComponent(id);
    }
  } catch {
    // Ignore history restrictions.
  }
}

function drawNext() {
  if (!BULLETS.length) return;
  const lastId = activeBulletId || state.deck[state.cursor];
  let nextCursor = state.cursor + 1;
  if (nextCursor >= state.deck.length) {
    state.deck = shuffledIds(lastId);
    nextCursor = 0;
    showToast(messages[currentLang].cycleDone);
  }
  state.cursor = nextCursor;
  const nextItem = BULLET_BY_ID.get(state.deck[state.cursor]) || BULLETS[0];
  writeStorage();
  playCardSound();
  renderCard(nextItem, true);
  updateHash(nextItem.id);
}

function toggleBookmark() {
  if (!activeBulletId || !BULLET_BY_ID.has(activeBulletId)) return;
  const idx = state.bookmarks.indexOf(activeBulletId);
  if (idx >= 0) {
    removeBookmark(activeBulletId);
  } else {
    state.bookmarks.unshift(activeBulletId);
    writeStorage();
    renderBookmarks();
    renderCard(BULLET_BY_ID.get(activeBulletId), false);
    showToast(messages[currentLang].savedBookmark);
  }
}

function removeBookmark(id) {
  const idx = state.bookmarks.indexOf(id);
  if (idx < 0) return;
  state.bookmarks.splice(idx, 1);
  writeStorage();
  renderBookmarks();
  if (activeBulletId === id) {
    renderCard(BULLET_BY_ID.get(activeBulletId), false);
  }
  showToast(messages[currentLang].removedBookmark, () => {
    if (!state.bookmarks.includes(id) && BULLET_BY_ID.has(id)) {
      state.bookmarks.splice(Math.min(idx, state.bookmarks.length), 0, id);
      writeStorage();
      renderBookmarks();
      if (activeBulletId === id) {
        renderCard(BULLET_BY_ID.get(activeBulletId), false);
      }
    }
  });
}

function copyFallback(text) {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function buildShareURL(item) {
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    const url = new URL(location.href);
    url.hash = encodeURIComponent(item.id);
    return url.href;
  }
  return 'https://peterkuo.github.io/mental-bullets/#' + encodeURIComponent(item.id);
}

async function shareCurrentCard() {
  const item = BULLET_BY_ID.get(activeBulletId);
  if (!item) return;
  updateHash(item.id);
  const url = buildShareURL(item);
  const gk = glossKey(currentLang);
  const text = item.title[gk] + ' — ' + item.bullet[gk];

  if (navigator.share) {
    try {
      await navigator.share({ title: messages[currentLang].appName, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      showToast(messages[currentLang].copied);
      return;
    } catch {
      // Fall through to execCommand fallback.
    }
  }
  if (copyFallback(url)) {
    showToast(messages[currentLang].copied);
  } else {
    showToast(messages[currentLang].shareFailed);
  }
}

function readHashBullet() {
  try {
    const raw = decodeURIComponent((location.hash || '').replace(/^#/, '')).trim();
    if (raw && BULLET_BY_ID.has(raw)) return BULLET_BY_ID.get(raw);
  } catch {
    // Ignore malformed hash.
  }
  return null;
}

function showErrorEscape() {
  const banner = document.getElementById('errorBanner');
  if (banner) banner.hidden = false;
}

function bindEvents() {
  document.getElementById('nextBtn')?.addEventListener('click', drawNext);
  document.getElementById('shareBtn')?.addEventListener('click', shareCurrentCard);
  document.getElementById('bookmarkBtn')?.addEventListener('click', toggleBookmark);

  document.getElementById('help')?.addEventListener('click', () => {
    renderBookmarks();
    const dlg = document.getElementById('helpDialog');
    if (dlg && !dlg.open) dlg.showModal();
  });

  document.getElementById('helpDialog')?.addEventListener('click', event => {
    const dlg = event.currentTarget;
    if (event.target === dlg) dlg.close();
  });

  document.getElementById('language')?.addEventListener('change', event => {
    const chosen = event.currentTarget.value;
    state.lang = chosen && Object.hasOwn(messages, chosen) ? chosen : '';
    writeStorage();
    applyLanguage(resolveLanguage());
  });

  document.getElementById('soundToggle')?.addEventListener('click', () => {
    state.sound = !state.sound;
    writeStorage();
    updatePrefsUI();
    if (state.sound) playCardSound();
  });

  document.getElementById('bilingualToggle')?.addEventListener('click', () => {
    state.bilingual = !state.bilingual;
    writeStorage();
    updatePrefsUI();
    const item = BULLET_BY_ID.get(activeBulletId);
    if (item) renderCard(item, false);
  });

  document.getElementById('toastUndo')?.addEventListener('click', () => {
    if (typeof undoAction === 'function') {
      const fn = undoAction;
      undoAction = null;
      if (toastTimer) clearTimeout(toastTimer);
      document.getElementById('toast').hidden = true;
      fn();
    }
  });

  document.getElementById('errorReload')?.addEventListener('click', () => location.assign(location.href));
  document.getElementById('errorReset')?.addEventListener('click', () => {
    clearStorage();
    location.assign(location.href);
  });

  window.addEventListener('hashchange', () => {
    const target = readHashBullet();
    if (target && target.id !== activeBulletId) {
      const idx = state.deck.indexOf(target.id);
      if (idx >= 0) {
        state.cursor = idx;
        writeStorage();
      }
      renderCard(target, true);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  });

  window.addEventListener('pagehide', closeAudioQuietly);

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const dlg = document.getElementById('helpDialog');

    if (event.key === '?' || (event.shiftKey && event.key === '/')) {
      event.preventDefault();
      if (dlg?.open) dlg.close();
      else { renderBookmarks(); dlg?.showModal(); }
      return;
    }
    if (dlg?.open) return;

    if (event.key === 'ArrowRight' || event.key === ' ') {
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      drawNext();
    } else if (event.key === 'n' || event.key === 'N') {
      event.preventDefault();
      drawNext();
    } else if (event.key === 'b' || event.key === 'B') {
      event.preventDefault();
      toggleBookmark();
    } else if (event.key === 's' || event.key === 'S') {
      event.preventDefault();
      shareCurrentCard();
    }
  });

  window.addEventListener('error', showErrorEscape);
  window.addEventListener('unhandledrejection', showErrorEscape);
}

function init() {
  loadState();
  currentLang = resolveLanguage();
  populateLanguageSelect();

  const hashed = readHashBullet();
  if (hashed) {
    activeBulletId = hashed.id;
    const idx = state.deck.indexOf(hashed.id);
    if (idx >= 0) state.cursor = idx;
  } else {
    activeBulletId = state.deck[state.cursor] || BULLETS[0]?.id || '';
  }

  applyLanguage(currentLang);
  bindEvents();
}

init();
