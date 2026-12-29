/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * Flashcard Classroom storage: custom cards, custom categories, favorites and
 * teacher preferences. Saved in localStorage (separate from the reward board).
 */
(function (RB) {
  'use strict';

  const KEY = (window.RB_STORAGE_KEY || 'esl-reward-board:v1') + ':learn';
  const DEFAULT_PREFS = {
    voiceOn: true, voice: '', slow: false, autoSay: true, caps: true,
    showWord: true, showSpell: true, showSentence: false, teacher: true
  };
  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  function fresh() {
    return { custom: [], customCats: [], favorites: [], prefs: Object.assign({}, DEFAULT_PREFS, { letters: {} }) };
  }

  let state = fresh();
  const listeners = [];

  function str(v, max) { return typeof v === 'string' ? v.slice(0, max) : ''; }

  function cleanCard(c) {
    const art = c && c.art || {};
    const img = RB.util.safeImage(art.img);
    return {
      id: str(c.id, 60),
      cat: str(c.cat, 60) || 'mycards',
      word: str(c.word, 40).trim() || 'Word',
      art: img ? { img } : { e: str(art.e, 16) || '⭐' },
      say: str(c.say, 80),
      spell: str(c.spell, 40).toUpperCase(),
      def: (Array.isArray(c.def) ? c.def : []).map((s) => str(s, 120)).filter(Boolean).slice(0, 4),
      sentence: str(c.sentence, 160),
      custom: true
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      const s = fresh();
      if (Array.isArray(d.custom)) s.custom = d.custom.filter((c) => c && typeof c.id === 'string').map(cleanCard);
      if (Array.isArray(d.customCats)) s.customCats = d.customCats.filter((c) => c && typeof c.id === 'string').map((c) => ({ id: str(c.id, 60), name: str(c.name, 40) || 'My Category', icon: str(c.icon, 16) || '📁', custom: true }));
      if (Array.isArray(d.favorites)) s.favorites = d.favorites.filter((x) => typeof x === 'string').slice(0, 1000);
      if (d.prefs && typeof d.prefs === 'object') {
        Object.keys(DEFAULT_PREFS).forEach((k) => {
          if (typeof d.prefs[k] === typeof DEFAULT_PREFS[k]) s.prefs[k] = d.prefs[k];
        });
      }
      // Teacher's corrections for how a letter is spoken (Settings → Check letter sounds)
      if (d.prefs && d.prefs.letters && typeof d.prefs.letters === 'object') {
        LETTERS.split('').forEach((L) => { const v = d.prefs.letters[L]; if (typeof v === 'string' && v.trim()) s.prefs.letters[L] = v.trim().slice(0, 20); });
      }
      state = s;
    } catch (e) {
      state = fresh();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      RB.toast('⚠️ Could not save: browser storage is full.');
      return false;
    }
  }

  function commit() {
    const ok = save();
    listeners.forEach((fn) => fn(state));
    return ok;
  }

  /* ---------- custom cards ---------- */

  function normalize(c) {
    const card = RB.vocab.normalize(cleanCard(c), { id: c.cat || 'mycards' });
    card.custom = true;
    return card;
  }

  function customCards() { return state.custom.map(normalize); }

  function saveCard(data) {
    const card = cleanCard(Object.assign({}, data, { id: data.id || 'u-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6) }));
    const i = state.custom.findIndex((c) => c.id === card.id);
    const before = i >= 0 ? state.custom[i] : null;
    if (i >= 0) state.custom[i] = card; else state.custom.push(card);
    if (!save()) {
      if (before) state.custom[i] = before; else state.custom.pop();
      return null;
    }
    listeners.forEach((fn) => fn(state));
    return normalize(card);
  }

  function deleteCard(id) {
    state.custom = state.custom.filter((c) => c.id !== id);
    state.favorites = state.favorites.filter((f) => f !== id);
    commit();
  }

  function addCategory(name, icon) {
    const cat = { id: 'uc-' + Date.now().toString(36), name: str(name, 40).trim() || 'My Category', icon: str(icon, 16) || '📁', custom: true };
    state.customCats.push(cat);
    commit();
    return cat;
  }

  /* ---------- favorites & prefs ---------- */

  function isFav(id) { return state.favorites.includes(id); }

  function toggleFav(id) {
    if (isFav(id)) state.favorites = state.favorites.filter((f) => f !== id);
    else state.favorites.push(id);
    commit();
    return isFav(id);
  }

  /** Set (or clear, with empty text) how a letter is spoken. */
  function setLetter(L, text) {
    const t = String(text || '').trim().slice(0, 20);
    if (t) state.prefs.letters[L] = t; else delete state.prefs.letters[L];
    save();
  }

  function resetLetters() {
    state.prefs.letters = {};
    save();
  }

  function setPref(k, v) {
    state.prefs[k] = v;
    commit();
  }

  /* ---------- decks ---------- */

  function findCard(id) {
    return RB.vocab.allCards().find((c) => c.id === id) || customCards().find((c) => c.id === id) || null;
  }

  function category(id) {
    if (id === 'favorites') return { id, name: 'My Favorites', icon: '⭐', theme: 'favorites', desc: 'Cards you starred' };
    if (id === 'mycards') return { id, name: 'My Cards', icon: '✏️', theme: 'mycards', desc: 'Cards you made yourself' };
    if (id === 'random') return { id, name: 'Random Mix', icon: '🎲', theme: 'random', desc: 'Cards from every category' };
    return RB.vocab.get(id) || state.customCats.find((c) => c.id === id) || null;
  }

  function deck(id) {
    const custom = customCards();
    if (id === 'favorites') return state.favorites.map(findCard).filter(Boolean);
    if (id === 'mycards') return custom;
    if (id === 'random') return RB.util.shuffle(RB.vocab.allCards().concat(custom));
    const cat = RB.vocab.get(id);
    return (cat ? cat.cards : []).concat(custom.filter((c) => c.cat === id));
  }

  /** Every category a custom card can be put in. */
  function pickableCategories() {
    return [{ id: 'mycards', name: 'My Cards', icon: '✏️' }]
      .concat(state.customCats)
      .concat(RB.vocab.categories.map((c) => ({ id: c.id, name: c.name, icon: c.icon })));
  }

  load();

  RB.learnStore = {
    get state() { return state; },
    get prefs() { return state.prefs; },
    subscribe: (fn) => listeners.push(fn),
    saveCard, deleteCard, customCards, addCategory,
    isFav, toggleFav, setPref, setLetter, resetLetters,
    findCard, category, deck, pickableCategories,
    reload: load
  };
})(window.RB);
