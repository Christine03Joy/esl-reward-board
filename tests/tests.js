/*
 * End-to-end checks that click through the real UI.
 * Open tests/test.html in a browser, or run tests/run-tests.ps1 (headless Edge).
 */
(async function () {
  'use strict';
  const out = [];
  let failed = 0;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const S = () => RB.store.state;

  function check(name, ok, detail) {
    if (!ok) failed++;
    out.push((ok ? 'PASS ' : 'FAIL ') + name + (ok || detail === undefined ? '' : '  -> ' + JSON.stringify(detail)));
    const pre = document.getElementById('results');
    if (pre) pre.textContent = 'RUNNING... (' + out.length + ' checks so far)\n' + out.join('\n');
  }
  const card = (id) => $('.reward-card[data-reward="' + id + '"]');
  const tileCount = (id) => { const t = $('.tile[data-id="' + id + '"] .tile-count'); return t ? t.textContent : null; };
  function typeInto(input, value) { input.value = value; input.dispatchEvent(new Event('input', { bubbles: true })); }

  await new Promise((r) => (document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', r) : r()));
  await sleep(100);

  try {
    // 1. Initial render
    check('15 default reward cards', $$('.reward-card').length === 15, $$('.reward-card').length);
    check('sidebar title', $('.sidebar-title').textContent.includes('CHOOSE A REWARD'));
    check('empty board message', !!$('.board-empty'));
    check('undo disabled at start', $('[data-action="undo"]').disabled === true);

    // 2. One star
    card('star').click();
    check('star count saved immediately', S().counts.star === 1, S().counts);
    check('celebration visible', $('#celebration').classList.contains('show'));
    check('phrase from list', RB.celebration.PHRASES.includes($('.cel-phrase').textContent), $('.cel-phrase').textContent);
    check('earned text', $('.cel-earned').textContent === 'You earned a STAR!', $('.cel-earned').textContent);
    check('praise without name', /superstar/.test($('.cel-praise').textContent), $('.cel-praise').textContent);
    check('landing tile shown as ghost during flight', !!$('.tile.ghost[data-id="star"]'));
    await sleep(2100);
    check('star tile x1 after stamp', tileCount('star') === 'x1', tileCount('star'));
    check('celebration hidden afterwards', !$('#celebration').classList.contains('show'));

    // 3. Rapid clicking keeps types separate and loses nothing
    card('star').click(); await sleep(30);
    card('star').click(); await sleep(30);
    card('candy').click();
    check('rapid: counts correct immediately', S().counts.star === 3 && S().counts.candy === 1, S().counts);
    await sleep(2300);
    check('rapid: star x3 tile', tileCount('star') === 'x3', tileCount('star'));
    check('rapid: candy x1 tile', tileCount('candy') === 'x1', tileCount('candy'));
    check('two separate tiles', $$('.tile').length === 2, $$('.tile').length);
    check('no ghost tiles left', $$('.tile.ghost').length === 0);
    check('mini stamps per reward', $$('.tile[data-id="star"] .mini').length === 3);
    check('no leftover flyers', $$('.flyer').length === 0);

    // 4. Undo
    $('[data-action="undo"]').click();
    check('undo removed candy', !S().counts.candy && S().counts.star === 3, S().counts);
    check('candy tile gone', !$('.tile[data-id="candy"]'));

    // 5. Undo while a reward is still celebrating
    card('cake').click(); await sleep(100);
    $('[data-action="undo"]').click();
    await sleep(1800);
    check('undo mid-celebration: cake not on board', !S().counts.cake && !$('.tile[data-id="cake"]'), S().counts);

    // 6. Milestone at exactly 5
    card('heart').click(); await sleep(1900);
    check('no milestone at 4', !$('#milestone').classList.contains('show'));
    card('heart').click(); await sleep(1900);
    check('milestone shown at 5', $('#milestone').classList.contains('show'));
    check('milestone title', $('.ms-title').textContent === "YOU'RE DOING AMAZING!", $('.ms-title').textContent);
    await sleep(3800);
    check('milestone hides by itself', !$('#milestone').classList.contains('show'));
    card('heart').click(); await sleep(1900);
    check('no milestone at 6', !$('#milestone').classList.contains('show'));
    $('[data-action="undo"]').click();
    card('heart').click(); await sleep(1900);
    check('milestone not repeated when returning to 5 then 6', !$('#milestone').classList.contains('show') && S().milestonesDone.join() === '5', S().milestonesDone);

    // 7. Student name
    $('.student-name').click();
    const nameIn = $('.name-input');
    check('name input appears', !!nameIn);
    nameIn.value = 'Emily';
    $('.name-form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    check('name saved', S().studentName === 'Emily', S().studentName);
    check('name displayed', $('.student-name .name-text').textContent === 'Emily');
    check('board title personalised', $('.board-title').textContent.includes("Emily's"));
    card('cookies').click();
    check('praise uses name', $('.cel-praise').textContent.includes('Emily'), $('.cel-praise').textContent);
    check('plural earned text', $('.cel-earned').textContent === 'You earned COOKIES!', $('.cel-earned').textContent);
    await sleep(1900);
    card('ice-cream').click();
    check('"an" article', $('.cel-earned').textContent === 'You earned an ICE CREAM!', $('.cel-earned').textContent);
    await sleep(1900);

    // 8. Custom reward
    $('[data-action="add-custom"]').click(); await sleep(50);
    let form = $('.modal form');
    check('custom modal opens', !!form);
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    check('validation: name required', $('.form-error').textContent.length > 0);
    typeInto(form.elements.name, 'Sticker');
    form.querySelector('.emoji-pick[data-emoji="🦄"]').click();
    check('preview updates', $('.preview-slot .card-name').textContent === 'Sticker');
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await sleep(250);
    check('custom card in sidebar', $$('.reward-card').length === 16);
    const custom = S().customRewards[0];
    card(custom.id).click(); await sleep(1900);
    check('custom reward on board', tileCount(custom.id) === 'x1', tileCount(custom.id));

    // 9. Image upload pipeline (resize to data URL)
    const c = document.createElement('canvas'); c.width = 400; c.height = 300;
    c.getContext('2d').fillStyle = '#f0a'; c.getContext('2d').fillRect(0, 0, 400, 300);
    const blob = await new Promise((r) => c.toBlob(r, 'image/png'));
    const url = await RB.modals.resizeImage(new File([blob], 'x.png', { type: 'image/png' }));
    check('image resized to data URL', RB.util.safeImage(url) === url && url.length < 60000, url.slice(0, 30));
    const imgReward = RB.store.addCustom({ name: 'Photo', emoji: '', image: url });
    check('image reward renders <img>', !!card(imgReward.id).querySelector('img.reward-img'));
    let rejected = false;
    try { await RB.modals.resizeImage(new File(['hi'], 'x.txt', { type: 'text/plain' })); } catch (e) { rejected = true; }
    check('non-image upload rejected', rejected);

    // 10. Remove custom reward that is on the board
    $('.card-remove[data-remove="' + custom.id + '"]').click(); await sleep(50);
    $('.modal [data-ok]').click(); await sleep(250);
    check('removed from sidebar', !card(custom.id));
    check('still on board', !!$('.tile[data-id="' + custom.id + '"]'));
    $('.card-remove[data-remove="' + imgReward.id + '"]').click(); await sleep(50);
    $('.modal [data-ok]').click(); await sleep(250);
    check('unused custom fully deleted', !S().customRewards.some((r) => r.id === imgReward.id));

    // 11. Persistence
    const saved = JSON.parse(localStorage.getItem(window.RB_STORAGE_KEY));
    check('saved to localStorage', saved.counts.star === 3 && saved.studentName === 'Emily', saved.counts);
    const before = JSON.stringify(S());
    RB.store.reload();
    check('reload restores same state', JSON.stringify(S()) === before);

    // 12. Sound toggle
    $('[data-action="sound"]').click();
    check('sound off', S().sound === false && $('[data-action="sound"]').textContent.includes('Off'));
    $('[data-action="sound"]').click();
    check('sound on again', S().sound === true);

    // 13. Clear All with confirmation (cancel first, then confirm)
    $('[data-action="clear"]').click(); await sleep(50);
    check('confirm dialog shown', !!$('.modal [data-ok]'));
    $('.modal [data-close].btn').click(); await sleep(250);
    check('cancel keeps rewards', RB.store.total() > 0);
    $('[data-action="clear"]').click(); await sleep(50);
    $('.modal [data-ok]').click(); await sleep(250);
    check('board cleared', RB.store.total() === 0 && !!$('.board-empty'));
    check('hidden custom purged on clear', S().customRewards.length === 0);
    check('name kept after clear', S().studentName === 'Emily');

    // 14. New student
    card('star').click();
    $('[data-action="new-student"]').click(); await sleep(50);
    form = $('.modal form');
    form.elements.name.value = 'Alex';
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await sleep(1900);
    check('new student name', S().studentName === 'Alex');
    check('new student board empty (in-flight reward discarded)', RB.store.total() === 0 && !$('.tile'), S().counts);

    // 15. Fullscreen button + layout
    check('fullscreen button present when supported', !!$('[data-action="fullscreen"]') === !!(document.fullscreenEnabled || document.webkitFullscreenEnabled));
    check('no horizontal scroll', document.documentElement.scrollWidth <= window.innerWidth, [document.documentElement.scrollWidth, window.innerWidth]);

    /* ================= FLASHCARD CLASSROOM ================= */
    const LS = RB.learnStore;
    const go = async (h, ms) => { location.hash = h; await sleep(ms || 150); };
    const count = () => ($('.deck-count') || {}).textContent;
    const learn = (a) => $('#viewLearn [data-learn="' + a + '"]');

    // Fake speech engine so pronunciation can be checked without audio.
    const spoken = [];
    if (window.speechSynthesis) {
      window.speechSynthesis.speak = (u) => { spoken.push({ text: u.text, rate: u.rate }); setTimeout(() => u.onend && u.onend(), 5); };
      window.speechSynthesis.cancel = () => {};
    }
    const lastSaid = () => (spoken[spoken.length - 1] || {});

    // 16. Vocabulary library
    const all = RB.vocab.allCards();
    check('library has 500+ cards', all.length >= 500, all.length);
    const NCAT = RB.vocab.categories.length;
    check('25 categories', NCAT === 25, NCAT);
    check('every card id is unique', new Set(all.map((c) => c.id)).size === all.length);
    const incomplete = all.filter((c) => !c.word || !c.spell || !c.say || !c.def.length || !c.sentence || !c.cat);
    check('every card has word, spelling, pronunciation, definition, sentence', incomplete.length === 0, incomplete.map((c) => c.id).slice(0, 5));
    const badArt = [];
    all.forEach((c) => {
      try {
        const h = RB.art.render(c);
        if (!h || /undefined|NaN/.test(h)) badArt.push(c.id);
      } catch (e) { badArt.push(c.id + ': ' + e.message); }
    });
    check('every illustration renders', badArt.length === 0, badArt.slice(0, 5));
    const noAsset = all.filter((c) => c.art.e && c.art.e.indexOf('svg:') !== 0 && !RB.util.emojiSrc(c.art.e)).map((c) => c.id);
    check('every picture has local artwork', noAsset.length === 0, noAsset);
    // New categories (2026-12-29 request)
    const cat = (id) => RB.vocab.get(id);
    const words = (id) => cat(id).cards.map((c) => c.word);
    check('Food and Snacks has no fruits', !['Apple', 'Banana', 'Orange', 'Grapes', 'Strawberry', 'Watermelon'].some((w) => words('food').includes(w)));
    check('Food and Snacks has fries, burger, chips, cookies, biscuits, pizza, tacos', ['French Fries', 'Hamburger', 'Chips', 'Cookies', 'Biscuits', 'Pizza', 'Taco'].every((w) => words('food').includes(w)), words('food'));
    check('Fruits category has the fruits', ['Apple', 'Banana', 'Orange', 'Grapes', 'Strawberry', 'Watermelon', 'Mango', 'Pineapple'].every((w) => words('fruits').includes(w)));
    check('Vegetables category', ['Carrot', 'Potato', 'Tomato', 'Corn', 'Broccoli'].every((w) => words('vegetables').includes(w)) && cat('vegetables').cards.length >= 12);
    check('Insects category', ['Ant', 'Bee', 'Butterfly', 'Ladybug', 'Spider'].every((w) => words('insects').includes(w)));
    check('Parts of the House category', ['Roof', 'Door', 'Window', 'Kitchen', 'Bedroom', 'Bathroom', 'Stairs'].every((w) => words('house').includes(w)));
    check('School Supplies category', ['Pencil', 'Eraser', 'Ruler', 'Scissors', 'Backpack', 'Notebook'].every((w) => words('school').includes(w)));
    check('Toys category', ['Teddy Bear', 'Doll', 'Ball', 'Kite', 'Puzzle', 'Robot'].every((w) => words('toys').includes(w)));
    check('Famous Places include the new landmarks', ['Big Ben', 'Colosseum', 'Sydney Opera House', 'Mount Fuji', 'Machu Picchu', 'Niagara Falls'].every((w) => words('landmarks').includes(w)) && cat('landmarks').cards.length >= 25);
    check('7 continents', words('continents').join() === 'Asia,Africa,North America,South America,Europe,Oceania,Antarctica', words('continents'));
    check('Countries and Flags use the same country list', cat('countries').cards.length === RB.WORLD.length && cat('flags').cards.length === RB.WORLD.length && RB.WORLD.length >= 30);
    check('every country has a flag, a map outline and a continent', RB.WORLD.every((r) => RB.MAPS.countries[r[0]] && RB.MAPS.continents[r[3]]), RB.WORLD.filter((r) => !RB.MAPS.countries[r[0]]).map((r) => r[1]));
    check('flag cards show the flag picture', /flag-img/.test(RB.art.render(cat('flags').cards[0])) && /assets\/flags\/us\.svg/.test(RB.art.render(cat('flags').cards[0])));
    check('country cards show outline + flag badge', /flag-badge/.test(RB.art.render(cat('countries').cards[0])) && /<path d="M/.test(RB.art.render(cat('countries').cards[0])));
    check('continent cards show a map', cat('continents').cards.every((c) => /map-svg/.test(RB.art.render(c))));
    check('Philippines is included', words('countries').includes('Philippines') && words('flags').includes('Philippines'));

    // Pronunciation safety (2026-12-29): letters were mispronounced (A sounded like I)
    const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    check('every letter has a spoken form', ALPHA.every((L) => RB.letterSay(L) && RB.letterSay(L).length > 0));
    check('letter A is not spoken as "ay" (sounds like "eye")', RB.letterSay('A') !== 'ay' && /letter A/.test(RB.letterSay('A')), RB.letterSay('A'));
    check('letters G and R use the checked spellings', RB.letterSay('G') === 'gee' && RB.letterSay('R') === 'are');
    check('no letter uses a spelling known to be misread', ALPHA.every((L) => !['ay', 'aye', 'jee', 'ar', 'eh'].includes(RB.letterSay(L))));
    const readCard = cat('actions').cards.find((c) => c.word === 'Read');
    check('"Read" is spoken as "reed"; example sentence is not ambiguous', readCard.say === 'Reed' && !/\bI read\b/.test(readCard.sentence), readCard.sentence);
    check('"Close" is spoken with context', cat('actions').cards.find((c) => c.word === 'Close').say === 'Close the door');
    const aCard = cat('alphabet').cards[0];
    check('alphabet sentences are spoken with "The letter A"', RB.vocab.spokenSentence(aCard) === 'The letter A is for apple.' && aCard.sentence === 'A is for apple.', RB.vocab.spokenSentence(aCard));
    check('action cards use the cartoon kid', RB.vocab.get('actions').cards.every((c) => c.art.pose));
    check('animal card back data (dog)', all.find((c) => c.id === 'animals-dog').sound === 'Woof! Woof!');

    // 17. Navigation
    await go('#/learn', 250);
    check('learn view shown', document.body.classList.contains('on-learn') && !$('#viewLearn').hidden && $('#viewBoard').hidden);
    check('nav tab active', $('.nav-tab[data-view="learn"]').classList.contains('active'));
    check('homepage title', $('.hero-title').textContent === "LET'S LEARN ENGLISH!" && /Explore, Discover/.test($('.hero-sub').textContent));
    check('every category has a card on the homepage, with counts', $$('.cat-card').length === NCAT && /30 cards/.test($('.cat-card[data-cat="animals"]').textContent));
    check('reward controls hidden on flashcards', getComputedStyle($('#controls')).display === 'none');
    check('student chip shows name', /Alex/.test($('#studentChip').textContent));

    // 18. Every category opens
    const failedCats = [];
    for (const cat of RB.vocab.categories) {
      await go('#/learn/' + cat.id, 120);
      const n = LS.deck(cat.id).length;
      if (!$('.fc-card .art-main') || count() !== '1 / ' + n) failedCats.push(cat.id + ' ' + count());
    }
    check('all categories open with a card', failedCats.length === 0, failedCats);

    // 19. Flashcard controls
    await go('#/learn/animals', 200);
    check('first card is Dog', $('.fc-card:not(.leaving) .word-text').textContent === 'DOG');
    check('spelling tiles D-O-G', $$('.fc-card:not(.leaving) .ltile').map((t) => t.textContent).join('') === 'DOG');
    learn('next').click(); await sleep(60);
    check('next card', count() === '2 / 30' && $('.fc-card:not(.leaving) .word-text').textContent === 'CAT');
    check('slide animation classes', !!$('.fc-card.enter-right') && !!$('.fc-card.leaving'));
    learn('prev').click(); await sleep(450);
    check('previous card', count() === '1 / 30' && $$('.fc-card').length === 1);
    learn('flip').click();
    check('flip shows back', $('.fc-card').classList.contains('flipped') && /A dog is an animal/.test($('.fc-back').textContent) && /Woof/.test($('.fc-back').textContent));
    $('.fc-card .fc-front').click();
    check('click card flips back', !$('.fc-card').classList.contains('flipped'));
    learn('toggle-word').click();
    check('hide word', $('.fc-stage').classList.contains('hide-word') && LS.prefs.showWord === false);
    learn('toggle-word').click();
    check('show word', !$('.fc-stage').classList.contains('hide-word'));
    learn('toggle-spell').click();
    check('hide spelling', $('.fc-stage').classList.contains('hide-spell'));
    learn('toggle-spell').click();
    learn('toggle-sentence').click();
    check('show sentence', !$('.fc-stage').classList.contains('hide-sentence') && /I have a/.test($('.fc-front .fc-sentence').textContent));
    learn('toggle-sentence').click();

    // 20. Pronunciation
    if (window.speechSynthesis) {
      learn('say').click();
      check('listen says the word', lastSaid().text === 'Dog' && lastSaid().rate > 0.8, lastSaid());
      learn('slow').click();
      check('slow pronunciation', lastSaid().text === 'Dog' && lastSaid().rate < 0.7, lastSaid());
      spoken.length = 0;
      learn('spell').click(); await sleep(500);
      check('spell says each letter', spoken.map((s) => s.text).join(',') === 'dee,oh,gee', spoken.map((s) => s.text));
      $('.fc-card .ltile').click();
      check('tap a letter to hear it', lastSaid().text === 'dee');
      $('.fc-card [data-learn="say-sentence"]').click();
      check('say the example sentence', lastSaid().text === 'I have a dog.');
      LS.setPref('voiceOn', false); spoken.length = 0;
      learn('say').click();
      check('voice off is silent', spoken.length === 0);
      LS.setPref('voiceOn', true);
      await go('#/learn/alphabet', 150);
      learn('say').click();
      check('alphabet says letter name + word', lastSaid().text === 'letter A. Apple', lastSaid());
      spoken.length = 0;
      RB.speech.spell('CAT', null, null); await sleep(900);
      check('spelling CAT says see, letter A, tee', spoken.map((s) => s.text).join(',') === 'see,letter A,tee', spoken.map((s) => s.text));
      await go('#/learn/animals', 150);
      learn('settings').click(); await sleep(60);
      $('.modal [data-letters]').click(); await sleep(250);
      check('letter check dialog lists all 26 letters', $$('.modal-letters .lc-row').length === 26);
      spoken.length = 0;
      $('.modal-letters [data-play="A"]').click();
      check('letter check plays a letter', lastSaid().text === 'letter A', lastSaid());
      const inp = $('.modal-letters .lc-input[data-letter="A"]');
      inp.value = 'hey eigh'; inp.dispatchEvent(new Event('change', { bubbles: true }));
      check('teacher can correct a letter (saved)', RB.letterSay('A') === 'hey eigh' && lastSaid().text === 'hey eigh' && LS.prefs.letters.A === 'hey eigh');
      LS.reload();
      check('letter correction survives reload', RB.letterSay('A') === 'hey eigh');
      $('.modal-letters [data-reset]').click();
      check('reset letters restores the default', RB.letterSay('A') === 'letter A');
      $('.modal-letters [data-close]').click(); await sleep(250);
    } else {
      check('speech API available', false, 'no speechSynthesis');
    }

    // 21. Shuffle, random, favorites, teacher mode, fullscreen, keyboard
    learn('shuffle').click(); await sleep(450);
    check('shuffle keeps all cards', RB.classroom.state.cards.length === 30 && count() === '1 / 30');
    learn('random').click();
    check('random mode on', RB.classroom.state.random === true && /Random/.test(count()));
    const idxBefore = RB.classroom.state.index;
    learn('next').click(); await sleep(450);
    check('random picks a different card', RB.classroom.state.index !== idxBefore);
    learn('prev').click(); await sleep(450);
    check('random prev goes back', RB.classroom.state.index === idxBefore);
    learn('random').click();
    const favId = RB.classroom.state.cards[RB.classroom.state.index].id;
    learn('fav').click();
    check('favorite saved', LS.isFav(favId) && learn('fav').classList.contains('fav-on'));
    check('favorites deck has it', LS.deck('favorites').some((c) => c.id === favId));
    learn('teacher-mode').click();
    check('teacher mode off = simple toolbar', $('.fc-tools').classList.contains('simple') && getComputedStyle($('[data-learn="shuffle"]').closest('.tgroup')).display === 'none');
    learn('teacher-mode').click();
    check('teacher mode back on', !$('.fc-tools').classList.contains('simple'));
    learn('teach').click(); await sleep(100);
    check('fullscreen teaching mode on', document.body.classList.contains('teach-mode') && getComputedStyle($('.topbar')).display === 'none');
    learn('teach-exit').click(); await sleep(100);
    check('exit fullscreen teaching mode', !document.body.classList.contains('teach-mode'));
    const i0 = RB.classroom.state.index;
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    check('keyboard → next', RB.classroom.state.index === (i0 + 1) % 30);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    check('keyboard space flips', $('.fc-card:not(.leaving)').classList.contains('flipped'));
    await sleep(450);

    // 22. Favorites category
    await go('#/learn/favorites', 150);
    check('favorites category opens', count() === '1 / 1');

    // 23. Custom flashcards
    await go('#/learn', 150);
    $('[data-learn="new-card"]').click(); await sleep(60);
    let ed = $('.modal-card-editor form');
    check('card editor opens', !!ed && ed.elements.cat.value === 'mycards');
    ed.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    check('editor requires a word', /type the vocabulary word/.test($('.modal-card-editor .form-error').textContent));
    typeInto(ed.elements.word, 'Rocket Ship');
    ed.querySelector('.emoji-pick[data-emoji="🎈"]').click();
    typeInto(ed.elements.say, 'rocket ship');
    ed.elements.def.value = 'It flies to space.\nIt is fast.';
    typeInto(ed.elements.sentence, 'I see a rocket ship.');
    check('editor preview', /ROCKET SHIP/.test($('.card-preview').textContent));
    ed.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await sleep(300);
    const mine = LS.customCards();
    check('custom card saved', mine.length === 1 && mine[0].word === 'Rocket Ship' && mine[0].def.length === 2 && mine[0].art.e === '🎈');
    check('opens My Cards on the new card', location.hash === '#/learn/mycards' && $('.fc-card .word-text').textContent === 'ROCKET SHIP');
    check('custom card edit/delete visible', $('.deck').classList.contains('is-custom'));
    learn('edit').click(); await sleep(60);
    ed = $('.modal-card-editor form');
    check('editor prefilled', ed.elements.word.value === 'Rocket Ship' && ed.elements.sentence.value === 'I see a rocket ship.');
    ed.elements.word.value = 'Space Rocket';
    ed.elements.cat.value = 'transport';
    ed.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await sleep(250);
    check('custom card edited', LS.customCards()[0].word === 'Space Rocket' && LS.customCards()[0].cat === 'transport');
    check('custom card appears in its category', LS.deck('transport').some((c) => c.word === 'Space Rocket') && LS.deck('transport').length === 19);
    const pic = await RB.modals.resizeImage(new File([await new Promise((r) => { const cv = document.createElement('canvas'); cv.width = 500; cv.height = 400; cv.getContext('2d').fillRect(0, 0, 500, 400); cv.toBlob(r); })], 'p.png', { type: 'image/png' }), 360);
    const imgCard = LS.saveCard({ word: 'Photo', cat: LS.addCategory('Toys', '🧸').id, art: { img: pic }, def: ['A photo.'], sentence: 'I like the photo.' });
    check('custom card with uploaded picture', !!imgCard && /<img class="art-photo"/.test(RB.art.render(imgCard)));
    await go('#/learn', 150);
    check('custom category on homepage', $$('.cat-card').length === NCAT + 1 && /Toys/.test($('.cat-grid').textContent));
    LS.reload();
    check('custom cards persist after reload', LS.customCards().length === 2 && LS.state.customCats.length === 1 && LS.isFav(favId));
    await go('#/learn/' + imgCard.cat, 150);
    learn('delete').click(); await sleep(60);
    $('.modal [data-ok]').click(); await sleep(250);
    check('custom card deleted', LS.customCards().length === 1 && /No cards here yet/.test($('.deck').textContent));

    // 24. Learning activities
    for (const g of ['guess', 'spell', 'see', 'match', 'listen']) {
      await go('#/learn/animals/game/' + g, 200);
      if (!$('.game-' + g)) { check('game ' + g + ' opens', false); continue; }
      const card = RB.games.state.card;
      if (g === 'guess') {
        check('guess: word hidden first', !!$('.hidden-answer'));
        $('.game [data-learn="reveal"]').click();
        check('guess: reveal shows word', $('.answer-word').textContent === card.word.toUpperCase());
      }
      if (g === 'spell') {
        check('spell: blanks for each letter', $$('.blank').length === card.spell.replace(/\s/g, '').length);
        $('.game [data-learn="reveal"]').click(); await sleep(card.spell.length * 250 + 500);
        check('spell: reveal fills letters', $$('.blank').map((b) => b.textContent).join('') === card.spell.replace(/\s/g, ''));
      }
      if (g === 'see') {
        const q1 = $('.prompt.question').textContent;
        $('.game [data-learn="nextq"]').click();
        check('see: next question', $('.prompt.question').textContent !== q1 && /Question 2/.test($('.prompt.question').textContent));
        $('.game [data-learn="correct"]').click();
        check('see: correct adds a star', $('.score-num').textContent === '1');
      }
      if (g === 'match' || g === 'listen') {
        const choices = $$('.choice');
        check(g + ': 4 options incl. answer', choices.length === 4 && choices.some((c) => c.dataset.pick === card.id));
        const wrong = choices.find((c) => c.dataset.pick !== card.id);
        wrong.click();
        check(g + ': wrong answer shakes', wrong.classList.contains('wrong') && $('.score-num').textContent === '0');
        choices.find((c) => c.dataset.pick === card.id).click();
        check(g + ': right answer scores', $('.choice.right') && $('.score-num').textContent === '1');
        if (g === 'listen' && window.speechSynthesis) check('listen: word is spoken', spoken.some((s) => s.text === card.say));
      }
      $('.game [data-learn="next"]').click();
      check(g + ': next picture', RB.games.state.card !== card);
    }

    // All cards of a subject on one page
    await go('#/learn/continents', 200);
    check('deck has an All cards button', !!$('.deck-head .all-btn') && !!learn('all'));
    $('.deck-head .all-btn').click(); await sleep(250);
    check('all-cards page shows every continent', location.hash === '#/learn/continents/all' && $$('.all-card').length === 7 && /oceania/i.test($('.all-grid').textContent), [location.hash, $$('.all-card').length]);
    check('all-cards page shows pictures', $$('.all-card .art-main').length === 7);
    const sb = $('.all-search input'); sb.value = 'eur'; sb.dispatchEvent(new Event('input', { bubbles: true }));
    check('search filters the cards', $$('.all-card').filter((a) => !a.hidden).length === 1);
    sb.value = ''; sb.dispatchEvent(new Event('input', { bubbles: true }));
    $$('.all-card').find((a) => /europe/i.test(a.textContent)).click(); await sleep(400);
    check('tapping a card opens it for practice', location.hash === '#/learn/continents' && count() === '5 / 7' && $('.fc-card:not(.leaving) .word-text').textContent === 'EUROPE', [location.hash, count()]);
    learn('all').click(); await sleep(250);
    check('toolbar All Cards button works too', location.hash === '#/learn/continents/all');
    await go('#/learn/animals/all', 250);
    check('big subjects list every card (30 animals)', $$('.all-card').length === 30);
    // 25. Reward Board integration
    const totalBefore = RB.store.total();
    await go('#/learn/animals', 150);
    learn('reward').click(); await sleep(60);
    check('reward picker lists rewards', $$('.reward-pick').length === RB.store.allRewards().length);
    $('.reward-pick[data-give="star"]').click(); await sleep(100);
    check('reward given from flashcards', RB.store.total() === totalBefore + 1 && $('#celebration').classList.contains('show'));
    await sleep(1900);
    check('chip total updated', /1/.test($('.chip-stars').textContent));
    $('.nav-tab[data-view="board"]').click(); await sleep(200);
    check('switch back to Reward Board', document.body.classList.contains('on-board') && !$('#viewBoard').hidden);
    check('reward is on the board', tileCount('star') === 'x1' && S().studentName === 'Alex');
    $('.nav-tab[data-view="learn"]').click(); await sleep(200);
    check('switch to flashcards again', document.body.classList.contains('on-learn') && !!$('.learn-home'));
    check('no horizontal scroll (flashcards)', document.documentElement.scrollWidth <= window.innerWidth, [document.documentElement.scrollWidth, window.innerWidth]);
    // Copyright / ownership (2026-12-29)
    check('credit line with logo is on screen', /Christine Joy Portuguez/.test($('.brand-credit').textContent) && !!$('.brand-credit img'));
    $('.brand-credit').click(); await sleep(250);
    check('About box shows logo, owner and rights', !!$('.modal-about img[alt="Christine Joy Portuguez"]') && /All rights reserved/.test($('.modal-about').textContent) && /Christine Joy Portuguez/.test($('.modal-about').textContent));
    $('.modal-about [data-close].btn').click(); await sleep(250);
    await go('#/board', 150);
    check('no JS errors', window.__errors.length === 0, window.__errors);
  } catch (e) {
    failed++;
    out.push('FAIL exception: ' + (e && e.stack || e));
  }

  out.unshift((failed ? 'RESULT: ' + failed + ' FAILED' : 'RESULT: ALL PASSED') + ' (' + out.length + ' checks)');
  document.getElementById('results').textContent = out.join('\n');
  document.title = failed ? 'FAILED' : 'PASSED';
  try { Object.keys(localStorage).filter((k) => k.indexOf(window.RB_STORAGE_KEY) === 0).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
})();
