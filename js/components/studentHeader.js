/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/* Student Header: avatar, big editable student name, welcome message. */
(function (RB) {
  'use strict';

  const U = RB.util;
  let root;
  let editing = false;

  function init() {
    root = document.getElementById('studentHeader');

    root.addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'avatar') {
        RB.store.nextAvatar();
        const a = root.querySelector('.avatar');
        if (a) { a.classList.remove('boing'); void a.offsetWidth; a.classList.add('boing'); }
      }
      if (act.dataset.act === 'edit') startEdit();
    });

    root.addEventListener('submit', (e) => {
      e.preventDefault();
      finishEdit(true);
    });

    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && editing) { e.preventDefault(); finishEdit(false); }
    });

    root.addEventListener('focusout', (e) => {
      if (editing && e.target.classList.contains('name-input')) {
        // Let a click on "Save" register first.
        setTimeout(() => { if (editing) finishEdit(true); }, 120);
      }
    });
  }

  function startEdit() {
    editing = true;
    render(true);
    const input = root.querySelector('.name-input');
    if (input) { input.focus(); input.select(); }
  }

  function finishEdit(saveIt) {
    if (!editing) return;
    const input = root.querySelector('.name-input');
    editing = false;
    if (saveIt && input) {
      const name = input.value.trim();
      RB.store.setName(name); // triggers render
      if (name) RB.toast('👋 Hello, ' + name + '!');
    } else {
      render(true);
    }
  }

  function welcomeText(state) {
    const total = RB.board.displayTotal();
    if (!total) return "Let's collect some rewards! ✨";
    const who = state.studentName ? U.escapeHtml(state.studentName) : 'You';
    return who + ' ' + (state.studentName ? 'has' : 'have') + ' <b>' + total + '</b> reward' + (total === 1 ? '' : 's') + '! Keep going! 🚀';
  }

  function render(force) {
    if (editing && !force) return; // don't wipe what the teacher is typing
    const s = RB.store.state;
    const name = s.studentName;
    const nameBlock = editing
      ? '<form class="name-form" autocomplete="off">' +
          '<input class="name-input" maxlength="24" value="' + U.escapeHtml(name) + '" placeholder="Type the student\'s name" aria-label="Student name">' +
          '<button type="submit" class="name-save">' + RB.icon('check') + '<span>Save</span></button>' +
        '</form>'
      : '<button type="button" class="student-name' + (name ? '' : ' empty') + '" data-act="edit" title="Click to edit the name">' +
          '<span class="name-text">' + (name ? U.escapeHtml(name) : 'Add name') + '</span>' +
          '<span class="pencil">' + RB.icon('pencil') + '</span>' +
        '</button>';

    root.innerHTML =
      '<button type="button" class="avatar" data-act="avatar" title="Tap to change the avatar" aria-label="Change avatar">' +
        '<span>' + U.escapeHtml(s.avatar) + '</span>' +
      '</button>' +
      '<div class="student-info">' +
        '<div class="student-label">STUDENT NAME:</div>' +
        nameBlock +
        '<div class="welcome">' + welcomeText(s) + '</div>' +
      '</div>' +
      '<div class="mascot" aria-hidden="true">' +
        '<div class="bubble">Great English!</div>' +
        '<div class="mascot-face">🦉</div>' +
      '</div>';
  }

  RB.studentHeader = { init, render, startEdit, isEditing: () => editing };
})(window.RB);
