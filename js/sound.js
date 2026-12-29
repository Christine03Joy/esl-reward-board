/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/* Celebration sounds made with the Web Audio API (no audio files needed). */
(function (RB) {
  'use strict';

  let ctx = null;

  function audio() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { ctx = new C(); } catch (e) { return null; }
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function on() { return RB.store.state.sound; }

  function tone(freq, start, dur, type, vol, endFreq) {
    const c = audio();
    if (!c) return;
    const t = c.currentTime + start;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol || 0.16, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  RB.sound = {
    /** Happy rising chime when a reward pops up. */
    reward() {
      if (!on()) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.07, 0.32, 'triangle', 0.15));
      tone(1568, 0.3, 0.45, 'sine', 0.06);
      tone(2093, 0.36, 0.5, 'sine', 0.05);
    },
    /** Soft "thump" when the reward stamps onto the board. */
    stamp() {
      if (!on()) return;
      tone(220, 0, 0.18, 'sine', 0.22, 70);
      tone(1318.5, 0.02, 0.12, 'triangle', 0.05);
    },
    /** Fanfare for milestones. */
    milestone() {
      if (!on()) return;
      const notes = [[523.25, 0], [523.25, 0.12], [523.25, 0.24], [698.46, 0.36], [880, 0.6], [1046.5, 0.78]];
      notes.forEach(([f, s]) => { tone(f, s, 0.3, 'square', 0.06); tone(f, s, 0.35, 'triangle', 0.12); });
      tone(1046.5, 0.78, 0.9, 'triangle', 0.14);
      tone(1318.5, 0.78, 0.9, 'sine', 0.08);
    },
    /** Small pop for buttons such as undo. */
    pop() {
      if (!on()) return;
      tone(660, 0, 0.1, 'sine', 0.1, 330);
    },
    /** Must be called from a click so browsers allow audio. */
    unlock() { if (on()) audio(); }
  };
})(window.RB);
