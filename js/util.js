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

  /** HTML for a reward's picture: uploaded image if present, else emoji. */
  function rewardVisual(reward) {
    const img = safeImage(reward && reward.image);
    if (img) return '<img class="reward-img" src="' + img + '" alt="" draggable="false">';
    return '<span class="reward-emoji">' + escapeHtml((reward && reward.emoji) || '⭐') + '</span>';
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

  RB.util = { escapeHtml, pick, safeImage, rewardVisual, earnedText, reducedMotion };
  RB.toast = toast;
})(window.RB);
