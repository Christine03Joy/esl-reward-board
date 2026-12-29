/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/* Settings and Controls: Undo, Sound, Fullscreen, New Student, Clear All, Add Custom Reward. */
(function (RB) {
  'use strict';

  let bar;

  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function fsSupported() {
    const el = document.documentElement;
    return !!((document.fullscreenEnabled || document.webkitFullscreenEnabled) && (el.requestFullscreen || el.webkitRequestFullscreen));
  }

  function toggleFullscreen() {
    try {
      if (fsElement()) {
        (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      } else {
        const el = document.documentElement;
        const p = (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
        if (p && p.catch) p.catch(() => RB.toast('Fullscreen is not allowed in this window.'));
      }
    } catch (e) {
      RB.toast('Fullscreen is not available here.');
    }
  }

  function init() {
    bar = document.getElementById('controls');

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn || btn.disabled) return;
      RB.sound.unlock();
      switch (btn.dataset.action) {
        case 'undo': RB.app.undo(); break;
        case 'sound': RB.app.toggleSound(); break;
        case 'fullscreen': toggleFullscreen(); break;
        case 'new-student': RB.modals.newStudent(); break;
        case 'clear': RB.app.clearAll(); break;
        case 'add-custom': RB.modals.customReward(); break;
        case 'about': RB.modals.about(); break;
      }
    });

    document.addEventListener('fullscreenchange', render);
    document.addEventListener('webkitfullscreenchange', render);

    // Keyboard shortcuts (ignored while typing).
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (/INPUT|TEXTAREA|SELECT/.test(tag) || document.querySelector('.modal-backdrop')) return;
      if (document.body.classList.contains('on-learn')) return; // only on the Reward Board
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); RB.app.undo(); }
    });
  }

  function render() {
    const s = RB.store.state;
    const canUndo = s.history.length > 0;
    const fs = !!fsElement();
    bar.innerHTML =
      '<button type="button" class="ctl" data-action="undo"' + (canUndo ? '' : ' disabled') + ' title="Undo the last reward (Ctrl+Z)">' +
        RB.icon('undo') + '<span>Undo</span></button>' +
      '<button type="button" class="ctl' + (s.sound ? ' on' : '') + '" data-action="sound" aria-pressed="' + s.sound + '" title="Turn celebration sounds ' + (s.sound ? 'off' : 'on') + '">' +
        RB.icon(s.sound ? 'volume' : 'mute') + '<span>' + (s.sound ? 'Sound On' : 'Sound Off') + '</span></button>' +
      (fsSupported()
        ? '<button type="button" class="ctl" data-action="fullscreen" title="' + (fs ? 'Exit fullscreen' : 'Fullscreen for screen sharing') + '">' +
            RB.icon(fs ? 'minimize' : 'maximize') + '<span>' + (fs ? 'Exit Full' : 'Fullscreen') + '</span></button>'
        : '') +
      '<button type="button" class="ctl ctl-primary" data-action="new-student" title="Start a fresh board for a new student">' +
        RB.icon('userPlus') + '<span>New Student</span></button>';

    const clearBtn = document.querySelector('[data-action="clear"]');
    if (clearBtn) clearBtn.disabled = RB.store.total() === 0;
  }

  RB.controls = { init, render, toggleFullscreen };
})(window.RB);
