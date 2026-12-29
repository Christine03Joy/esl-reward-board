/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * Vocabulary library registry.
 * Each category lives in its own file in js/learn/data/ and calls RB.vocab.add({...}).
 *
 * Card shorthand inside a category file:
 *   ['Word', art, 'Definition line 1|line 2|line 3', 'Example sentence.', { extra fields }]
 * art: an emoji string ('🐶') or an object such as { e:'🐶', badge:'🦴', fx:'rain' },
 *      { svg:'submarine' }, { color:'#E53935', obj:'🍎' }, { shape:'circle' },
 *      { num:3 }, { letter:'A', e:'🍎' }, { drink:'#FFA726', fruit:'🍊' },
 *      { pose:'clap' }, { body:'eyes' }, { img:'data:image/...' }.
 * Extra fields: title (big text instead of word), say (what the voice says),
 *      spell (letters to show), sound (animal sound), q (questions for "What do you see?").
 */
(function (RB) {
  'use strict';

  const categories = [];
  const byId = {};

  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'card';
  }

  function normalize(c, cat) {
    const o = Array.isArray(c)
      ? Object.assign({ word: c[0], art: c[1], def: c[2], sentence: c[3] }, c[4] || {})
      : Object.assign({}, c);
    o.cat = o.cat || cat.id;
    o.id = o.id || cat.id + '-' + slug(o.word);
    if (typeof o.art === 'string') o.art = { e: o.art };
    o.art = o.art || { e: '⭐' };
    o.def = Array.isArray(o.def) ? o.def : String(o.def || '').split('|').map((s) => s.trim()).filter(Boolean);
    o.sentence = o.sentence || '';
    o.spell = (o.spell || o.word).toUpperCase();
    o.say = o.say || o.word;
    return o;
  }

  function add(cat) {
    cat.cards = (cat.cards || []).map((c) => normalize(c, cat));
    cat.q = cat.q || ['What is this?', 'What color is it?', 'Do you like it?'];
    categories.push(cat);
    byId[cat.id] = cat;
  }

  function allCards() {
    return categories.reduce((list, c) => list.concat(c.cards), []);
  }

  /** What the voice says for a card. Letters go through RB.letterSay so every letter is pronounced correctly. */
  function spoken(card) {
    if (card.letter && RB.letterSay) return RB.letterSay(card.letter) + '. ' + card.word;
    return card.say || card.word;
  }

  /** What the voice says for the example sentence (can differ from what is shown, e.g. 'A is for apple'). */
  function spokenSentence(card) {
    return card.saySentence || card.sentence;
  }

  RB.vocab = { add, normalize, slug, categories, get: (id) => byId[id] || null, allCards, spoken, spokenSentence };
})(window.RB);
