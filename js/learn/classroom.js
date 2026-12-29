/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * Flashcard Classroom: category homepage + flashcard viewer with Teacher Mode.
 * Routes (hash):  #/learn  ·  #/learn/<category>  ·  #/learn/<category>/game/<activity>
 */
(function (RB) {
  'use strict';

  const U = RB.util;
  const LS = () => RB.learnStore;
  const P = () => RB.learnStore.prefs;

  // Preview pictures for categories whose cards are drawn (not emoji).
  const PEEK = {
    colors: ['🎨', '🖍️', '🌈'], alphabet: ['🍎', '⚽', '🐱'], shapes: ['🔺', '🟦', '⭐'], numbers: ['🎈', '🍎', '⭐'],
    actions: ['👏', '🏃', '💃'], body: ['👀', '👂', '✋'], weather: ['☀️', '🌧️', '❄️'],
    house: ['🚪', '🪟', '🛏️'], school: ['✏️', '📏', '📚'], landmarks: ['🗻', '🗼', '🗿'], continents: ['🌍', '🌎', '🌏'],
    countries: ['🗾', '🧳', '🗺️'], flags: ['🚩', '🎌', '🏁']
  };

  let root;
  let view = '';
  let pendingFocus = '';
  let teachFs = false;
  const D = { catId: '', cat: null, cards: [], index: 0, flipped: false, random: false, history: [] };

  /* ---------- helpers ---------- */

  function themeOf(card) {
    const c = RB.vocab.get(card.cat);
    return c ? c.theme : 'mycards';
  }

  function display(text) {
    return P().caps ? String(text).toUpperCase() : String(text);
  }

  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function sentenceHtml(card) {
    const s = U.escapeHtml(card.sentence);
    if (!card.word) return s;
    const re = new RegExp('\\b(' + escRe(U.escapeHtml(card.word)) + '\\w*)', 'i');
    return s.replace(re, '<mark>$1</mark>');
  }

  function tiles(card) {
    const letters = P().caps ? card.spell : (card.word.length === card.spell.length ? card.word : card.spell);
    return Array.from(letters).map((ch, i) => /\s/.test(ch)
      ? '<span class="tile-gap"></span>'
      : '<button type="button" class="ltile" data-letter="' + i + '" style="--i:' + i + '">' + U.escapeHtml(ch) + '</button>').join('');
  }

  function current() { return D.cards[D.index] || null; }

  function iconBtn(act, emoji, label, extra) {
    return '<button type="button" class="tbtn" data-learn="' + act + '"' + (extra || '') + '>' +
      '<span class="tbtn-ico">' + U.emojiImg(emoji) + '</span><span class="tbtn-label">' + label + '</span></button>';
  }

  /* ---------- homepage ---------- */

  function catCard(cat, count, i, href) {
    const peekList = PEEK[cat.id] || (cat.cards || []).filter((c) => c.art && c.art.e && c.art.e.indexOf('svg:') !== 0).slice(1, 4).map((c) => c.art.e);
    const peeks = peekList.slice(0, 3).map((e, k) => '<span class="cat-peek p' + k + '">' + U.emojiImg(e) + '</span>').join('');
    return '<a class="cat-card theme-' + (cat.theme || 'mycards') + '" href="' + href + '" style="--i:' + i + '" data-cat="' + U.escapeHtml(cat.id) + '">' +
      '<div class="cat-art"><span class="cat-icon">' + U.emojiImg(cat.icon) + '</span>' + peeks + '</div>' +
      '<div class="cat-body"><h3>' + U.escapeHtml(cat.name) + '</h3>' +
        '<p>' + U.escapeHtml(cat.desc || 'Your own flashcards') + '</p>' +
        '<span class="cat-count">' + count + ' card' + (count === 1 ? '' : 's') + '</span></div></a>';
  }

  function renderHome() {
    view = 'home';
    exitTeach();
    const s = LS().state;
    const total = RB.vocab.allCards().length + s.custom.length;
    const heroDeco = ['🍎', '🚀', '🦁', '🌈', '⭐', '🎈', '🔤', '🐼'].map((e, i) => '<span class="hero-float f' + i + '">' + U.emojiImg(e) + '</span>').join('');
    let cats = RB.vocab.categories.map((c, i) => catCard(c, LS().deck(c.id).length, i, '#/learn/' + c.id)).join('');
    cats += s.customCats.map((c, i) => catCard(Object.assign({ theme: 'mycards', desc: 'Your own category' }, c), LS().deck(c.id).length, i + 15, '#/learn/' + encodeURIComponent(c.id))).join('');

    root.innerHTML =
      '<div class="learn-home">' +
        '<header class="learn-hero">' + heroDeco +
          '<h2 class="hero-title">LET\'S LEARN ENGLISH!</h2>' +
          '<p class="hero-sub">Explore, Discover, and Learn Something New!</p>' +
        '</header>' +
        '<div class="quick-row">' +
          '<a class="quick-card q-fav" href="#/learn/favorites">' + U.emojiImg('⭐', 'q-ico') + '<b>My Favorites</b><span>' + s.favorites.length + ' starred</span></a>' +
          '<a class="quick-card q-random" href="#/learn/random">' + U.emojiImg('🎲', 'q-ico') + '<b>Random Mix</b><span>' + total + ' cards</span></a>' +
          '<a class="quick-card q-mine" href="#/learn/mycards">' + U.emojiImg('✏️', 'q-ico') + '<b>My Cards</b><span>' + s.custom.length + ' made by you</span></a>' +
          '<button type="button" class="quick-card q-new" data-learn="new-card">' + U.emojiImg('➕', 'q-ico') + '<b>Create a Card</b><span>Add your own word</span></button>' +
        '</div>' +
        '<h3 class="section-title">Choose a category</h3>' +
        '<div class="cat-grid">' + cats + '</div>' +
      '</div>';
    root.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  /* ---------- deck ---------- */

  function openDeck(catId) {
    const cat = LS().category(catId);
    if (!cat) { location.hash = '#/learn'; return; }
    view = 'deck';
    D.catId = catId;
    D.cat = cat;
    D.cards = LS().deck(catId);
    D.index = 0;
    D.random = catId === 'random';
    D.history = [];
    if (pendingFocus) {
      const i = D.cards.findIndex((c) => c.id === pendingFocus);
      if (i >= 0) D.index = i;
      pendingFocus = '';
    }
    renderDeck();
  }

  function toolbar() {
    const p = P();
    const tog = (act, emoji, label, on) => iconBtn(act, emoji, label, ' aria-pressed="' + on + '"' + (on ? ' data-on="1"' : ''));
    const simple = !p.teacher;
    return '<div class="fc-tools' + (simple ? ' simple' : '') + '">' +
      '<div class="tgroup">' +
        iconBtn('say', '🔊', 'Listen') + iconBtn('slow', '🐢', 'Slow') + iconBtn('spell', '🔤', 'Spell') + iconBtn('flip', '🔄', 'Flip') +
      '</div>' +
      '<div class="tgroup teacher-only">' +
        tog('toggle-word', '👁️', 'Word', p.showWord) + tog('toggle-spell', '🅰️', 'Spelling', p.showSpell) + tog('toggle-sentence', '💬', 'Sentence', p.showSentence) +
      '</div>' +
      '<div class="tgroup teacher-only">' +
        iconBtn('shuffle', '🔀', 'Shuffle') + tog('random', '🎲', 'Random', D.random) + iconBtn('fav', '⭐', 'Favorite', ' data-fav') +
      '</div>' +
      '<div class="tgroup">' +
        iconBtn('teach', '📺', 'Fullscreen') + iconBtn('all', '📚', 'All Cards') + iconBtn('games', '🎮', 'Games') + iconBtn('reward', '🏆', 'Reward') +
      '</div>' +
      '<div class="tgroup custom-only">' + iconBtn('edit', '✏️', 'Edit') + iconBtn('delete', '🗑️', 'Delete') + '</div>' +
    '</div>';
  }

  function renderDeck() {
    const cat = D.cat;
    const p = P();
    const empty = !D.cards.length;
    root.innerHTML =
      '<div class="deck theme-' + (cat.theme || 'mycards') + '">' +
        '<div class="deck-head">' +
          '<a class="pill-btn" href="#/learn">' + RB.icon('undo') + '<span>Categories</span></a>' +
          '<h2 class="deck-title">' + U.emojiImg(cat.icon, 'deck-ico') + '<span>' + U.escapeHtml(cat.name) + '</span></h2>' +
          '<div class="deck-count" aria-live="polite"></div>' +
          (D.catId === 'random' ? '' : '<a class="pill-btn all-btn" href="#/learn/' + encodeURIComponent(D.catId) + '/all" title="See every card in this subject on one page">' + U.emojiImg('📚', 'pill-ico') + '<span>All cards</span></a>') +
          '<button type="button" class="pill-btn teacher-switch' + (p.teacher ? ' on' : '') + '" data-learn="teacher-mode" aria-pressed="' + p.teacher + '" title="Show or hide the extra teaching controls">' +
            '<span class="switch-dot"></span><span>Teacher Mode</span></button>' +
          '<button type="button" class="pill-btn" data-learn="settings" title="Voice and display settings">' + U.emojiImg('⚙️', 'pill-ico') + '<span>Settings</span></button>' +
        '</div>' +
        (empty
          ? '<div class="deck-empty">' + U.emojiImg(D.catId === 'favorites' ? '⭐' : '✏️', 'empty-ico') +
              '<h3>' + (D.catId === 'favorites' ? 'No favorites yet' : 'No cards here yet') + '</h3>' +
              '<p>' + (D.catId === 'favorites' ? 'Open any category and tap ⭐ Favorite on a card to save it here.' : 'Create your own flashcard with a word, picture and sentence.') + '</p>' +
              (D.catId === 'favorites' ? '<a class="btn btn-primary" href="#/learn">Browse categories</a>' : '<button type="button" class="btn btn-primary" data-learn="new-card">' + RB.icon('plus') + '<span>Create a Card</span></button>') +
            '</div>'
          : '<div class="fc-stage' + (p.showWord ? '' : ' hide-word') + (p.showSpell ? '' : ' hide-spell') + (p.showSentence ? '' : ' hide-sentence') + '">' +
              '<button type="button" class="fc-nav prev" data-learn="prev" aria-label="Previous card">' + chevron(-1) + '</button>' +
              '<div class="fc-slot"></div>' +
              '<button type="button" class="fc-nav next" data-learn="next" aria-label="Next card">' + chevron(1) + '</button>' +
            '</div>' + toolbar() +
            '<button type="button" class="teach-exit" data-learn="teach-exit">' + RB.icon('x') + '<span>Exit fullscreen</span></button>') +
      '</div>';
    if (!empty) showCard(0);
    window.scrollTo(0, 0);
  }

  function chevron(dir) {
    return '<svg viewBox="0 0 24 24" class="icon" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (dir < 0 ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6') + '"/></svg>';
  }

  function cardHtml(card) {
    const theme = themeOf(card);
    const title = card.title ? '<div class="fc-title">' + U.escapeHtml(card.title) + '</div>' : '';
    const word = '<div class="fc-word' + (card.title ? ' sub' : '') + '"><span class="word-text">' + U.escapeHtml(display(card.word)) + '</span><span class="word-hidden">? ? ?</span></div>';
    const sound = card.sound ? '<div class="back-sound">' + U.emojiImg('🔈', 'inline-ico') + ' Sound: <b>' + U.escapeHtml(card.sound) + '</b></div>' : '';
    const defs = card.def.map((d, i) => '<li style="--i:' + i + '">' + U.escapeHtml(d) + '</li>').join('');
    return '<div class="fc-inner">' +
      '<div class="fc-face fc-front">' +
        '<div class="fc-art scene-' + theme + '">' + RB.art.render(card) + '</div>' +
        '<div class="fc-text">' + title + word +
          '<div class="fc-spell" aria-label="Spelling">' + tiles(card) + '</div>' +
          (card.sentence ? '<div class="fc-sentence"><button type="button" class="say-mini" data-learn="say-sentence" aria-label="Say the sentence">' + U.emojiImg('🔊') + '</button><span>' + sentenceHtml(card) + '</span></div>' : '') +
        '</div>' +
      '</div>' +
      '<div class="fc-face fc-back scene-' + theme + '">' +
        '<div class="back-card">' +
          '<div class="back-head"><span class="back-thumb">' + RB.art.thumb(card) + '</span>' +
            '<div class="back-word">' + U.escapeHtml(display(card.title ? card.title + ' · ' + card.word : card.word)) + '</div>' +
            '<button type="button" class="say-mini" data-learn="say" aria-label="Say the word">' + U.emojiImg('🔊') + '</button></div>' +
          (defs ? '<ul class="back-def">' + defs + '</ul>' : '') + sound +
          (card.sentence ? '<div class="back-sentence"><button type="button" class="say-mini" data-learn="say-sentence" aria-label="Say the sentence">' + U.emojiImg('🔊') + '</button><span>“' + sentenceHtml(card) + '”</span></div>' : '') +
          '<div class="back-hint">Tap the card to flip back</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function showCard(dir) {
    const slot = root.querySelector('.fc-slot');
    const card = current();
    if (!slot || !card) return;
    slot.querySelectorAll('.fc-card.leaving').forEach((n) => n.remove());
    const old = slot.querySelector('.fc-card');
    const el = document.createElement('div');
    el.className = 'fc-card theme-' + themeOf(card) + ' ' + (dir > 0 ? 'enter-right' : dir < 0 ? 'enter-left' : 'enter-pop');
    el.dataset.id = card.id;
    el.innerHTML = cardHtml(card);
    slot.appendChild(el);
    if (old) {
      old.classList.add('leaving', dir < 0 ? 'leave-right' : 'leave-left');
      setTimeout(() => old.remove(), 420);
    }
    D.flipped = false;
    updateMeta();
    if (P().autoSay && dir !== 0) setTimeout(() => { if (current() === card && view === 'deck') RB.speech.say(RB.vocab.spoken(card)); }, 380);
  }

  function updateMeta() {
    const card = current();
    const count = root.querySelector('.deck-count');
    if (count) count.innerHTML = D.random ? U.emojiImg('🎲', 'inline-ico') + ' Random' : '<b>' + (D.index + 1) + '</b> / ' + D.cards.length;
    const fav = root.querySelector('[data-fav]');
    if (fav && card) {
      const on = LS().isFav(card.id);
      fav.classList.toggle('fav-on', on);
      fav.setAttribute('aria-pressed', on);
      fav.querySelector('.tbtn-label').textContent = on ? 'Favorited' : 'Favorite';
    }
    const deck = root.querySelector('.deck');
    if (deck && card) deck.classList.toggle('is-custom', !!card.custom);
  }

  function go(step) {
    if (!D.cards.length) return;
    RB.speech.stop();
    if (D.random && D.cards.length > 1) {
      if (step > 0) {
        D.history.push(D.index);
        let n = D.index;
        while (n === D.index) n = Math.floor(Math.random() * D.cards.length);
        D.index = n;
      } else if (D.history.length) {
        D.index = D.history.pop();
      } else return;
    } else {
      D.index = (D.index + step + D.cards.length) % D.cards.length;
    }
    showCard(step);
  }

  function flip() {
    const el = root.querySelector('.fc-card:not(.leaving)');
    if (!el) return;
    D.flipped = !D.flipped;
    el.classList.toggle('flipped', D.flipped);
  }

  function spellNow() {
    const card = current();
    const el = root.querySelector('.fc-card:not(.leaving)');
    if (!card || !el) return;
    if (D.flipped) flip();
    const stage = root.querySelector('.fc-stage');
    stage.classList.add('spelling');
    const tilesEls = el.querySelectorAll('.ltile');
    RB.speech.spell(card.spell, (i) => {
      tilesEls.forEach((t) => t.classList.toggle('lit', Number(t.dataset.letter) === i));
      if (i < 0) stage.classList.remove('spelling');
    });
  }

  function setToggle(pref, cls) {
    const v = !P()[pref];
    LS().setPref(pref, v);
    const stage = root.querySelector('.fc-stage');
    if (stage) stage.classList.toggle(cls, !v);
    const btn = root.querySelector('[data-learn="toggle-' + pref.replace('show', '').toLowerCase() + '"]');
    if (btn) { btn.setAttribute('aria-pressed', v); if (v) btn.dataset.on = '1'; else delete btn.dataset.on; }
  }

  /* ---------- fullscreen teaching mode ---------- */

  function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement; }

  function enterTeach() {
    document.body.classList.add('teach-mode');
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    teachFs = false;
    if (req && !fsEl()) {
      try {
        const p = req.call(el);
        teachFs = true;
        if (p && p.catch) p.catch(() => { teachFs = false; });
      } catch (e) { teachFs = false; }
    }
  }

  function exitTeach() {
    if (!document.body.classList.contains('teach-mode')) return;
    document.body.classList.remove('teach-mode');
    if (teachFs && fsEl()) {
      teachFs = false;
      try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) { /* ignore */ }
    }
  }

  function onFsChange() {
    if (!fsEl() && teachFs) { teachFs = false; exitTeach(); }
  }

  /* ---------- events ---------- */

  function act(a, btn) {
    const card = current();
    switch (a) {
      case 'prev': go(-1); break;
      case 'next': go(1); break;
      case 'say': if (card) RB.speech.say(RB.vocab.spoken(card), { slow: false }); break;
      case 'slow': if (card) RB.speech.say(RB.vocab.spoken(card), { slow: true }); break;
      case 'say-sentence': if (card) RB.speech.say(RB.vocab.spokenSentence(card)); break;
      case 'spell': spellNow(); break;
      case 'flip': flip(); break;
      case 'toggle-word': setToggle('showWord', 'hide-word'); break;
      case 'toggle-spell': setToggle('showSpell', 'hide-spell'); break;
      case 'toggle-sentence': setToggle('showSentence', 'hide-sentence'); break;
      case 'shuffle':
        D.cards = U.shuffle(D.cards); D.index = 0; D.history = [];
        showCard(1); RB.toast('🔀 Cards shuffled!');
        break;
      case 'random':
        D.random = !D.random; D.history = [];
        btn.setAttribute('aria-pressed', D.random);
        if (D.random) btn.dataset.on = '1'; else delete btn.dataset.on;
        updateMeta();
        RB.toast(D.random ? '🎲 Random mode on' : 'Random mode off');
        break;
      case 'fav':
        if (card) { const on = LS().toggleFav(card.id); updateMeta(); RB.toast(on ? '⭐ Added to Favorites' : 'Removed from Favorites'); }
        break;
      case 'teach': if (document.body.classList.contains('teach-mode')) exitTeach(); else enterTeach(); break;
      case 'teach-exit': exitTeach(); break;
      case 'games': case 'games-all': RB.games.menu(D.catId); break;
      case 'all': if (D.catId !== 'random') location.hash = '#/learn/' + encodeURIComponent(D.catId) + '/all'; else RB.toast('Pick a category to see all its cards.'); break;
      case 'reward': RB.learnModals.rewardPicker(); break;
      case 'edit': if (card && card.custom) RB.learnModals.editor(card, (saved) => { D.cards[D.index] = saved; showCard(0); }); break;
      case 'delete': if (card && card.custom) deleteCurrent(card); break;
      case 'settings': RB.learnModals.settings(() => { if (view === 'deck') { const keep = D.index; renderDeck(); D.index = keep; } }); break;
      case 'teacher-mode': LS().setPref('teacher', !P().teacher); { const i = D.index; renderDeck(); D.index = i; } break;
      case 'new-card': RB.learnModals.editor(null, (saved) => { pendingFocus = saved.id; const target = '#/learn/' + encodeURIComponent(saved.cat); if (location.hash === target) openDeck(saved.cat); else location.hash = target; }); break;
    }
  }

  function deleteCurrent(card) {
    RB.modals.confirm({ title: 'Delete "' + card.word + '"?', art: RB.art.thumb(card), message: 'This flashcard will be removed from this browser.', okText: 'Delete', danger: true }).then((ok) => {
      if (!ok) return;
      LS().deleteCard(card.id);
      D.cards.splice(D.index, 1);
      if (!D.cards.length) { renderDeck(); return; }
      D.index = Math.min(D.index, D.cards.length - 1);
      showCard(0);
      RB.toast('Card deleted');
    });
  }

  function onClick(e) {
    const pickCard = e.target.closest('[data-pickcard]');
    if (pickCard) { pendingFocus = pickCard.dataset.pickcard; return; }
    const btn = e.target.closest('[data-learn]');
    if (btn) { RB.sound.unlock(); act(btn.dataset.learn, btn); return; }
    const tile = e.target.closest('.ltile');
    if (tile) {
      const ch = tile.textContent;
      tile.classList.remove('lit'); void tile.offsetWidth; tile.classList.add('lit');
      setTimeout(() => tile.classList.remove('lit'), 700);
      RB.speech.say(RB.letterSay(ch), { slow: false });
      return;
    }
    if (e.target.closest('.fc-card') && !e.target.closest('a,button')) flip();
  }

  function onKey(e) {
    if (!document.body.classList.contains('on-learn') || view !== 'deck') return;
    if (document.querySelector('.modal-backdrop')) return;
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (k === 'ArrowLeft') { e.preventDefault(); go(-1); }
    else if ((k === ' ' || k === 'Enter') && tag !== 'BUTTON' && tag !== 'A') { e.preventDefault(); flip(); }
    else if (k === 's' || k === 'S') act('say');
    else if (k === 'f' || k === 'F') act('teach');
    else if (k === 'Escape') exitTeach();
  }

  /* ---------- All cards of one subject on a single page ---------- */

  function renderAll(catId) {
    const cat = LS().category(catId);
    if (!cat) { location.hash = '#/learn'; return; }
    view = 'all';
    D.catId = catId;
    D.cat = cat;
    const cards = LS().deck(catId);
    const tiles = cards.map((c) => (
      '<a class="all-card" href="#/learn/' + encodeURIComponent(catId) + '" data-pickcard="' + U.escapeHtml(c.id) + '" data-word="' + U.escapeHtml((c.word + ' ' + (c.title || '')).toLowerCase()) + '" title="Practice ' + U.escapeHtml(c.word) + '">' +
        '<div class="fc-art scene-' + themeOf(c) + '">' + RB.art.render(c) + '</div>' +
        '<div class="all-word">' + U.escapeHtml(display(c.title ? c.title + ' · ' + c.word : c.word)) + '</div>' +
        (LS().isFav(c.id) ? '<span class="all-fav">' + U.emojiImg('⭐') + '</span>' : '') +
      '</a>')).join('');
    root.innerHTML =
      '<div class="deck all-view theme-' + (cat.theme || 'mycards') + '">' +
        '<div class="deck-head">' +
          '<a class="pill-btn" href="#/learn">' + RB.icon('undo') + '<span>Categories</span></a>' +
          '<h2 class="deck-title">' + U.emojiImg(cat.icon, 'deck-ico') + '<span>' + U.escapeHtml(cat.name) + ' – all cards</span></h2>' +
          '<div class="deck-count"><b>' + cards.length + '</b> cards</div>' +
          '<a class="pill-btn" href="#/learn/' + encodeURIComponent(catId) + '" title="Start from the first card">' + U.emojiImg('▶️', 'pill-ico') + '<span>Start from first</span></a>' +
          '<button type="button" class="pill-btn" data-learn="games-all">' + U.emojiImg('🎮', 'pill-ico') + '<span>Games</span></button>' +
        '</div>' +
        '<div class="all-tools"><p class="all-hint">Tap a card to practice it.</p>' +
          '<label class="all-search">' + U.emojiImg('🔍', 'pill-ico') + '<input type="search" placeholder="Find a word…" aria-label="Find a word" maxlength="30"></label></div>' +
        (cards.length ? '<div class="all-grid">' + tiles + '</div><p class="all-none" hidden>No card with that word.</p>' : '<div class="deck-empty"><h3>No cards here yet</h3></div>') +
      '</div>';
    const input = root.querySelector('.all-search input');
    if (input) {
      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        let shown = 0;
        root.querySelectorAll('.all-card').forEach((a) => { const ok = !q || a.dataset.word.indexOf(q) > -1; a.hidden = !ok; if (ok) shown++; });
        root.querySelector('.all-none').hidden = shown > 0;
      });
    }
    window.scrollTo(0, 0);
    root.scrollTop = 0;
  }

  /* ---------- router entry ---------- */

  function open(parts) {
    RB.speech.stop();
    if (!parts.length || !parts[0]) { renderHome(); return; }
    const catId = decodeURIComponent(parts[0]);
    if (parts[1] === 'all') { exitTeach(); renderAll(catId); return; }
    if (parts[1] === 'game' && parts[2]) { exitTeach(); view = 'game'; RB.games.open(catId, parts[2]); return; }
    if (!(view === 'deck' && D.catId === catId && root.querySelector('.deck'))) openDeck(catId);
  }

  function leave() {
    RB.speech.stop();
    exitTeach();
    view = '';
  }

  function init() {
    root = document.getElementById('viewLearn');
    root.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    LS().subscribe(() => { if (view === 'home') renderHome(); });
  }

  RB.classroom = {
    init, open, leave, exitTeach,
    get state() { return D; },
    get view() { return view; },
    focusCard: (id) => { pendingFocus = id; },
    themeOf, display, tiles, sentenceHtml, chevron, iconBtn
  };
})(window.RB);
