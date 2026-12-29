/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * Pronunciation with the browser's free Web Speech API (speechSynthesis).
 * Picks the most natural-sounding English voice available on the device.
 */
(function (RB) {
  'use strict';

  const synth = window.speechSynthesis;
  const supported = !!(synth && window.SpeechSynthesisUtterance);
  let voices = [];
  let token = 0;
  const listeners = [];

  function loadVoices() {
    if (!supported) return;
    voices = synth.getVoices().filter((v) => /^en([-_]|$)/i.test(v.lang));
    listeners.forEach((fn) => fn(voices));
  }

  if (supported) {
    loadVoices();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);
    else synth.onvoiceschanged = loadVoices;
  }

  function score(v) {
    const n = v.name;
    let s = 0;
    if (/natural|neural|premium|enhanced/i.test(n)) s += 6;
    if (/online/i.test(n)) s += 2;
    if (/google/i.test(n)) s += 3;
    if (/aria|jenny|ana|samantha|ava|allison|libby|sonia|emma|guy|michelle|zira|karen|daniel/i.test(n)) s += 3;
    if (/en[-_]US/i.test(v.lang)) s += 2;
    else if (/en[-_]GB/i.test(v.lang)) s += 1;
    return s;
  }

  function best() {
    const pref = RB.learnStore.prefs.voice;
    const chosen = pref && voices.find((v) => v.name === pref);
    if (chosen) return chosen;
    return voices.slice().sort((a, b) => score(b) - score(a))[0] || null;
  }

  function on() { return supported && RB.learnStore.prefs.voiceOn; }

  function utter(text, opts) {
    const u = new SpeechSynthesisUtterance(text);
    const v = best();
    if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'en-US'; }
    u.rate = opts.rate || (opts.slow ? 0.55 : 0.9);
    u.pitch = 1.05;
    let done = false;
    const finish = () => { if (!done) { done = true; if (opts.onend) opts.onend(); } };
    u.onend = finish;
    u.onerror = finish;
    // Some browsers occasionally forget to fire "end".
    setTimeout(finish, 1200 + String(text).length * (opts.slow ? 160 : 90));
    synth.speak(u);
  }

  /** Say a word or sentence. opts: { slow, onend } */
  function say(text, opts) {
    const o = opts || {};
    token++;
    if (!on() || !text) { if (o.onend) o.onend(); return false; }
    synth.cancel();
    if (o.slow === undefined) o.slow = RB.learnStore.prefs.slow;
    utter(String(text), o);
    return true;
  }

  /**
   * Say each letter one by one. onLetter(index) is called as each letter
   * starts (index -1 when finished). Works silently if the voice is off.
   */
  function spell(letters, onLetter, onDone) {
    const list = Array.from(letters);
    const my = ++token;
    if (supported) synth.cancel();
    let i = 0;
    function next() {
      if (my !== token) return;
      while (i < list.length && !/[A-Za-z0-9]/.test(list[i])) i++;
      if (i >= list.length) {
        if (onLetter) onLetter(-1);
        if (onDone) onDone();
        return;
      }
      const idx = i++;
      const ch = list[idx];
      if (onLetter) onLetter(idx);
      if (on()) utter(RB.letterSay(ch), { rate: 0.85, onend: () => setTimeout(next, 140) });
      else setTimeout(next, 650);
    }
    next();
  }

  function stop() {
    token++;
    if (supported) synth.cancel();
  }

  RB.speech = {
    supported,
    say, spell, stop, best,
    get voices() { return voices; },
    onVoices: (fn) => listeners.push(fn)
  };
})(window.RB);
