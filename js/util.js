/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/* Shared helpers: escaping, random picks, reward visuals, toast messages. */
window.RB = window.RB || {};

(function (RB) {
  'use strict';

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ESC[c]);
  }

  /** Random item from a list, avoiding `avoid` when possible. */
  function pick(list, avoid) {
    if (list.length < 2) return list[0];
    let v;
    do { v = list[Math.floor(Math.random() * list.length)]; } while (v === avoid);
    return v;
  }

  /** Only accept raster data-URL images we created ourselves. */
  function safeImage(src) {
    return typeof src === 'string' && /^data:image\/(png|jpeg|webp|gif);base64,[a-z0-9+/=]+$/i.test(src) ? src : '';
  }

  /* ---- Emoji artwork: local Fluent Emoji SVGs (assets/emoji), falling back to system emoji ---- */

  function emojiKey(e) {
    return Array.from(String(e)).map((c) => c.codePointAt(0).toString(16)).filter((h) => h !== 'fe0f').join('-');
  }

  /** Path of the local SVG for an emoji, or '' if we don't have one. */
  function emojiSrc(e) {
    if (!e || !RB.EMOJI_ASSETS) return '';
    const k = emojiKey(e);
    return RB.EMOJI_ASSETS.has(k) ? (window.RB_ASSET_BASE || '') + 'assets/emoji/' + k + '.svg' : '';
  }

  /** <img> of the emoji artwork (or a text emoji if there is no artwork). */
  function emojiImg(e, cls) {
    const src = emojiSrc(e);
    if (src) return '<img class="emo ' + (cls || '') + '" src="' + src + '" alt="" draggable="false" decoding="async">';
    return '<span class="emo emo-text ' + (cls || '') + '">' + escapeHtml(e) + '</span>';
  }

  /** Emoji artwork inside an inline <svg>. */
  function emojiSvg(e, x, y, size, attrs) {
    const src = emojiSrc(e);
    const a = attrs || '';
    if (src) return '<image href="' + src + '" x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" ' + a + '/>';
    return '<text x="' + (x + size / 2) + '" y="' + (y + size * 0.85) + '" font-size="' + size * 0.9 + '" text-anchor="middle" ' + a + '>' + escapeHtml(e) + '</text>';
  }

  /** HTML for a reward's picture: uploaded image, else emoji artwork, else emoji text. */
  function rewardVisual(reward) {
    const img = safeImage(reward && reward.image);
    if (img) return '<img class="reward-img" src="' + img + '" alt="" draggable="false">';
    const e = (reward && reward.emoji) || '⭐';
    const src = emojiSrc(e);
    if (src) return '<img class="reward-img" src="' + src + '" alt="" draggable="false" decoding="async">';
    return '<span class="reward-emoji">' + escapeHtml(e) + '</span>';
  }

  /** "You earned a STAR!", "an ICE CREAM!", "COOKIES!" */
  function earnedText(reward) {
    const name = String(reward.name || 'reward').toUpperCase();
    if (/[^S]S$/.test(name)) return 'You earned ' + name + '!';
    const article = /^[AEIOU]/.test(name) ? 'an' : 'a';
    return 'You earned ' + article + ' ' + name + '!';
  }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  let toastTimer = 0;
  function toast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.remove('show');
    void el.offsetWidth; // restart animation
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  /** Fisher–Yates shuffle (returns a new array). */
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  RB.util = { escapeHtml, pick, shuffle, safeImage, rewardVisual, earnedText, reducedMotion, emojiKey, emojiSrc, emojiImg, emojiSvg };
  RB.toast = toast;
})(window.RB);
