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
    check('no JS errors', window.__errors.length === 0, window.__errors);
  } catch (e) {
    failed++;
    out.push('FAIL exception: ' + (e && e.stack || e));
  }

  out.unshift((failed ? 'RESULT: ' + failed + ' FAILED' : 'RESULT: ALL PASSED') + ' (' + out.length + ' checks)');
  document.getElementById('results').textContent = out.join('\n');
  document.title = failed ? 'FAILED' : 'PASSED';
  try { localStorage.removeItem(window.RB_STORAGE_KEY); } catch (e) { /* ignore */ }
})();
