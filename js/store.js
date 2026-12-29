/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * App state + localStorage persistence.
 * Each reward type keeps its own count (a star and a candy stay separate).
 */
(function (RB) {
  'use strict';

  const KEY = window.RB_STORAGE_KEY || 'esl-reward-board:v1';
  const HISTORY_LIMIT = 500;

  const DEFAULT_REWARDS = [
    { id: 'star', emoji: '⭐', name: 'Star' },
    { id: 'ice-cream', emoji: '🍦', name: 'Ice Cream' },
    { id: 'cake', emoji: '🎂', name: 'Cake' },
    { id: 'cookies', emoji: '🍪', name: 'Cookies' },
    { id: 'heart', emoji: '❤️', name: 'Heart' },
    { id: 'candy', emoji: '🍬', name: 'Candy' },
    { id: 'lollipop', emoji: '🍭', name: 'Lollipop' },
    { id: 'gift', emoji: '🎁', name: 'Gift' },
    { id: 'trophy', emoji: '🏆', name: 'Trophy' },
    { id: 'rainbow', emoji: '🌈', name: 'Rainbow' },
    { id: 'butterfly', emoji: '🦋', name: 'Butterfly' },
    { id: 'teddy-bear', emoji: '🧸', name: 'Teddy Bear' },
    { id: 'flower', emoji: '🌸', name: 'Flower' },
    { id: 'cat', emoji: '🐱', name: 'Cute Cat' },
    { id: 'dog', emoji: '🐶', name: 'Cute Dog' }
  ].map((r) => Object.freeze(Object.assign(r, { custom: false })));

  /** Special celebrations. Each fires once, when the total hits exactly `at`. */
  const MILESTONES = [
    { at: 5, title: "YOU'RE DOING AMAZING!", emoji: '🌟' },
    { at: 10, title: 'SUPERSTAR ACHIEVEMENT!', emoji: '🏅' },
    { at: 15, title: 'INCREDIBLE WORK!', emoji: '🚀' },
    { at: 20, title: 'YOU ARE A CHAMPION!', emoji: '🏆' },
    { at: 25, title: 'UNSTOPPABLE!', emoji: '⚡' },
    { at: 30, title: 'REWARD MASTER!', emoji: '👑' },
    { at: 40, title: 'LEGENDARY LEARNER!', emoji: '🦄' },
    { at: 50, title: 'ENGLISH HERO!', emoji: '🦸' }
  ];

  const AVATARS = ['🧒', '👧', '👦', '🐼', '🦊', '🐰', '🦁', '🐯', '🐨', '🦄', '🐸', '🐵', '🐧', '🐻'];

  function fresh() {
    return {
      studentName: '',
      avatar: '🧒',
      customRewards: [],
      counts: {},
      order: [],
      history: [],
      milestonesDone: [],
      sound: true
    };
  }

  let state = fresh();
  const listeners = [];
  let warnedSaveFail = false;

  function str(v, max) { return typeof v === 'string' ? v.slice(0, max) : ''; }

  function sanitize(d) {
    const s = fresh();
    if (!d || typeof d !== 'object') return s;
    s.studentName = str(d.studentName, 24);
    s.avatar = str(d.avatar, 8) || '🧒';
    s.sound = d.sound !== false;
    if (Array.isArray(d.customRewards)) {
      s.customRewards = d.customRewards
        .filter((r) => r && typeof r.id === 'string' && typeof r.name === 'string')
        .map((r) => ({
          id: r.id.slice(0, 40),
          name: str(r.name, 24) || 'Reward',
          emoji: str(r.emoji, 16),
          image: RB.util.safeImage(r.image),
          custom: true,
          hidden: !!r.hidden
        }));
    }
    const known = new Set(DEFAULT_REWARDS.map((r) => r.id).concat(s.customRewards.map((r) => r.id)));
    if (d.counts && typeof d.counts === 'object') {
      Object.keys(d.counts).forEach((id) => {
        const n = Math.floor(Number(d.counts[id]));
        if (known.has(id) && n > 0) s.counts[id] = n;
      });
    }
    s.order = (Array.isArray(d.order) ? d.order : []).filter((id, i, a) => s.counts[id] && a.indexOf(id) === i);
    Object.keys(s.counts).forEach((id) => { if (!s.order.includes(id)) s.order.push(id); });
    s.history = (Array.isArray(d.history) ? d.history : []).filter((id) => s.counts[id]).slice(-HISTORY_LIMIT);
    s.milestonesDone = (Array.isArray(d.milestonesDone) ? d.milestonesDone : []).filter((n) => typeof n === 'number');
    return s;
  }

  function load() {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) state = sanitize(JSON.parse(raw));
    } catch (e) {
      state = fresh();
    }
  }

  function save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
      warnedSaveFail = false;
      return true;
    } catch (e) {
      if (!warnedSaveFail) RB.toast('⚠️ This browser could not save the board (storage full or blocked).');
      warnedSaveFail = true;
      return false;
    }
  }

  function commit() {
    save();
    listeners.forEach((fn) => fn(state));
  }

  function subscribe(fn) { listeners.push(fn); }

  function allRewards(includeHidden) {
    return DEFAULT_REWARDS.concat(state.customRewards.filter((r) => includeHidden || !r.hidden));
  }

  function findReward(id) {
    return allRewards(true).find((r) => r.id === id) || null;
  }

  function total() {
    return Object.keys(state.counts).reduce((sum, id) => sum + state.counts[id], 0);
  }

  /** Give one reward. Returns { reward, total, milestone } or null. */
  function give(id) {
    const reward = findReward(id);
    if (!reward) return null;
    state.counts[id] = (state.counts[id] || 0) + 1;
    if (!state.order.includes(id)) state.order.push(id);
    state.history.push(id);
    if (state.history.length > HISTORY_LIMIT) state.history.shift();
    const t = total();
    const milestone = MILESTONES.find((m) => m.at === t && !state.milestonesDone.includes(m.at)) || null;
    if (milestone) state.milestonesDone.push(milestone.at);
    commit();
    return { reward, total: t, milestone };
  }

  /** Remove the most recently given reward. Returns its id or null. */
  function undo() {
    const id = state.history.pop();
    if (!id) return null;
    if (state.counts[id] > 0) {
      state.counts[id] -= 1;
      if (!state.counts[id]) {
        delete state.counts[id];
        state.order = state.order.filter((x) => x !== id);
      }
    }
    // Undone rewards don't count, so a milestone above the new total can be earned again.
    const t = total();
    state.milestonesDone = state.milestonesDone.filter((m) => m <= t);
    commit();
    return id;
  }

  function resetBoardFields() {
    state.counts = {};
    state.order = [];
    state.history = [];
    state.milestonesDone = [];
    // Custom rewards removed while still on the board can now be dropped for good.
    state.customRewards = state.customRewards.filter((r) => !r.hidden);
  }

  function clearBoard() {
    resetBoardFields();
    commit();
  }

  function newStudent(name) {
    resetBoardFields();
    state.studentName = str(name, 24).trim();
    state.avatar = RB.util.pick(AVATARS, state.avatar);
    commit();
  }

  function setName(name) {
    state.studentName = str(name, 24).trim();
    commit();
  }

  function setAvatar(avatar) {
    state.avatar = avatar;
    commit();
  }

  function nextAvatar() {
    const i = AVATARS.indexOf(state.avatar);
    setAvatar(AVATARS[(i + 1) % AVATARS.length]);
  }

  function setSound(on) {
    state.sound = !!on;
    commit();
  }

  /** Add a custom reward. Returns the reward, or null if it could not be saved. */
  function addCustom(data) {
    const reward = {
      id: 'c-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      name: str(data.name, 24).trim() || 'Reward',
      emoji: str(data.emoji, 16).trim(),
      image: RB.util.safeImage(data.image),
      custom: true,
      hidden: false
    };
    if (!reward.emoji && !reward.image) reward.emoji = '⭐';
    state.customRewards.push(reward);
    if (!save()) {
      state.customRewards.pop();
      save();
      return null;
    }
    listeners.forEach((fn) => fn(state));
    return reward;
  }

  function removeCustom(id) {
    const i = state.customRewards.findIndex((r) => r.id === id);
    if (i < 0) return;
    // Keep it (hidden) while it is still on the board so the board can still show it.
    if (state.counts[id] || state.history.includes(id)) state.customRewards[i].hidden = true;
    else state.customRewards.splice(i, 1);
    commit();
  }

  load();

  RB.store = {
    get state() { return state; },
    MILESTONES,
    AVATARS,
    subscribe,
    allRewards,
    findReward,
    total,
    give,
    undo,
    clearBoard,
    newStudent,
    setName,
    setAvatar,
    nextAvatar,
    setSound,
    addCustom,
    removeCustom,
    reload: load
  };
})(window.RB);
