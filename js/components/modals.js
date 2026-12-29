/* Modals: confirmation dialog, Custom Reward form, New Student form. */
(function (RB) {
  'use strict';

  const U = RB.util;
  const EMOJI_PICKS = ['🦄', '🚀', '⚽', '🍕', '🍩', '🍉', '🎈', '🧩', '🎨', '🦖', '🐼', '🍓', '💎', '👑', '🎵', '🐠', '🍔', '🌟'];
  let seq = 0;

  /** Generic modal. Returns { el, close }. onCancel runs for Esc / backdrop / X. */
  function open(opts) {
    const root = document.getElementById('modalRoot');
    const id = 'modal-title-' + (++seq);
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop';
    wrap.innerHTML =
      '<div class="modal ' + (opts.className || '') + '" role="dialog" aria-modal="true" aria-labelledby="' + id + '">' +
        '<button type="button" class="modal-x" data-close aria-label="Close">' + RB.icon('x') + '</button>' +
        (opts.art ? '<div class="modal-art" aria-hidden="true">' + opts.art + '</div>' : '') +
        '<h2 id="' + id + '">' + opts.title + '</h2>' +
        opts.body +
      '</div>';
    root.appendChild(wrap);
    const prevFocus = document.activeElement;
    let closed = false;

    function close() {
      if (closed) return;
      closed = true;
      document.removeEventListener('keydown', onKey, true);
      wrap.classList.add('closing');
      setTimeout(() => wrap.remove(), 180);
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    }
    function cancel() { close(); if (opts.onCancel) opts.onCancel(); }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cancel(); }
    }

    document.addEventListener('keydown', onKey, true);
    wrap.addEventListener('mousedown', (e) => { if (e.target === wrap) cancel(); });
    wrap.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', cancel));

    const modal = wrap.querySelector('.modal');
    setTimeout(() => {
      const first = modal.querySelector('[autofocus]') || modal.querySelector('input, button.btn-primary, button.btn-danger');
      if (first) first.focus();
    }, 30);
    return { el: modal, close };
  }

  /** Styled confirmation. Resolves true / false. */
  function confirm(opts) {
    return new Promise((resolve) => {
      const m = open({
        title: U.escapeHtml(opts.title),
        art: opts.art || '🤔',
        className: 'modal-small',
        onCancel: () => resolve(false),
        body:
          '<p class="modal-text">' + opts.message + '</p>' +
          '<div class="modal-actions">' +
            '<button type="button" class="btn btn-ghost" data-close>' + U.escapeHtml(opts.cancelText || 'Cancel') + '</button>' +
            '<button type="button" class="btn ' + (opts.danger ? 'btn-danger' : 'btn-primary') + '" data-ok>' + U.escapeHtml(opts.okText || 'OK') + '</button>' +
          '</div>'
      });
      m.el.querySelector('[data-ok]').addEventListener('click', () => { m.close(); resolve(true); });
    });
  }

  /** Resize an uploaded picture to fit 160x160 so it fits in localStorage. */
  function resizeImage(file, maxSize) {
    return new Promise((resolve, reject) => {
      if (!file || !/^image\//.test(file.type)) { reject(new Error('Please choose an image file (PNG, JPG, GIF, WebP).')); return; }
      if (file.size > 15 * 1024 * 1024) { reject(new Error('That picture is too big (max 15 MB).')); return; }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read that file.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('That file does not look like a picture.'));
        img.onload = () => {
          const max = maxSize || 160;
          const scale = Math.min(1, max / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          let url = canvas.toDataURL('image/webp', 0.85);
          if (!/^data:image\/webp/.test(url)) url = canvas.toDataURL('image/png');
          resolve(url);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function customReward() {
    let image = '';
    const m = open({
      title: '✨ Add Custom Reward',
      className: 'modal-form',
      body:
        '<form class="form" novalidate>' +
          '<div class="form-grid">' +
            '<div class="form-fields">' +
              '<label class="field"><span class="field-label">Reward name</span>' +
                '<input name="name" maxlength="24" placeholder="e.g. Sticker" autocomplete="off" autofocus></label>' +
              '<div class="field"><span class="field-label">Emoji or icon</span>' +
                '<input name="emoji" class="emoji-input" maxlength="16" placeholder="🦄" autocomplete="off" aria-label="Reward emoji">' +
                '<div class="emoji-picks">' + EMOJI_PICKS.map((e) => '<button type="button" class="emoji-pick" data-emoji="' + e + '">' + e + '</button>').join('') + '</div>' +
              '</div>' +
              '<div class="field"><span class="field-label">Picture (optional)</span>' +
                '<div class="upload-row">' +
                  '<label class="btn btn-soft upload-btn">' + RB.icon('image') + '<span>Upload picture</span><input type="file" accept="image/*" class="file-input"></label>' +
                  '<button type="button" class="link-btn" data-clear-img hidden>Remove picture</button>' +
                '</div>' +
                '<small class="hint">A picture replaces the emoji. It is resized and saved only in this browser.</small>' +
              '</div>' +
            '</div>' +
            '<div class="form-preview"><span class="field-label">Preview</span><div class="preview-slot"></div></div>' +
          '</div>' +
          '<p class="form-error" role="alert"></p>' +
          '<div class="modal-actions">' +
            '<button type="button" class="btn btn-ghost" data-close>Cancel</button>' +
            '<button type="submit" class="btn btn-primary">' + RB.icon('plus') + '<span>Add Reward</span></button>' +
          '</div>' +
        '</form>'
    });

    const form = m.el.querySelector('form');
    const nameIn = form.elements.name;
    const emojiIn = form.elements.emoji;
    const fileIn = form.querySelector('.file-input');
    const clearImg = form.querySelector('[data-clear-img]');
    const errorEl = form.querySelector('.form-error');
    const preview = form.querySelector('.preview-slot');

    function updatePreview() {
      const r = { id: '__preview', name: nameIn.value.trim() || 'My Reward', emoji: emojiIn.value.trim() || '⭐', image, custom: false };
      preview.innerHTML = RB.rewardCard(r);
      const btn = preview.querySelector('button');
      if (btn) { btn.tabIndex = -1; btn.setAttribute('aria-hidden', 'true'); }
    }

    form.addEventListener('input', () => { errorEl.textContent = ''; updatePreview(); });
    form.querySelectorAll('.emoji-pick').forEach((b) => b.addEventListener('click', () => {
      emojiIn.value = b.dataset.emoji;
      updatePreview();
    }));
    fileIn.addEventListener('change', () => {
      const file = fileIn.files && fileIn.files[0];
      if (!file) return;
      resizeImage(file).then((url) => {
        image = url;
        clearImg.hidden = false;
        errorEl.textContent = '';
        updatePreview();
      }).catch((err) => { errorEl.textContent = err.message; });
      fileIn.value = '';
    });
    clearImg.addEventListener('click', () => { image = ''; clearImg.hidden = true; updatePreview(); });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = nameIn.value.trim();
      if (!name) { errorEl.textContent = 'Please type a reward name.'; nameIn.focus(); return; }
      if (!emojiIn.value.trim() && !image) { errorEl.textContent = 'Please type or pick an emoji, or upload a picture.'; emojiIn.focus(); return; }
      const reward = RB.store.addCustom({ name, emoji: emojiIn.value, image });
      if (!reward) { errorEl.textContent = 'Could not save: browser storage is full. Try a smaller picture or remove some custom rewards.'; return; }
      m.close();
      RB.toast('🎉 "' + reward.name + '" was added to your rewards!');
      const card = document.querySelector('.reward-card[data-reward="' + reward.id + '"]');
      if (card) { card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); card.classList.add('just-added'); }
    });

    updatePreview();
  }

  function newStudent() {
    const total = RB.store.total();
    const m = open({
      title: 'New Student',
      art: '🎒',
      className: 'modal-small',
      body:
        '<form class="form" novalidate autocomplete="off">' +
          '<label class="field"><span class="field-label">Student name</span>' +
            '<input name="name" maxlength="24" placeholder="e.g. Emily" autofocus></label>' +
          '<p class="modal-text">' + (total
            ? 'This starts a fresh board. The current <b>' + total + '</b> reward' + (total === 1 ? '' : 's') + ' will be cleared.'
            : 'This starts a fresh reward board.') + '</p>' +
          '<div class="modal-actions">' +
            '<button type="button" class="btn btn-ghost" data-close>Cancel</button>' +
            '<button type="submit" class="btn btn-primary">' + RB.icon('userPlus') + '<span>Start Fresh</span></button>' +
          '</div>' +
        '</form>'
    });
    const form = m.el.querySelector('form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      m.close();
      RB.app.startNewStudent(name);
    });
  }

  /** About box: who made the app, copyright and third-party credits. */
  function about() {
    const base = window.RB_ASSET_BASE || '';
    open({
      title: 'About Star Class',
      className: 'modal-about',
      body:
        '<div class="about-logo"><img src="' + base + 'assets/brand/logo-full.png" alt="Christine Joy Portuguez" draggable="false"></div>' +
        '<p class="about-line"><b>Star Class – ESL Reward Board &amp; Flashcard Classroom</b><br>Created, designed and developed by <b>Christine Joy Portuguez</b>.</p>' +
        '<p class="about-copy">© 2026 Christine Joy Portuguez. All rights reserved.<br>The app, its design, code, original illustrations and text may not be copied, redistributed or published as someone else’s work without written permission.</p>' +
        '<p class="about-credits">Third-party artwork keeps its own licenses: Microsoft Fluent Emoji (MIT), flag-icons (MIT), Natural Earth maps (public domain), Lucide icons (ISC).</p>' +
        '<div class="modal-actions"><button type="button" class="btn btn-primary" data-close>Close</button></div>'
    });
  }

  RB.modals = { open, confirm, customReward, newStudent, resizeImage, about };
})(window.RB);
