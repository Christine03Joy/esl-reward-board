/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/* Lightweight canvas confetti: bursts from a point and gentle rain from the top. */
(function (RB) {
  'use strict';

  const COLORS = ['#FF5FA2', '#FFD23F', '#4F8CFF', '#8B5CF6', '#3DDC97', '#FF8A3D', '#7FE3FF', '#FF4D6D'];
  const MAX_PARTS = 700;
  let canvas, ctx, W = 0, H = 0;
  let parts = [];
  let running = false;

  function init() {
    canvas = document.getElementById('confetti');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function amount(n) {
    return Math.max(1, Math.round(n * (RB.util.reducedMotion() ? 0.3 : 1)));
  }

  function make(x, y, vx, vy, size, floaty) {
    return {
      x, y, vx, vy, size, floaty,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.3,
      tilt: Math.random() * Math.PI * 2,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      shape: Math.random() < 0.55 ? 0 : (Math.random() < 0.6 ? 1 : 2),
      life: 0,
      max: floaty ? 420 : 140 + Math.random() * 80
    };
  }

  function add(p) {
    if (parts.length < MAX_PARTS) parts.push(p);
  }

  /** Explosion of confetti from (x, y). */
  function burst(opts) {
    if (!ctx) return;
    const o = opts || {};
    const x = o.x == null ? W / 2 : o.x;
    const y = o.y == null ? H / 2 : o.y;
    const speed = o.speed || 12;
    const n = amount(o.count || 80);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = speed * (0.35 + Math.random() * 0.8);
      add(make(x, y, Math.cos(a) * s, Math.sin(a) * s - speed * 0.35, (o.size || 7) + Math.random() * 6, false));
    }
    start();
  }

  /** Confetti falling gently from the top of the screen. */
  function rain(count) {
    if (!ctx) return;
    const n = amount(count || 80);
    for (let i = 0; i < n; i++) {
      add(make(Math.random() * W, -20 - Math.random() * H * 0.5, (Math.random() - 0.5) * 1.5, 1.5 + Math.random() * 2.5, 7 + Math.random() * 6, true));
    }
    start();
  }

  function start() {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  }

  function star(c, r) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 ? r * 0.45 : r;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    c.closePath();
    c.fill();
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    const next = [];
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (p.floaty) {
        p.vy = Math.min(p.vy + 0.02, 3.2);
        p.vx += Math.sin(p.life / 18 + p.tilt) * 0.04;
      } else {
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.24;
      }
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.tilt += 0.12;
      p.life++;
      if (p.life > p.max || p.y > H + 30) continue;
      next.push(p);
      const fade = p.life > p.max - 30 ? (p.max - p.life) / 30 : 1;
      ctx.save();
      ctx.globalAlpha = Math.max(0, fade);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === 0) {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, (p.size / 2) * Math.abs(Math.cos(p.tilt)) + 1);
      } else if (p.shape === 1) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2.6, 0, Math.PI * 2);
        ctx.fill();
      } else {
        star(ctx, p.size / 1.6);
      }
      ctx.restore();
    }
    parts = next;
    if (parts.length) requestAnimationFrame(frame);
    else { running = false; ctx.clearRect(0, 0, W, H); }
  }

  function clear() {
    parts = [];
  }

  RB.confetti = { init, burst, rain, clear };
})(window.RB);
