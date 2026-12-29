/* Main Application: builds the page, wires components together, handles actions. */
(function (RB) {
  'use strict';

  function decorations() {
    const flags = ['#FF5FA2', '#FFD23F', '#4F8CFF', '#8B5CF6', '#3DDC97', '#FF8A3D'];
    let bunting = '';
    for (let i = 0; i < 28; i++) bunting += '<i style="--c:' + flags[i % flags.length] + '"></i>';
    const items = [
      ['☁️', 'd1'], ['☁️', 'd2'], ['☁️', 'd3'], ['⭐', 'd4'], ['📚', 'd5'], ['✏️', 'd6'],
      ['🍎', 'd7'], ['🎨', 'd8'], ['🌟', 'd9'], ['🔤', 'd10'], ['🎈', 'd11'], ['📐', 'd12']
    ];
    return (
      '<div class="classroom-bg" aria-hidden="true">' +
        '<div class="bunting">' + bunting + '</div>' +
        items.map(([e, c]) => '<span class="deco ' + c + '">' + e + '</span>').join('') +
        '<div class="floor"></div>' +
      '</div>'
    );
  }

  function shell() {
    return (
      decorations() +
      '<div class="app">' +
        '<header class="topbar">' +
          '<div class="brand">' +
            '<span class="brand-logo" aria-hidden="true">⭐</span>' +
            '<div><h1>Star Class</h1><p>Virtual English Classroom</p></div>' +
          '</div>' +
          '<nav class="main-nav" aria-label="Sections">' +
            '<a class="nav-tab" href="#/board" data-view="board">' + RB.util.emojiImg('🏆', 'nav-ico') + '<span>Reward Board</span></a>' +
            '<a class="nav-tab" href="#/learn" data-view="learn">' + RB.util.emojiImg('📚', 'nav-ico') + '<span>Flashcard Classroom</span></a>' +
          '</nav>' +
          '<a class="student-chip" id="studentChip" href="#/board" title="Open the Reward Board"></a>' +
          '<div class="controls" id="controls" role="toolbar" aria-label="Reward Board controls"></div>' +
        '</header>' +
        '<div class="view view-board" id="viewBoard">' +
        '<aside class="sidebar" aria-label="Rewards">' +
          '<h2 class="sidebar-title"><span aria-hidden="true">🏆</span> CHOOSE A REWARD</h2>' +
          '<div class="reward-grid" id="rewardGrid"></div>' +
          '<div class="sidebar-actions">' +
            '<button type="button" class="btn btn-clear" data-action="clear">' + RB.icon('trash') + '<span>Clear All</span></button>' +
            '<button type="button" class="btn btn-add" data-action="add-custom">' + RB.icon('plus') + '<span>Add Custom Reward</span></button>' +
          '</div>' +
        '</aside>' +
        '<main class="board-area">' +
          '<section class="student-header" id="studentHeader" aria-label="Student"></section>' +
          '<section class="board" id="board" aria-label="Reward collection" aria-live="polite"></section>' +
        '</main>' +
        '</div>' +
        '<div class="view view-learn" id="viewLearn" hidden></div>' +
        '<footer class="app-footer"><button type="button" class="brand-credit" data-action="about" title="About this app">' +
          '<img src="' + (window.RB_ASSET_BASE || '') + 'assets/brand/logo-mark.png" alt="CP logo" draggable="false">' +
          '<span>© 2026 Christine Joy Portuguez · All rights reserved</span></button></footer>' +
      '</div>' +
      '<div id="celebration" class="celebration" aria-hidden="true"></div>' +
      '<div id="milestone" class="milestone" aria-hidden="true"></div>' +
      '<canvas id="confetti" class="confetti" aria-hidden="true"></canvas>' +
      '<div id="modalRoot"></div>' +
      '<div id="toast" class="toast" role="status" aria-live="polite"></div>'
    );
  }

  function renderChip() {
    const s = RB.store.state;
    const chip = document.getElementById('studentChip');
    if (!chip) return;
    chip.innerHTML = '<span class="chip-avatar">' + RB.util.escapeHtml(s.avatar) + '</span>' +
      '<span class="chip-name">' + (s.studentName ? RB.util.escapeHtml(s.studentName) : 'Student') + '</span>' +
      '<span class="chip-stars">' + RB.util.emojiImg('⭐', 'chip-star') + '<b>' + RB.board.displayTotal() + '</b></span>';
  }

  function renderAll() {
    RB.sidebar.render();
    RB.studentHeader.render();
    RB.board.render();
    RB.controls.render();
    renderChip();
  }

  /* ---------- Navigation between the two sections (hash router) ---------- */

  let currentView = '';

  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const view = parts[0] === 'learn' ? 'learn' : 'board';
    const changed = view !== currentView;
    if (changed && currentView === 'learn') RB.classroom.leave();
    currentView = view;
    document.body.classList.toggle('on-learn', view === 'learn');
    document.body.classList.toggle('on-board', view === 'board');
    document.getElementById('viewBoard').hidden = view !== 'board';
    document.getElementById('viewLearn').hidden = view !== 'learn';
    document.querySelectorAll('.nav-tab').forEach((t) => {
      const on = t.dataset.view === view;
      t.classList.toggle('active', on);
      if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
    if (view === 'learn') RB.classroom.open(parts.slice(1));
    else if (changed) RB.board.render();
    try { localStorage.setItem((window.RB_STORAGE_KEY || 'esl-reward-board:v1') + ':view', view); } catch (e) { /* ignore */ }
  }

  /* ---------- Actions ---------- */

  function giveReward(id) {
    const reward = RB.store.findReward(id);
    if (!reward) return;
    RB.sound.unlock();
    RB.sound.reward();
    RB.board.addPending(id);
    const result = RB.store.give(id); // saves + re-renders
    if (!result) { RB.board.dropPending(id); return; }
    RB.board.reveal(id);
    RB.celebration.show(reward, result.milestone);
  }

  function undo() {
    const s = RB.store.state;
    const id = s.history[s.history.length - 1];
    if (!id) { RB.toast('Nothing to undo.'); return; }
    RB.celebration.cancel(id);
    RB.board.dropPending(id);
    RB.store.undo();
    const r = RB.store.findReward(id);
    RB.sound.pop();
    RB.toast('↩️ Removed 1 ' + (r ? (r.emoji || '') + ' ' + r.name : 'reward'));
  }

  function toggleSound() {
    RB.store.setSound(!RB.store.state.sound);
    if (RB.store.state.sound) RB.sound.pop();
    RB.toast(RB.store.state.sound ? '🔊 Sounds on' : '🔇 Sounds off');
  }

  function clearAll() {
    const total = RB.store.total();
    if (!total) { RB.toast('The board is already empty.'); return; }
    const who = RB.store.state.studentName;
    RB.modals.confirm({
      title: 'Clear all rewards?',
      art: '🧹',
      message: 'This removes all <b>' + total + '</b> reward' + (total === 1 ? '' : 's') + (who ? ' from <b>' + RB.util.escapeHtml(who) + '</b>\'s board' : ' from the board') + '. This cannot be undone.',
      okText: 'Yes, clear the board',
      cancelText: 'Keep rewards',
      danger: true
    }).then((ok) => {
      if (!ok) return;
      RB.celebration.cancelAll();
      RB.board.reset();
      RB.store.clearBoard();
      RB.toast('🧹 Board cleared. Fresh start!');
    });
  }

  function startNewStudent(name) {
    RB.celebration.cancelAll();
    RB.board.reset();
    RB.store.newStudent(name);
    RB.toast(name ? '🎒 Welcome, ' + name + '!' : '🎒 New board ready!');
    if (!name) RB.studentHeader.startEdit();
  }

  function removeCustomReward(id) {
    const r = RB.store.findReward(id);
    if (!r) return;
    const onBoard = RB.store.state.counts[id] > 0;
    RB.modals.confirm({
      title: 'Remove "' + r.name + '"?',
      art: RB.util.rewardVisual(r),
      message: 'This removes the custom reward from the sidebar.' + (onBoard ? ' Rewards already on the board stay until you clear it.' : ''),
      okText: 'Remove',
      danger: true
    }).then((ok) => {
      if (!ok) return;
      RB.store.removeCustom(id);
      RB.toast('Removed "' + r.name + '"');
    });
  }

  function init() {
    const root = document.getElementById('root');
    root.innerHTML = shell();
    console.info('%c⭐ Star Class © 2026 Christine Joy Portuguez. All rights reserved.', 'font-weight:bold;font-size:13px');
    RB.confetti.init();
    RB.sidebar.init();
    RB.studentHeader.init();
    RB.board.init();
    RB.celebration.init();
    RB.controls.init();
    RB.classroom.init();
    RB.store.subscribe(renderAll);
    renderAll();

    // Open the section used last time (or the one in the URL).
    if (!location.hash) {
      let last = 'board';
      try { last = localStorage.getItem((window.RB_STORAGE_KEY || 'esl-reward-board:v1') + ':view') || 'board'; } catch (e) { /* ignore */ }
      history.replaceState(null, '', '#/' + (last === 'learn' ? 'learn' : 'board'));
    }
    window.addEventListener('hashchange', route);
    route();
    document.documentElement.classList.add('ready');

    // Offline support on the live site (service workers don't run from file://).
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !window.RB_STORAGE_KEY) {
      navigator.serviceWorker.register('sw.js').catch(() => { /* offline mode just won't be available */ });
    }
  }

  RB.app = { init, giveReward, undo, toggleSound, clearAll, startNewStudent, removeCustomReward, renderChip };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window.RB);
