/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * Celebration Overlay + Milestone Celebration.
 * The overlay never blocks clicks (pointer-events: none), so the teacher can
 * keep giving rewards; a new reward replaces the current celebration and the
 * previous reward flies to the board straight away.
 */
(function (RB) {
  'use strict';

  const U = RB.util;

  const PHRASES = ['CONGRATULATIONS!', 'AMAZING JOB!', 'YOU DID IT!', 'WONDERFUL!', 'SUPERSTAR!', 'FANTASTIC WORK!', 'YOU ARE AWESOME!'];
  const PRAISE = ['Great job, {n}!', "You're amazing, {n}!", 'Wonderful work, {n}!', 'Way to go, {n}!', 'Keep shining, {n}!', 'Brilliant, {n}!', 'So proud of you, {n}!'];

  let el, msEl;
  let timers = [];
  let msTimers = [];
  let msHideTimer = 0;
  let current = null;
  let lastPhrase = '';
  let lastPraise = '';

  function timing() {
    return U.reducedMotion()
      ? { launch: 600, leave: 750, hide: 1000, ms: 2400 }
      : { launch: 1050, leave: 1300, hide: 1650, ms: 3300 };
  }

  function sparkles(n, cls) {
    let s = '';
    for (let i = 0; i < n; i++) {
      s += '<span class="' + cls + '" style="--a:' + Math.round((360 / n) * i) + 'deg;--d:' + (i % 4) * 0.12 + 's;--r:' + (i % 2 ? 1 : 0.78) + '">' + (i % 3 === 0 ? '✦' : i % 3 === 1 ? '★' : '✧') + '</span>';
    }
    return s;
  }

  function init() {
    el = document.getElementById('celebration');
    msEl = document.getElementById('milestone');

    el.innerHTML =
      '<div class="cel-backdrop"></div>' +
      '<div class="cel-stage">' +
        '<div class="cel-rays"></div>' +
        '<div class="cel-glow"></div>' +
        '<div class="cel-sparkles">' + sparkles(12, 'spark') + '</div>' +
        '<div class="cel-reward"></div>' +
        '<div class="cel-text">' +
          '<div class="cel-banner"><span class="cel-phrase"></span></div>' +
          '<div class="cel-earned"></div>' +
          '<div class="cel-praise"></div>' +
        '</div>' +
      '</div>';

    msEl.innerHTML =
      '<div class="ms-backdrop"></div>' +
      '<div class="ms-stage">' +
        '<div class="ms-rays"></div>' +
        '<div class="cel-sparkles ms-sparkles">' + sparkles(16, 'spark') + '</div>' +
        '<div class="ms-badge"><span class="ms-emoji"></span></div>' +
        '<div class="ms-ribbon"><span class="ms-title"></span></div>' +
        '<div class="ms-sub"></div>' +
        '<div class="ms-row"></div>' +
      '</div>';
  }

  function name() {
    return RB.store.state.studentName || 'superstar';
  }

  function clear(list) { list.forEach(clearTimeout); list.length = 0; }

  function launch(c) {
    if (!c || c.launched) return;
    c.launched = true;
    const rEl = el.querySelector('.cel-reward');
    const rect = rEl.getBoundingClientRect();
    rEl.classList.add('launched');
    RB.board.flyTo(c.reward, rect);
  }

  /** Show the big reward celebration. */
  function show(reward, milestone) {
    if (current && !current.launched) launch(current); // previous reward goes to the board now
    clear(timers);
    hideMilestone();

    const t = timing();
    lastPhrase = U.pick(PHRASES, lastPhrase);
    lastPraise = U.pick(PRAISE, lastPraise);

    const rEl = el.querySelector('.cel-reward');
    rEl.innerHTML = U.rewardVisual(reward);
    rEl.classList.remove('launched');
    el.querySelector('.cel-phrase').textContent = lastPhrase;
    el.querySelector('.cel-earned').textContent = U.earnedText(reward);
    el.querySelector('.cel-praise').textContent = lastPraise.replace('{n}', name());

    el.classList.remove('show', 'leaving');
    void el.offsetWidth; // restart CSS animations
    el.classList.add('show');

    RB.confetti.burst({ x: window.innerWidth / 2, y: window.innerHeight * 0.4, count: 90, speed: 13 });
    RB.confetti.rain(45);

    const c = { reward, launched: false };
    current = c;
    timers.push(setTimeout(() => launch(c), t.launch));
    timers.push(setTimeout(() => el.classList.add('leaving'), t.leave));
    timers.push(setTimeout(() => {
      el.classList.remove('show', 'leaving');
      if (current === c) current = null;
    }, t.hide));

    if (milestone) msTimers.push(setTimeout(() => showMilestone(milestone), t.hide + 80));
  }

  function showMilestone(m) {
    const s = RB.store.state;
    msEl.querySelector('.ms-emoji').textContent = m.emoji;
    msEl.querySelector('.ms-title').textContent = m.title;
    msEl.querySelector('.ms-sub').textContent = (s.studentName || 'You') + ' earned ' + m.at + ' rewards!';
    msEl.querySelector('.ms-row').innerHTML = s.order.slice(0, 8).map((id, i) => {
      const r = RB.store.findReward(id);
      return r ? '<span class="ms-item" style="--i:' + i + '">' + U.rewardVisual(r) + '</span>' : '';
    }).join('');

    msEl.classList.remove('show', 'leaving');
    void msEl.offsetWidth;
    msEl.classList.add('show');
    RB.sound.milestone();

    const W = window.innerWidth;
    const H = window.innerHeight;
    RB.confetti.rain(160);
    [[0.5, 0.35, 0], [0.2, 0.3, 250], [0.8, 0.3, 450], [0.35, 0.6, 700], [0.65, 0.6, 900]].forEach(([x, y, d]) => {
      msTimers.push(setTimeout(() => RB.confetti.burst({ x: W * x, y: H * y, count: 70, speed: 12 }), d));
    });

    clearTimeout(msHideTimer);
    msHideTimer = setTimeout(() => {
      msEl.classList.add('leaving');
      msHideTimer = setTimeout(() => msEl.classList.remove('show', 'leaving'), 400);
    }, timing().ms);
  }

  function hideMilestone() {
    if (!msEl.classList.contains('show')) return;
    clearTimeout(msHideTimer);
    msEl.classList.remove('show', 'leaving');
  }

  /** Undo: if the undone reward is still celebrating, stop it so it never lands. */
  function cancel(rewardId) {
    clear(msTimers);
    hideMilestone();
    if (current && !current.launched && current.reward.id === rewardId) {
      clear(timers);
      current.launched = true;
      current = null;
      el.classList.remove('show', 'leaving');
      return true;
    }
    return false;
  }

  /** Clear All / New Student: stop everything. */
  function cancelAll() {
    clear(timers);
    clear(msTimers);
    hideMilestone();
    current = null;
    el.classList.remove('show', 'leaving');
    RB.confetti.clear();
  }

  RB.celebration = { init, show, showMilestone, cancel, cancelAll, PHRASES };
})(window.RB);
