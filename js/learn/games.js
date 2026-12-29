/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * Learning activities (teacher-controlled, no AI needed):
 * Guess the Word · Spell the Word · What Do You See? · Find the Match · Listen and Guess
 */
(function (RB) {
  'use strict';

  const U = RB.util;
  const LS = () => RB.learnStore;

  const GAMES = [
    { id: 'guess', name: 'Guess the Word', icon: '🤔', desc: 'Show a picture. The student says the word. Reveal the answer.' },
    { id: 'spell', name: 'Spell the Word', icon: '🔤', desc: 'Show a picture. The student spells it. Reveal letter by letter.' },
    { id: 'see', name: 'What Do You See?', icon: '👀', desc: 'Ask simple questions about the picture.' },
    { id: 'match', name: 'Find the Match', icon: '🧩', desc: 'Pick the word that matches the picture.' },
    { id: 'listen', name: 'Listen and Guess', icon: '👂', desc: 'Hear a word, then tap the matching picture.' }
  ];

  let root;
  const G = { game: null, catId: '', cat: null, queue: [], pos: 0, card: null, score: 0, revealed: false, qIndex: 0, options: [], answered: false };

  function menu(catId) {
    const cat = LS().category(catId);
    const enough = LS().deck(catId).length >= 2;
    const m = RB.modals.open({
      title: '🎮 Learning Games',
      className: 'modal-games',
      body: '<p class="modal-text">Play with <b>' + U.escapeHtml(cat ? cat.name : 'these cards') + '</b>.' + (enough ? '' : ' (Add at least 2 cards to play.)') + '</p>' +
        '<div class="game-list">' + GAMES.map((g) =>
          '<button type="button" class="game-pick" data-game="' + g.id + '"' + (enough ? '' : ' disabled') + '>' + U.emojiImg(g.icon, 'game-ico') +
          '<span><b>' + g.name + '</b><small>' + g.desc + '</small></span></button>').join('') + '</div>'
    });
    m.el.querySelectorAll('[data-game]').forEach((b) => b.addEventListener('click', () => {
      m.close();
      location.hash = '#/learn/' + encodeURIComponent(catId) + '/game/' + b.dataset.game;
    }));
  }

  function open(catId, gameId) {
    root = document.getElementById('viewLearn');
    const game = GAMES.find((g) => g.id === gameId);
    const cat = LS().category(catId);
    const cards = LS().deck(catId);
    if (!game || !cat || cards.length < 2) { location.hash = '#/learn/' + encodeURIComponent(catId); return; }
    Object.assign(G, { game, catId, cat, queue: U.shuffle(cards), pos: -1, score: 0 });
    root.innerHTML =
      '<div class="game deck theme-' + (cat.theme || 'mycards') + ' game-' + game.id + '">' +
        '<div class="deck-head">' +
          '<a class="pill-btn" href="#/learn/' + encodeURIComponent(catId) + '">' + RB.icon('undo') + '<span>Back to cards</span></a>' +
          '<h2 class="deck-title">' + U.emojiImg(game.icon, 'deck-ico') + '<span>' + game.name + '</span></h2>' +
          '<div class="deck-count game-cat">' + U.emojiImg(cat.icon, 'inline-ico') + ' ' + U.escapeHtml(cat.name) + '</div>' +
          '<div class="score-chip" aria-live="polite">' + U.emojiImg('⭐', 'inline-ico') + ' <b class="score-num">0</b></div>' +
          '<button type="button" class="pill-btn" data-g="menu">' + U.emojiImg('🎮', 'pill-ico') + '<span>Other games</span></button>' +
        '</div>' +
        '<div class="game-body"></div>' +
        '<div class="game-tools"></div>' +
      '</div>';
    root.querySelector('.game').addEventListener('click', onClick);
    next();
    window.scrollTo(0, 0);
  }

  function options(card, n) {
    let pool = G.queue.filter((c) => c.id !== card.id && c.word.toLowerCase() !== card.word.toLowerCase());
    if (pool.length < n - 1) pool = pool.concat(RB.vocab.allCards().filter((c) => c.id !== card.id && c.word !== card.word));
    const seen = new Set([card.word.toLowerCase()]);
    const picks = [];
    for (const c of U.shuffle(pool)) {
      if (picks.length >= n - 1) break;
      if (seen.has(c.word.toLowerCase())) continue;
      seen.add(c.word.toLowerCase());
      picks.push(c);
    }
    return U.shuffle(picks.concat([card]));
  }

  function questions(card) {
    const tmpl = card.q || (G.cat && G.cat.q) || (RB.vocab.get(card.cat) || {}).q || ['What is this?', 'What color is it?', 'Do you like it?'];
    return tmpl.map((t) => t.replace(/\{w\}/g, card.word.toLowerCase()).replace(/\{W\}/g, card.word));
  }

  function picture(card) {
    return '<div class="game-pic fc-art scene-' + RB.classroom.themeOf(card) + '">' + RB.art.render(card) + '</div>';
  }

  function answerBox(card) {
    return '<div class="answer">' + (card.title ? '<span class="answer-title">' + U.escapeHtml(card.title) + '</span>' : '') +
      '<span class="answer-word">' + U.escapeHtml(RB.classroom.display(card.word)) + '</span></div>';
  }

  function render() {
    const card = G.card;
    const body = root.querySelector('.game-body');
    const tools = root.querySelector('.game-tools');
    const btn = RB.classroom.iconBtn;
    let html = '';
    let t = '';
    const common = btn('correct', '✅', 'Correct!') + btn('reward', '🏆', 'Reward') + btn('next', '➡️', 'Next');
    switch (G.game.id) {
      case 'guess':
        html = picture(card) + '<div class="prompt">What is this?</div>' + (G.revealed ? answerBox(card) : '<div class="answer hidden-answer">? ? ?</div>');
        t = btn('ask', '🗣️', 'Ask') + btn('reveal', '👀', 'Reveal Answer') + btn('say', '🔊', 'Say Word') + common;
        break;
      case 'spell': {
        const letters = Array.from(card.spell);
        html = picture(card) + '<div class="prompt">Can you spell this word?</div>' +
          '<div class="spell-blanks">' + letters.map((ch, i) => /\s/.test(ch) ? '<span class="tile-gap"></span>' : '<span class="blank" data-i="' + i + '">' + (G.revealed ? U.escapeHtml(ch) : '') + '</span>').join('') + '</div>';
        t = btn('ask', '🗣️', 'Ask') + btn('hint', '💡', 'Hint') + btn('reveal', '👀', 'Reveal Answer') + btn('say', '🔊', 'Say Word') + common;
        break;
      }
      case 'see': {
        const qs = questions(card);
        const q = qs[G.qIndex % qs.length];
        html = picture(card) + '<div class="prompt question" aria-live="polite">' + U.emojiImg('❓', 'inline-ico') + ' ' + U.escapeHtml(q) +
          '<small>Question ' + ((G.qIndex % qs.length) + 1) + ' of ' + qs.length + '</small></div>' + (G.revealed ? answerBox(card) : '');
        t = btn('ask', '🗣️', 'Read Question') + btn('nextq', '❓', 'Next Question') + btn('reveal', '👀', 'Show Word') + common;
        break;
      }
      case 'match':
        html = picture(card) + '<div class="prompt">Which word matches the picture?</div>' +
          '<div class="choices words">' + G.options.map((o) => '<button type="button" class="choice" data-pick="' + U.escapeHtml(o.id) + '">' + U.escapeHtml(RB.classroom.display(o.word)) + '</button>').join('') + '</div>';
        t = btn('ask', '🗣️', 'Ask') + btn('reveal', '👀', 'Show Answer') + btn('reward', '🏆', 'Reward') + btn('next', '➡️', 'Next');
        break;
      case 'listen':
        html = '<button type="button" class="listen-big" data-g="hear">' + U.emojiImg('🔊') + '<span>Listen!</span></button>' +
          '<div class="prompt">Tap the picture you hear.</div>' +
          '<div class="choices pics">' + G.options.map((o) => '<button type="button" class="choice pic" data-pick="' + U.escapeHtml(o.id) + '">' +
            '<span class="choice-art fc-art scene-' + RB.classroom.themeOf(o) + '">' + RB.art.render(o) + '</span><span class="choice-word">' + U.escapeHtml(RB.classroom.display(o.word)) + '</span></button>').join('') + '</div>';
        t = btn('hear', '🔊', 'Play Again') + btn('slowhear', '🐢', 'Slow') + btn('reveal', '👀', 'Show Answer') + btn('reward', '🏆', 'Reward') + btn('next', '➡️', 'Next');
        break;
    }
    body.innerHTML = '<div class="game-card enter-pop">' + html + '</div>';
    tools.innerHTML = '<div class="fc-tools game-bar"><div class="tgroup">' + t + '</div></div>';
    root.querySelector('.score-num').textContent = G.score;
  }

  function next() {
    G.pos = (G.pos + 1) % G.queue.length;
    if (G.pos === 0 && G.card) G.queue = U.shuffle(G.queue);
    G.card = G.queue[G.pos];
    G.revealed = false;
    G.answered = false;
    G.qIndex = 0;
    G.options = (G.game.id === 'match' || G.game.id === 'listen') ? options(G.card, Math.min(4, Math.max(2, G.queue.length))) : [];
    render();
    if (G.game.id === 'listen') setTimeout(() => RB.speech.say(RB.vocab.spoken(G.card)), 450);
    if (G.game.id === 'see') setTimeout(() => RB.speech.say(questions(G.card)[0]), 450);
  }

  function cheer(el) {
    G.score++;
    root.querySelector('.score-num').textContent = G.score;
    const r = (el || root.querySelector('.game-card')).getBoundingClientRect();
    RB.confetti.burst({ x: r.left + r.width / 2, y: r.top + r.height / 2, count: 70, speed: 11 });
    RB.sound.reward();
    RB.toast(RB.util.pick(['🎉 Great job!', '🌟 Super!', '👏 Well done!', '🎊 Excellent!', '💯 Perfect!']));
  }

  function reveal() {
    const card = G.card;
    G.revealed = true;
    if (G.game.id === 'spell') {
      const blanks = root.querySelectorAll('.blank');
      RB.speech.spell(card.spell, (i) => {
        blanks.forEach((b) => {
          const bi = Number(b.dataset.i);
          if (bi === i) { b.textContent = card.spell[bi]; b.classList.add('filled', 'lit'); }
          else b.classList.remove('lit');
        });
      }, () => RB.speech.say(RB.vocab.spoken(card)));
      return;
    }
    if (G.game.id === 'match' || G.game.id === 'listen') {
      root.querySelectorAll('.choice').forEach((c) => {
        if (c.dataset.pick === card.id) c.classList.add('right');
        else c.classList.add('dim');
      });
      G.answered = true;
      RB.speech.say(RB.vocab.spoken(card));
      return;
    }
    render();
    RB.speech.say(RB.vocab.spoken(card));
  }

  function pick(btn) {
    if (G.answered) return;
    const ok = btn.dataset.pick === G.card.id;
    if (ok) {
      G.answered = true;
      btn.classList.add('right');
      root.querySelectorAll('.choice').forEach((c) => { if (c !== btn) c.classList.add('dim'); });
      cheer(btn);
      RB.speech.say(RB.vocab.spoken(G.card));
    } else {
      btn.classList.remove('wrong'); void btn.offsetWidth; btn.classList.add('wrong');
      RB.toast('🙂 Try again!');
    }
  }

  function onClick(e) {
    const b = e.target.closest('[data-pick]');
    if (b) { pick(b); return; }
    const a = e.target.closest('[data-learn], [data-g]');
    if (!a) return;
    e.stopPropagation();
    RB.sound.unlock();
    const card = G.card;
    switch (a.dataset.learn || a.dataset.g) {
      case 'next': RB.speech.stop(); next(); break;
      case 'say': RB.speech.say(RB.vocab.spoken(card)); break;
      case 'hear': RB.speech.say(RB.vocab.spoken(card)); break;
      case 'slowhear': RB.speech.say(RB.vocab.spoken(card), { slow: true }); break;
      case 'ask': RB.speech.say(G.game.id === 'see' ? questions(card)[G.qIndex % questions(card).length]
        : G.game.id === 'spell' ? 'Can you spell this word?' : G.game.id === 'match' ? 'Which word matches the picture?' : 'What is this?'); break;
      case 'nextq': G.qIndex++; render(); RB.speech.say(questions(card)[G.qIndex % questions(card).length]); break;
      case 'reveal': reveal(); break;
      case 'hint': {
        const blank = Array.from(root.querySelectorAll('.blank')).find((x) => !x.textContent);
        if (blank) { blank.textContent = card.spell[Number(blank.dataset.i)]; blank.classList.add('filled', 'lit'); RB.speech.say(RB.letterSay(blank.textContent)); }
        break;
      }
      case 'correct': cheer(); break;
      case 'reward': RB.learnModals.rewardPicker(); break;
      case 'menu': menu(G.catId); break;
    }
  }

  RB.games = { menu, open, list: GAMES, get state() { return G; } };
})(window.RB);
