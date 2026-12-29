/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * How each letter of the alphabet is SPOKEN (used when spelling words and on the A–Z cards).
 *
 * Why not just send "A" or "ay" to the voice?
 *  - A lone "A" is read as the word "a" ("uh").
 *  - "ay" is read as the word "aye", which sounds like "eye" — so A came out as I.
 * Each entry below was checked by speaking it with the Windows voices (David and Zira) and having a
 * speech recognizer say which letter it heard. Voices differ, so Settings → "Check letter sounds"
 * lets the teacher listen to all 26 and correct any letter on their own device.
 */
(function (RB) {
  'use strict';

  const DEFAULT = {
    A: 'letter A', B: 'bee', C: 'see', D: 'dee', E: 'ee', F: 'ef', G: 'gee', H: 'aitch', I: 'eye',
    J: 'jay', K: 'kay', L: 'el', M: 'em', N: 'en', O: 'oh', P: 'pee', Q: 'cue', R: 'are', S: 'ess',
    T: 'tee', U: 'you', V: 'vee', W: 'double you', X: 'ex', Y: 'why', Z: 'zee'
  };

  /** Text to give the voice for a letter (teacher's correction first, then the checked default). */
  function letterSay(ch) {
    const L = String(ch).toUpperCase();
    const mine = RB.learnStore && RB.learnStore.prefs.letters && RB.learnStore.prefs.letters[L];
    return mine || DEFAULT[L] || String(ch);
  }

  RB.LETTER_DEFAULT = DEFAULT;
  RB.letterSay = letterSay;
})(window.RB);
