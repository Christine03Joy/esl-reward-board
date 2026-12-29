/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/* Flashcard dialogs: create/edit custom card, voice & display settings, quick reward picker. */
(function (RB) {
  'use strict';

  const U = RB.util;
  const LS = () => RB.learnStore;
  const PICKS = ['🍎', '🐶', '🚗', '🏠', '⚽', '📚', '🌞', '🎈', '🍰', '🐟', '🌳', '🚲', '✏️', '🎵', '🧸', '🦄'];

  /** Create (card = null) or edit a custom flashcard. onSaved(card) runs after saving. */
  function editor(card, onSaved) {
    const c = card || {};
    let image = (c.art && c.art.img) || '';
    const cats = LS().pickableCategories();
    const current = RB.classroom.state;
    const inDeck = RB.classroom.view === 'deck' && current && cats.some((x) => x.id === current.catId);
    const defaultCat = c.cat || (inDeck ? current.catId : 'mycards');
    const m = RB.modals.open({
      title: card ? '✏️ Edit Flashcard' : '✨ Create a Flashcard',
      className: 'modal-form modal-card-editor',
      body:
        '<form class="form" novalidate autocomplete="off">' +
          '<div class="form-grid">' +
            '<div class="form-fields">' +
              '<label class="field"><span class="field-label">Vocabulary word *</span><input name="word" maxlength="40" placeholder="e.g. Rocket" value="' + U.escapeHtml(c.word || '') + '" autofocus></label>' +
              '<label class="field"><span class="field-label">Category</span><select name="cat">' +
                cats.map((x) => '<option value="' + U.escapeHtml(x.id) + '"' + (x.id === defaultCat ? ' selected' : '') + '>' + U.escapeHtml(x.name) + '</option>').join('') +
                '<option value="__new">➕ New category…</option></select></label>' +
              '<div class="new-cat" hidden><label class="field"><span class="field-label">New category name</span><input name="catName" maxlength="40" placeholder="e.g. Toys"></label>' +
                '<label class="field"><span class="field-label">Category icon (emoji)</span><input name="catIcon" class="emoji-input" maxlength="16" placeholder="🧸"></label></div>' +
              '<div class="field"><span class="field-label">Picture: emoji or upload</span>' +
                '<div class="upload-row"><input name="emoji" class="emoji-input" maxlength="16" placeholder="🚀" value="' + U.escapeHtml((c.art && c.art.e) || '') + '" aria-label="Emoji">' +
                '<label class="btn btn-soft upload-btn">' + RB.icon('image') + '<span>Upload picture</span><input type="file" accept="image/*" class="file-input"></label>' +
                '<button type="button" class="link-btn" data-clear-img' + (image ? '' : ' hidden') + '>Remove picture</button></div>' +
                '<div class="emoji-picks">' + PICKS.map((e) => '<button type="button" class="emoji-pick" data-emoji="' + e + '">' + e + '</button>').join('') + '</div></div>' +
              '<label class="field"><span class="field-label">Pronunciation (what the voice says)</span><div class="upload-row"><input name="say" maxlength="80" placeholder="Same as the word" value="' + U.escapeHtml(c.say && c.say !== c.word ? c.say : '') + '"><button type="button" class="btn btn-soft" data-test-say>🔊 Test</button></div></label>' +
              '<label class="field"><span class="field-label">Spelling</span><input name="spell" maxlength="40" placeholder="Same as the word" value="' + U.escapeHtml(c.spell && c.word && c.spell !== c.word.toUpperCase() ? c.spell : '') + '"></label>' +
              '<label class="field"><span class="field-label">Simple definition (one short sentence per line)</span><textarea name="def" rows="3" maxlength="400" placeholder="A rocket goes to space.&#10;It is very fast.">' + U.escapeHtml((c.def || []).join('\n')) + '</textarea></label>' +
              '<label class="field"><span class="field-label">Example sentence</span><input name="sentence" maxlength="160" placeholder="The rocket goes to the moon." value="' + U.escapeHtml(c.sentence || '') + '"></label>' +
            '</div>' +
            '<div class="form-preview"><span class="field-label">Preview</span><div class="card-preview"></div></div>' +
          '</div>' +
          '<p class="form-error" role="alert"></p>' +
          '<div class="modal-actions">' +
            '<button type="button" class="btn btn-ghost" data-close>Cancel</button>' +
            '<button type="submit" class="btn btn-primary">' + RB.icon('check') + '<span>' + (card ? 'Save Changes' : 'Create Card') + '</span></button>' +
          '</div>' +
        '</form>'
    });

    const f = m.el.querySelector('form');
    const el = f.elements;
    const err = f.querySelector('.form-error');
    const prev = f.querySelector('.card-preview');
    const clearImg = f.querySelector('[data-clear-img]');

    function data() {
      const word = el.word.value.trim();
      return {
        id: c.id,
        cat: el.cat.value,
        word,
        art: image ? { img: image } : { e: el.emoji.value.trim() || '⭐' },
        say: el.say.value.trim() || word,
        spell: (el.spell.value.trim() || word).toUpperCase(),
        def: el.def.value.split('\n').map((s) => s.trim()).filter(Boolean),
        sentence: el.sentence.value.trim()
      };
    }

    function preview() {
      const d = data();
      const cardObj = RB.vocab.normalize(Object.assign({}, d, { word: d.word || 'Word' }), { id: d.cat });
      prev.innerHTML = '<div class="mini-card"><div class="fc-art scene-' + RB.classroom.themeOf(cardObj) + '">' + RB.art.render(cardObj) + '</div>' +
        '<div class="mini-word">' + U.escapeHtml(RB.classroom.display(cardObj.word)) + '</div>' +
        '<div class="mini-spell">' + U.escapeHtml(cardObj.spell.split('').join(' - ').replace(/ -   - /g, '   ')) + '</div></div>';
    }

    f.addEventListener('input', () => { err.textContent = ''; preview(); });
    el.cat.addEventListener('change', () => { f.querySelector('.new-cat').hidden = el.cat.value !== '__new'; });
    f.querySelectorAll('.emoji-pick').forEach((b) => b.addEventListener('click', () => { el.emoji.value = b.dataset.emoji; image = ''; clearImg.hidden = true; preview(); }));
    f.querySelector('.file-input').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      RB.modals.resizeImage(file, 360).then((url) => { image = url; clearImg.hidden = false; preview(); }).catch((x) => { err.textContent = x.message; });
    });
    clearImg.addEventListener('click', () => { image = ''; clearImg.hidden = true; preview(); });
    f.querySelector('[data-test-say]').addEventListener('click', () => {
      const d = data();
      if (!RB.speech.say(d.say || 'Hello')) RB.toast(RB.speech.supported ? 'Voice is turned off in Settings.' : 'This browser cannot speak.');
    });

    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = data();
      if (!d.word) { err.textContent = 'Please type the vocabulary word.'; el.word.focus(); return; }
      if (d.cat === '__new') {
        const name = el.catName.value.trim();
        if (!name) { err.textContent = 'Please name the new category.'; el.catName.focus(); return; }
        d.cat = LS().addCategory(name, el.catIcon.value.trim()).id;
      }
      const saved = LS().saveCard(d);
      if (!saved) { err.textContent = 'Could not save: browser storage is full. Try a smaller picture.'; return; }
      m.close();
      RB.toast(card ? '✅ Card updated' : '🎉 "' + saved.word + '" card created!');
      if (onSaved) onSaved(saved);
    });

    preview();
  }

  function settings(onChange) {
    const p = LS().prefs;
    const voices = RB.speech.voices;
    const best = RB.speech.best();
    const m = RB.modals.open({
      title: '⚙️ Flashcard Settings',
      className: 'modal-form modal-settings',
      body:
        '<div class="settings">' +
          (RB.speech.supported ? '' : '<p class="form-error">This browser does not support speech. Try Chrome, Edge or Safari.</p>') +
          row('voiceOn', '🔊 Pronunciation voice', 'Say words out loud', p.voiceOn) +
          '<label class="field"><span class="field-label">Voice</span><select name="voice"><option value="">Automatic (best available)' + (best ? ' – ' + U.escapeHtml(best.name) : '') + '</option>' +
            voices.map((v) => '<option value="' + U.escapeHtml(v.name) + '"' + (v.name === p.voice ? ' selected' : '') + '>' + U.escapeHtml(v.name + ' (' + v.lang + ')') + '</option>').join('') + '</select></label>' +
          row('slow', '🐢 Slow voice by default', 'Speak slowly for beginners', p.slow) +
          row('autoSay', '▶️ Say the word on each new card', 'When you press Next / Previous', p.autoSay) +
          row('caps', '🔠 CAPITAL letters', 'Show words as DOG instead of Dog', p.caps) +
          '<div class="modal-actions"><button type="button" class="btn btn-soft" data-test>🔊 Test voice</button><button type="button" class="btn btn-soft" data-letters>🔤 Check letter sounds</button><button type="button" class="btn btn-primary" data-close>Done</button></div>' +
          '<div class="shortcuts"><b>Keyboard shortcuts</b> (flashcards): ← → change card · Space flip · S say · F fullscreen · Esc exit fullscreen</div>' +
        '</div>'
    });
    function row(key, label, hint, on) {
      return '<label class="set-row"><span><b>' + label + '</b><small>' + hint + '</small></span><input type="checkbox" class="switch-input" name="' + key + '"' + (on ? ' checked' : '') + '></label>';
    }
    m.el.addEventListener('change', (e) => {
      const t = e.target;
      if (t.type === 'checkbox') LS().setPref(t.name, t.checked);
      if (t.name === 'voice') LS().setPref('voice', t.value);
      if (onChange) onChange();
    });
    m.el.querySelector('[data-letters]').addEventListener('click', () => { m.close(); letterCheck(); });
    m.el.querySelector('[data-test]').addEventListener('click', () => {
      if (!RB.speech.say('Hello! Let\'s learn English!')) RB.toast(RB.speech.supported ? 'Turn the voice on first.' : 'This browser cannot speak.');
    });
  }

  /**
   * Check letter sounds: hear all 26 letters on THIS device's voice and fix any that sound wrong.
   * (Voices differ: one may read "ay" as "eye".) Corrections are saved in this browser.
   */
  function letterCheck() {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    const mine = LS().prefs.letters || {};
    const m = RB.modals.open({
      title: '🔤 Check Letter Sounds',
      className: 'modal-form modal-letters',
      body:
        '<p class="modal-text">Tap 🔊 to hear each letter. If a letter sounds wrong, type how it should be spoken (for example <b>bee</b>, <b>letter A</b>, <b>double you</b>) and tap 🔊 again. Leave it empty to use the built-in sound.</p>' +
        '<div class="lc-grid">' + letters.map((L) =>
          '<div class="lc-row" data-row="' + L + '"><b class="lc-letter">' + L + '</b>' +
          '<button type="button" class="lc-play" data-play="' + L + '" aria-label="Hear ' + L + '">' + U.emojiImg('🔊') + '</button>' +
          '<input class="lc-input" data-letter="' + L + '" maxlength="20" value="' + U.escapeHtml(mine[L] || '') + '" placeholder="' + U.escapeHtml(RB.LETTER_DEFAULT[L]) + '" aria-label="How ' + L + ' is spoken"></div>').join('') + '</div>' +
        '<div class="modal-actions"><button type="button" class="btn btn-soft" data-all>▶ Play A to Z</button><button type="button" class="btn btn-ghost" data-reset>Reset all</button><button type="button" class="btn btn-primary" data-close>Done</button></div>'
    });
    const say = (L) => { if (!RB.speech.say(RB.letterSay(L), { slow: false })) RB.toast(RB.speech.supported ? 'Voice is turned off in Settings.' : 'This browser cannot speak.'); };
    m.el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-play]');
      if (b) say(b.dataset.play);
    });
    m.el.addEventListener('change', (e) => {
      const i = e.target.closest('[data-letter]');
      if (i) { LS().setLetter(i.dataset.letter, i.value); say(i.dataset.letter); }
    });
    m.el.querySelector('[data-all]').addEventListener('click', () => {
      RB.speech.spell(letters.join(''), (idx) => {
        m.el.querySelectorAll('.lc-row').forEach((r, k) => r.classList.toggle('lit', k === idx));
      });
    });
    m.el.querySelector('[data-reset]').addEventListener('click', () => {
      LS().resetLetters();
      m.el.querySelectorAll('.lc-input').forEach((i) => { i.value = ''; });
      RB.toast('Letter sounds reset');
    });
  }

  /** Give a reward without leaving the flashcards. */
  function rewardPicker() {
    const s = RB.store.state;
    const who = s.studentName || 'your student';
    const m = RB.modals.open({
      title: '🏆 Give ' + U.escapeHtml(who) + ' a reward',
      className: 'modal-rewards',
      body: '<p class="modal-text">Rewards go straight onto the Reward Board (' + RB.store.total() + ' so far).</p>' +
        '<div class="reward-pick-grid">' + RB.store.allRewards().map((r) =>
          '<button type="button" class="reward-pick" data-give="' + U.escapeHtml(r.id) + '"><span class="rp-visual">' + U.rewardVisual(r) + '</span><span>' + U.escapeHtml(r.name) + '</span></button>').join('') + '</div>' +
        '<div class="modal-actions"><a class="btn btn-ghost" href="#/board" data-close>Open Reward Board</a></div>'
    });
    m.el.querySelectorAll('[data-give]').forEach((b) => b.addEventListener('click', () => {
      m.close();
      RB.app.giveReward(b.dataset.give);
    }));
  }

  RB.learnModals = { editor, settings, letterCheck, rewardPicker };
})(window.RB);
