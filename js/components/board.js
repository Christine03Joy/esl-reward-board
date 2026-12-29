/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * Reward Collection Board.
 * Rewards that are still "flying" from the celebration are tracked as pending,
 * so the count goes up at the moment the reward stamps onto the board.
 * The real count is saved immediately, so fast clicking never loses a reward.
 */
(function (RB) {
  'use strict';

  const U = RB.util;
  const MAX_MINI = 12;
  let root;
  let pending = {};
  let generation = 0;
  let shown = new Set();

  function init() {
    root = document.getElementById('board');
  }

  function addPending(id) { pending[id] = (pending[id] || 0) + 1; }
  function dropPending(id) { if (pending[id] > 0) pending[id] -= 1; }

  function displayCount(id) {
    return Math.max(0, (RB.store.state.counts[id] || 0) - (pending[id] || 0));
  }

  /** Total currently shown on the board (excludes rewards still flying). */
  function displayTotal() {
    return RB.store.state.order.reduce((sum, id) => sum + displayCount(id), 0);
  }

  function progressHtml(total) {
    const ms = RB.store.MILESTONES;
    const next = ms.find((m) => m.at > total);
    if (!next) {
      return '<div class="progress"><div class="progress-text">🏅 Legendary! ' + total + ' rewards!</div>' +
        '<div class="progress-bar"><span style="width:100%"></span></div></div>';
    }
    const prevIdx = ms.indexOf(next) - 1;
    const prev = prevIdx >= 0 ? ms[prevIdx].at : 0;
    const pct = Math.round(((total - prev) / (next.at - prev)) * 100);
    const left = next.at - total;
    return '<div class="progress" title="Next milestone at ' + next.at + ' rewards">' +
      '<div class="progress-text">🎯 ' + left + ' more to reach <b>' + next.at + '</b> ' + next.emoji + '</div>' +
      '<div class="progress-bar"><span style="width:' + pct + '%"></span></div></div>';
  }

  function tileHtml(id) {
    const reward = RB.store.findReward(id);
    if (!reward) return '';
    const n = displayCount(id);
    const ghost = n === 0;
    const isNew = !ghost && !shown.has(id);
    const color = RB.rewardColor(id);
    let minis = '';
    const miniCount = Math.min(n, MAX_MINI);
    for (let i = 0; i < miniCount; i++) minis += '<span class="mini">' + U.rewardVisual(reward) + '</span>';
    if (n > MAX_MINI) minis += '<span class="mini-more">+' + (n - MAX_MINI) + '</span>';
    return (
      '<div class="tile' + (ghost ? ' ghost' : '') + (isNew ? ' tile-new' : '') + '" data-id="' + U.escapeHtml(id) + '" style="--tile-bg:' + color.bg + ';--tile-edge:' + color.edge + '">' +
        '<div class="tile-icon">' + U.rewardVisual(reward) + '</div>' +
        '<div class="tile-count" aria-label="' + n + ' ' + U.escapeHtml(reward.name) + '">x' + n + '</div>' +
        '<div class="tile-name">' + U.escapeHtml(reward.name) + '</div>' +
        '<div class="tile-minis" aria-hidden="true">' + minis + '</div>' +
      '</div>'
    );
  }

  function render() {
    const s = RB.store.state;
    const ids = s.order.filter((id) => (s.counts[id] || 0) > 0);
    const total = ids.reduce((sum, id) => sum + displayCount(id), 0);
    const who = s.studentName ? U.escapeHtml(s.studentName) + "'s" : 'My';

    let body;
    if (!ids.length) {
      body =
        '<div class="board-empty">' +
          '<div class="empty-art" aria-hidden="true"><span>⭐</span><span>🍭</span><span>🎁</span></div>' +
          '<h3>Your rewards will appear here!</h3>' +
          '<p>Answer questions, speak English, and collect stars, candy, and more! 🌈</p>' +
          '<div class="empty-slots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' +
        '</div>';
    } else {
      body = '<div class="tiles">' + ids.map(tileHtml).join('') + '</div>';
    }

    root.innerHTML =
      '<div class="board-top">' +
        '<h2 class="board-title"><span class="bt-star">⭐</span> ' + who + ' Reward Collection</h2>' +
        '<div class="board-total"><span class="total-num">' + total + '</span><span class="total-label">reward' + (total === 1 ? '' : 's') + '</span></div>' +
      '</div>' +
      progressHtml(total) +
      body;

    shown = new Set(ids.filter((id) => displayCount(id) > 0));
  }

  function tileEl(id) {
    const safe = window.CSS && CSS.escape ? CSS.escape(id) : id;
    return root.querySelector('.tile[data-id="' + safe + '"]');
  }

  /** Make sure the target tile is on screen (desktop: board scrolls inside itself). */
  function reveal(id) {
    const t = tileEl(id);
    if (t && window.innerWidth > 900 && t.scrollIntoView) t.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  /** Fly a copy of the big reward from the celebration to its tile, then stamp it. */
  function flyTo(reward, fromRect) {
    const gen = generation;
    let landed = false;
    const done = () => { if (!landed) { landed = true; land(reward.id, gen); } };
    const tile = tileEl(reward.id);
    // Board hidden (teacher is on the Flashcard Classroom): just add it, no flight.
    if (!tile || !tile.getClientRects().length || !document.body.animate || !fromRect) { done(); return; }

    let size = fromRect.width;
    let cx = fromRect.left + fromRect.width / 2;
    let cy = fromRect.top + fromRect.height / 2;
    if (size < 40) { size = 160; cx = window.innerWidth / 2; cy = window.innerHeight * 0.4; }

    const icon = tile.querySelector('.tile-icon') || tile;
    const tr = icon.getBoundingClientRect();
    const dx = tr.left + tr.width / 2 - cx;
    const dy = tr.top + tr.height / 2 - cy;
    const end = Math.max(0.2, tr.height / size);

    const duration = U.reducedMotion() ? 250 : 620;
    const flyer = document.createElement('div');
    flyer.className = 'flyer';
    flyer.innerHTML = U.rewardVisual(reward);
    flyer.style.width = size + 'px';
    flyer.style.height = size + 'px';
    flyer.style.left = cx - size / 2 + 'px';
    flyer.style.top = cy - size / 2 + 'px';
    flyer.style.fontSize = size * 0.82 + 'px';
    document.body.appendChild(flyer);

    const anim = flyer.animate([
      { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: 'translate(' + dx * 0.45 + 'px,' + (dy * 0.45 - 90) + 'px) scale(' + (0.4 + end) + ') rotate(-18deg)', opacity: 1, offset: 0.5 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + end * 1.5 + ') rotate(6deg)', opacity: 1, offset: 0.86 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + end + ') rotate(0deg)', opacity: 0.2 }
    ], { duration: duration, easing: 'cubic-bezier(.55,0,.35,1)' });

    const finish = () => { flyer.remove(); done(); };
    anim.onfinish = finish;
    anim.oncancel = finish;
    // Backup: animations pause in background tabs, but the reward must still land.
    setTimeout(finish, duration + 200);
  }

  function land(id, gen) {
    if (gen !== generation) return; // board was cleared meanwhile
    dropPending(id);
    render();
    RB.studentHeader.render();
    if (RB.app && RB.app.renderChip) RB.app.renderChip();
    const t = tileEl(id);
    if (t) {
      t.classList.add('stamp');
      const r = t.getBoundingClientRect();
      RB.confetti.burst({ x: r.left + r.width / 2, y: r.top + r.height * 0.4, count: 26, speed: 6, size: 5 });
    }
    RB.sound.stamp();
  }

  /** Forget everything in flight (used by Clear All / New Student). */
  function reset() {
    generation++;
    pending = {};
    shown = new Set();
    document.querySelectorAll('.flyer').forEach((f) => f.remove());
  }

  RB.board = { init, render, displayTotal, addPending, dropPending, flyTo, reveal, reset };
})(window.RB);
