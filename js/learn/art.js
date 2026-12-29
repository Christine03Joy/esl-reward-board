/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * Flashcard illustrations.
 * RB.art.render(card) -> HTML for the picture area of a card.
 * Uses local Fluent Emoji artwork plus hand-made SVG for landmarks, drinks,
 * shapes, colors, numbers, letters, and animated weather effects.
 */
(function (RB) {
  'use strict';

  const U = RB.util;
  const LINE = '#3B2A6B';
  const r1 = (n) => Math.round(n * 10) / 10;

  /* ---------- small helpers ---------- */

  function polygon(n, cx, cy, r, rot) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n - Math.PI / 2 + (rot || 0);
      pts.push(r1(cx + r * Math.cos(a)) + ',' + r1(cy + r * Math.sin(a)));
    }
    return pts.join(' ');
  }

  function starPts(cx, cy, R, r) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 ? r : R;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      pts.push(r1(cx + rad * Math.cos(a)) + ',' + r1(cy + rad * Math.sin(a)));
    }
    return pts.join(' ');
  }

  function cuteFace(cx, cy, s) {
    const k = s || 1;
    return '<g class="shape-face"><ellipse cx="' + (cx - 17 * k) + '" cy="' + cy + '" rx="' + 5 * k + '" ry="' + 6.5 * k + '" fill="' + LINE + '"/>' +
      '<ellipse cx="' + (cx + 17 * k) + '" cy="' + cy + '" rx="' + 5 * k + '" ry="' + 6.5 * k + '" fill="' + LINE + '"/>' +
      '<circle cx="' + (cx - 15.5 * k) + '" cy="' + (cy - 2.5 * k) + '" r="' + 1.8 * k + '" fill="#fff"/><circle cx="' + (cx + 18.5 * k) + '" cy="' + (cy - 2.5 * k) + '" r="' + 1.8 * k + '" fill="#fff"/>' +
      '<path d="M' + (cx - 9 * k) + ' ' + (cy + 10 * k) + ' Q' + cx + ' ' + (cy + 19 * k) + ' ' + (cx + 9 * k) + ' ' + (cy + 10 * k) + '" stroke="' + LINE + '" stroke-width="' + 3.4 * k + '" fill="none" stroke-linecap="round"/>' +
      '<circle cx="' + (cx - 28 * k) + '" cy="' + (cy + 9 * k) + '" r="' + 6 * k + '" fill="#FF8FA3" opacity=".55"/><circle cx="' + (cx + 28 * k) + '" cy="' + (cy + 9 * k) + '" r="' + 6 * k + '" fill="#FF8FA3" opacity=".55"/></g>';
  }

  function svg(inner, cls, vb) {
    return '<svg class="art-svg-el ' + (cls || '') + '" viewBox="' + (vb || '0 0 240 240') + '" aria-hidden="true">' + inner + '</svg>';
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const f = (v) => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
    const r = f((n >> 16) & 255);
    const g = f((n >> 8) & 255);
    const b = f(n & 255);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  /* ---------- custom illustrations ---------- */

  const CUSTOM = {
    submarine: () => svg(
      '<circle class="bubble-up" cx="200" cy="80" r="7" fill="#fff" opacity=".7"/><circle class="bubble-up b2" cx="212" cy="104" r="5" fill="#fff" opacity=".7"/><circle class="bubble-up b3" cx="190" cy="110" r="4" fill="#fff" opacity=".7"/>' +
      '<path d="M128 58 V40 H152" stroke="' + LINE + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="94" y="64" width="56" height="40" rx="14" fill="#FFC531" stroke="' + LINE + '" stroke-width="4"/>' +
      '<ellipse cx="124" cy="132" rx="90" ry="44" fill="#FFD84D" stroke="' + LINE + '" stroke-width="4"/>' +
      '<path d="M40 132 Q124 160 208 132" stroke="#E8A900" stroke-width="5" fill="none" opacity=".6"/>' +
      '<g stroke="' + LINE + '" stroke-width="4"><circle cx="88" cy="128" r="13" fill="#9EE3FF"/><circle cx="126" cy="128" r="13" fill="#9EE3FF"/><circle cx="164" cy="128" r="13" fill="#9EE3FF"/></g>' +
      '<path d="M34 132 L14 112 L14 152 Z" fill="#FF8A3D" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="84" cy="124" r="4" fill="#fff"/><circle cx="122" cy="124" r="4" fill="#fff"/><circle cx="160" cy="124" r="4" fill="#fff"/>'),

    balloon: () => svg(
      '<defs><clipPath id="bal-clip"><path d="M120 18 C182 18 204 68 198 100 C192 136 152 158 137 172 L103 172 C88 158 48 136 42 100 C36 68 58 18 120 18Z"/></clipPath></defs>' +
      '<g clip-path="url(#bal-clip)"><rect x="30" y="10" width="180" height="170" fill="#FF5FA2"/><ellipse cx="120" cy="95" rx="56" ry="120" fill="#FFD23F"/><ellipse cx="120" cy="95" rx="30" ry="120" fill="#4FB3FF"/><ellipse cx="120" cy="95" rx="10" ry="120" fill="#fff"/></g>' +
      '<path d="M120 18 C182 18 204 68 198 100 C192 136 152 158 137 172 L103 172 C88 158 48 136 42 100 C36 68 58 18 120 18Z" fill="none" stroke="' + LINE + '" stroke-width="4"/>' +
      '<path d="M106 172 L104 192 M134 172 L136 192" stroke="' + LINE + '" stroke-width="3"/>' +
      '<rect x="98" y="190" width="44" height="30" rx="6" fill="#C97B4A" stroke="' + LINE + '" stroke-width="4"/><path d="M98 202 H142 M112 190 V220 M128 190 V220" stroke="#9C5A30" stroke-width="2.5"/>'),

    eiffel: () => svg(
      '<g fill="#B07A4F" stroke="' + LINE + '" stroke-width="3.5" stroke-linejoin="round">' +
      '<path d="M56 222 L98 128 L142 128 L184 222 L158 222 Q120 168 82 222 Z"/>' +
      '<rect x="88" y="120" width="64" height="12" rx="3"/>' +
      '<path d="M100 120 L110 70 L130 70 L140 120 Z"/>' +
      '<rect x="102" y="64" width="36" height="9" rx="3"/>' +
      '<path d="M111 64 L117 22 L123 22 L129 64 Z"/></g>' +
      '<path d="M120 22 V6" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round"/>' +
      '<g stroke="#7A4E2D" stroke-width="2" opacity=".8"><path d="M104 136 L136 176 M136 136 L104 176 M86 168 L112 200 M154 168 L128 200 M108 78 L132 112 M132 78 L108 112 M116 30 L124 60 M124 30 L116 60"/></g>' +
      '<path d="M30 226 H210" stroke="#3DBE6B" stroke-width="8" stroke-linecap="round"/>'),

    greatwall: () => svg(
      '<path d="M0 170 Q60 110 120 140 T240 120 V240 H0 Z" fill="#7BCB6A"/><path d="M0 200 Q80 160 160 190 T240 180 V240 H0Z" fill="#5DB357"/>' +
      '<path d="M-6 196 C40 180 60 128 104 132 C150 136 160 96 246 100" stroke="' + LINE + '" stroke-width="30" fill="none" stroke-linecap="round"/>' +
      '<path d="M-6 196 C40 180 60 128 104 132 C150 136 160 96 246 100" stroke="#D9B47A" stroke-width="24" fill="none" stroke-linecap="round"/>' +
      '<path d="M-6 184 C40 168 60 116 104 120 C150 124 160 84 246 88" stroke="#C49A5E" stroke-width="10" fill="none" stroke-dasharray="9 7"/>' +
      '<g fill="#D9B47A" stroke="' + LINE + '" stroke-width="3.5" stroke-linejoin="round">' +
      '<path d="M50 162 V120 H54 V114 H62 V120 H68 V114 H76 V120 H80 V162 Z"/>' +
      '<path d="M170 106 V66 H174 V60 H182 V66 H188 V60 H196 V66 H200 V106 Z"/></g>' +
      '<rect x="59" y="134" width="12" height="16" rx="6" fill="' + LINE + '"/><rect x="179" y="78" width="12" height="16" rx="6" fill="' + LINE + '"/>'),

    pyramids: () => svg(
      '<circle cx="196" cy="44" r="22" fill="#FFD23F"/>' +
      '<path d="M0 196 Q60 182 120 192 T240 186 V240 H0 Z" fill="#F4C773"/>' +
      '<g stroke="' + LINE + '" stroke-width="3.5" stroke-linejoin="round">' +
      '<path d="M18 200 L82 92 L146 200 Z" fill="#F0B95B"/><path d="M82 92 L146 200 L104 200 Z" fill="#D9963A"/>' +
      '<path d="M120 200 L170 118 L220 200 Z" fill="#F0B95B"/><path d="M170 118 L220 200 L186 200 Z" fill="#D9963A"/></g>' +
      '<path d="M60 130 L104 130 M48 152 L116 152 M36 174 L128 174" stroke="#C98A34" stroke-width="2" opacity=".6"/>') +
      '<span class="art-mini" style="left:4%;bottom:6%">' + U.emojiImg('🐫') + '</span>',

    tajmahal: () => svg(
      '<rect x="20" y="206" width="200" height="22" rx="4" fill="#7FD0FF" stroke="' + LINE + '" stroke-width="3"/>' +
      '<g fill="#FFFFFF" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round">' +
      '<rect x="24" y="190" width="192" height="16" rx="3"/>' +
      '<rect x="30" y="84" width="10" height="106"/><rect x="200" y="84" width="10" height="106"/>' +
      '<path d="M27 86 Q35 66 43 86 Z"/><path d="M197 86 Q205 66 213 86 Z"/>' +
      '<rect x="62" y="116" width="116" height="74"/>' +
      '<path d="M82 116 C76 86 104 74 120 52 C136 74 164 86 158 116 Z"/>' +
      '<path d="M120 52 V36" fill="none"/>' +
      '<path d="M64 116 Q72 98 80 116 Z"/><path d="M160 116 Q168 98 176 116 Z"/>' +
      '<path d="M102 190 V150 Q120 128 138 150 V190 Z" fill="#E3ECF5"/></g>' +
      '<circle cx="120" cy="34" r="4" fill="#FFD23F" stroke="' + LINE + '" stroke-width="2"/>' +
      '<path d="M72 140 V176 M88 136 V176 M152 136 V176 M168 140 V176" stroke="#C9D6E3" stroke-width="5" stroke-linecap="round"/>'),

    cocoa: () => svg(
      '<path class="steam" d="M92 60 q-10 -14 0 -28 q10 -14 0 -28 M124 60 q-10 -14 0 -28 q10 -14 0 -28 M156 60 q-10 -14 0 -28 q10 -14 0 -28" stroke="#C9B6FF" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M176 108 C214 108 214 170 172 168" stroke="' + LINE + '" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M176 108 C214 108 214 170 172 168" stroke="#FF5FA2" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      '<path d="M54 80 H186 L176 200 Q174 214 160 214 H80 Q66 214 64 200 Z" fill="#FF5FA2" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cx="120" cy="82" rx="66" ry="14" fill="#7B4A2E" stroke="' + LINE + '" stroke-width="4"/>' +
      '<g fill="#fff" stroke="' + LINE + '" stroke-width="2.5"><rect x="88" y="66" width="20" height="16" rx="5" transform="rotate(-12 98 74)"/><rect x="116" y="62" width="20" height="16" rx="5" transform="rotate(10 126 70)"/><rect x="138" y="70" width="18" height="14" rx="5"/></g>' +
      '<path d="M84 130 H156 M90 160 H150" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/>') +
      '<span class="art-mini" style="right:2%;bottom:4%">' + U.emojiImg('🍫') + '</span>',

    skirt: () => svg(
      '<rect x="72" y="52" width="96" height="22" rx="8" fill="#E0559A" stroke="' + LINE + '" stroke-width="4"/>' +
      '<path d="M76 74 H164 L204 196 Q120 214 36 196 Z" fill="#FF7AB6" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M98 76 L82 202 M120 76 L120 206 M142 76 L158 202" stroke="#E0559A" stroke-width="4"/>' +
      '<g fill="#fff"><circle cx="70" cy="170" r="6"/><circle cx="102" cy="150" r="6"/><circle cx="140" cy="168" r="6"/><circle cx="176" cy="180" r="6"/><circle cx="118" cy="110" r="6"/></g>'),

    sweater: () => svg(
      '<path d="M84 40 L40 62 L16 150 L48 160 L64 106 L66 212 H174 L176 106 L192 160 L224 150 L200 62 L156 40 Q120 66 84 40 Z" fill="#3DBE9F" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M84 40 Q120 66 156 40" stroke="#2A9A80" stroke-width="10" fill="none"/>' +
      '<path d="M66 120 L84 104 L102 120 L120 104 L138 120 L156 104 L174 120" stroke="#fff" stroke-width="6" fill="none" stroke-linejoin="round"/>' +
      '<path d="M66 140 L84 124 L102 140 L120 124 L138 140 L156 124 L174 140" stroke="#FFD23F" stroke-width="6" fill="none" stroke-linejoin="round"/>' +
      '<rect x="66" y="196" width="108" height="16" fill="#2A9A80" stroke="' + LINE + '" stroke-width="4"/>' +
      '<path d="M16 150 L48 160" stroke="#2A9A80" stroke-width="12"/><path d="M192 160 L224 150" stroke="#2A9A80" stroke-width="12"/>'),

    xylophone: () => svg(
      '<path d="M30 84 L210 64 M30 172 L210 192" stroke="#B26A3C" stroke-width="12" stroke-linecap="round"/>' +
      ['#FF4D6D', '#FF8A3D', '#FFD23F', '#3DBE6B', '#4FB3FF', '#7C5CFF', '#FF7AB6'].map((c, i) => {
        const x = 40 + i * 24;
        const top = 86 - i * 3;
        const bot = 170 + i * 3;
        return '<rect x="' + x + '" y="' + (top + 6) + '" width="18" height="' + (bot - top - 12) + '" rx="5" fill="' + c + '" stroke="' + LINE + '" stroke-width="3"/>' +
          '<circle cx="' + (x + 9) + '" cy="' + (top + 14) + '" r="2.5" fill="#fff"/><circle cx="' + (x + 9) + '" cy="' + (bot - 14) + '" r="2.5" fill="#fff"/>';
      }).join('') +
      '<path d="M150 210 L214 150 M176 222 L230 170" stroke="#B26A3C" stroke-width="6" stroke-linecap="round"/><circle cx="214" cy="150" r="10" fill="#FF5FA2" stroke="' + LINE + '" stroke-width="3"/><circle cx="230" cy="170" r="10" fill="#FF5FA2" stroke="' + LINE + '" stroke-width="3"/>')
  };

  /* ---------- generated illustrations ---------- */

  function colorArt(a) {
    const metal = a.color === 'gold' || a.color === 'silver';
    const base = metal ? (a.color === 'gold' ? '#F5B800' : '#B8C2CC') : a.color;
    const fill = metal ? 'url(#metal-' + a.color + ')' : base;
    const light = a.color === '#FFFFFF';
    // Soft paint blob: bumpy circle smoothed with Catmull-Rom curves
    const pts = [];
    const N = 30;
    for (let i = 0; i < N; i++) {
      const t = (Math.PI * 2 * i) / N;
      const r = 82 + 9 * Math.sin(5 * t) + 5 * Math.sin(9 * t + 0.5);
      pts.push([120 + r * Math.cos(t), 114 + r * 0.9 * Math.sin(t)]);
    }
    let d = 'M' + r1(pts[0][0]) + ' ' + r1(pts[0][1]);
    for (let i = 0; i < N; i++) {
      const p0 = pts[(i - 1 + N) % N], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[(i + 2) % N];
      d += ' C' + r1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + r1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        r1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + r1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + r1(p2[0]) + ' ' + r1(p2[1]);
    }
    const defs = metal
      ? '<defs><linearGradient id="metal-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3A6"/><stop offset=".45" stop-color="#F5B800"/><stop offset=".7" stop-color="#FFE27A"/><stop offset="1" stop-color="#C98F00"/></linearGradient>' +
        '<linearGradient id="metal-silver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#AEB8C2"/><stop offset=".7" stop-color="#E9EEF2"/><stop offset="1" stop-color="#7D8A96"/></linearGradient></defs>'
      : '';
    const stroke = light ? '#C9C3DA' : shade(base, -0.18);
    return svg(defs +
      '<path d="' + d + ' Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<circle cx="34" cy="200" r="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/><circle cx="208" cy="40" r="9" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/><circle cx="214" cy="196" r="7" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>' +
      '<ellipse cx="88" cy="74" rx="26" ry="12" fill="#fff" opacity="' + (light ? 0 : 0.35) + '" transform="rotate(-25 88 74)"/>', 'color-splash') +
      '<span class="color-obj">' + U.emojiImg(a.obj) + '</span>';
  }

  function shapeArt(a) {
    const c = a.color || '#4F8CFF';
    const dk = shade(c, -0.2);
    const lt = shade(c, 0.16);
    const st = ' stroke="' + dk + '" stroke-width="6" stroke-linejoin="round"';
    let body = '';
    let fy = 118;
    switch (a.shape) {
      case 'circle': body = '<circle cx="120" cy="114" r="84" fill="' + c + '"' + st + '/>'; break;
      case 'square': body = '<rect x="40" y="34" width="160" height="160" rx="14" fill="' + c + '"' + st + '/>'; break;
      case 'triangle': body = '<polygon points="120,26 212,194 28,194" fill="' + c + '"' + st + '/>'; fy = 142; break;
      case 'rectangle': body = '<rect x="14" y="62" width="212" height="112" rx="14" fill="' + c + '"' + st + '/>'; break;
      case 'oval': body = '<ellipse cx="120" cy="116" rx="104" ry="70" fill="' + c + '"' + st + '/>'; break;
      case 'star': body = '<polygon points="' + starPts(120, 122, 104, 44) + '" fill="' + c + '"' + st + '/>'; fy = 124; break;
      case 'heart': body = '<path d="M120 206 C40 150 14 104 34 66 C54 28 104 34 120 70 C136 34 186 28 206 66 C226 104 200 150 120 206 Z" fill="' + c + '"' + st + '/>'; fy = 108; break;
      case 'diamond': body = '<polygon points="120,14 206,116 120,218 34,116" fill="' + c + '"' + st + '/>'; break;
      case 'pentagon': body = '<polygon points="' + polygon(5, 120, 122, 100) + '" fill="' + c + '"' + st + '/>'; fy = 126; break;
      case 'hexagon': body = '<polygon points="' + polygon(6, 120, 116, 100, Math.PI / 6) + '" fill="' + c + '"' + st + '/>'; break;
      case 'cube':
        body = '<polygon points="120,22 206,66 120,110 34,66" fill="' + lt + '"' + st + '/>' +
          '<polygon points="34,66 120,110 120,214 34,170" fill="' + c + '"' + st + '/>' +
          '<polygon points="206,66 120,110 120,214 206,170" fill="' + dk + '"' + st + '/>';
        return svg(body + cuteFace(78, 140, 0.7), 'shape-svg');
      case 'sphere':
        body = '<defs><radialGradient id="sph-' + c.slice(1) + '" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="' + lt + '"/><stop offset="1" stop-color="' + dk + '"/></radialGradient></defs>' +
          '<ellipse cx="120" cy="214" rx="70" ry="10" fill="#3B2A6B" opacity=".15"/><circle cx="120" cy="112" r="90" fill="url(#sph-' + c.slice(1) + ')"/>';
        break;
      case 'cylinder':
        body = '<path d="M44 52 V180 A76 26 0 0 0 196 180 V52" fill="' + c + '"' + st + '/>' +
          '<ellipse cx="120" cy="52" rx="76" ry="26" fill="' + lt + '"' + st + '/>' +
          '<path d="M60 70 V178" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>';
        fy = 128;
        break;
    }
    return svg(body + cuteFace(120, fy), 'shape-svg');
  }

  function numberArt(a, card) {
    const n = a.num;
    if (n === 0) {
      return '<div class="count-zero">' + U.emojiImg('🍽️', 'zero-plate') + '<span class="zero-tag">0</span></div>';
    }
    if (n <= 20) {
      let cells = '';
      for (let i = 0; i < n; i++) cells += '<span class="count-item" style="--i:' + i + '">' + U.emojiImg(a.e || '⭐') + '</span>';
      const cls = n <= 2 ? 'few xl' : n === 3 ? 'few' : n <= 5 ? 'few five' : n <= 10 ? 'ten' : 'many';
      return '<div class="count-grid ' + cls + '">' + cells + '</div>';
    }
    let bars = '';
    const colors = ['#FF5FA2', '#FFB000', '#3DBE6B', '#4FB3FF', '#7C5CFF', '#FF8A3D', '#22C1C3', '#E53935', '#8E24AA', '#43A047'];
    for (let b = 0; b < n / 10; b++) {
      let cubes = '';
      for (let i = 0; i < 10; i++) cubes += '<i></i>';
      bars += '<span class="ten-bar" style="--c:' + colors[b % colors.length] + ';--i:' + b + '">' + cubes + '<b>10</b></span>';
    }
    return '<div class="tens">' + bars + '</div>';
  }

  function letterArt(a) {
    const L = a.letter;
    const i = L.charCodeAt(0) - 65;
    const colors = ['#FF5FA2', '#4FB3FF', '#FFB000', '#3DBE6B', '#7C5CFF', '#FF8A3D', '#22C1C3'];
    const c1 = colors[i % colors.length];
    const c2 = colors[(i + 3) % colors.length];
    const pic = a.e && a.e.indexOf('svg:') === 0 ? CUSTOM[a.e.slice(4)]() : U.emojiImg(a.e);
    return '<div class="letter-art">' +
      '<div class="blocks"><span class="block big" style="--c:' + c1 + '">' + L + '</span><span class="block small" style="--c:' + c2 + '">' + L.toLowerCase() + '</span></div>' +
      '<div class="letter-pic">' + pic + '</div></div>';
  }

  function drinkArt(a) {
    const c = a.drink;
    const dk = shade(c, -0.15);
    return svg(
      '<path d="M150 20 L132 96" stroke="#FF5FA2" stroke-width="10" stroke-linecap="round"/><path d="M150 20 L132 96" stroke="#fff" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>' +
      '<defs><clipPath id="glass-clip"><path d="M62 60 H178 L164 212 Q162 222 152 222 H88 Q78 222 76 212 Z"/></clipPath></defs>' +
      '<g clip-path="url(#glass-clip)"><path class="liquid" d="M40 98 Q80 86 120 98 T200 98 V240 H40 Z" fill="' + c + '"/>' +
      '<path d="M40 98 Q80 86 120 98 T200 98" stroke="' + dk + '" stroke-width="4" fill="none"/>' +
      '<rect x="92" y="120" width="26" height="26" rx="6" fill="#fff" opacity=".55" transform="rotate(14 105 133)"/><rect x="126" y="140" width="24" height="24" rx="6" fill="#fff" opacity=".55" transform="rotate(-10 138 152)"/>' +
      '<circle class="bubble-up" cx="104" cy="190" r="4" fill="#fff" opacity=".7"/><circle class="bubble-up b2" cx="140" cy="196" r="3" fill="#fff" opacity=".7"/></g>' +
      '<path d="M62 60 H178 L164 212 Q162 222 152 222 H88 Q78 222 76 212 Z" fill="#fff" fill-opacity=".18" stroke="' + LINE + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M78 76 L88 196" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>', 'drink-svg') +
      (a.fruit ? '<span class="drink-fruit">' + U.emojiImg(a.fruit) + '</span>' : '');
  }

  function groupArt(a) {
    return '<div class="group-art">' + a.group.map((e, i) => '<span class="group-item" style="--i:' + i + '">' + U.emojiImg(e) + '</span>').join('') + '</div>';
  }

  /* ---------- weather / mood effects ---------- */

  function fxLayer(fx) {
    const many = (n, fn) => { let s = ''; for (let i = 0; i < n; i++) s += fn(i); return s; };
    const pos = (i, k) => ((i * k) % 97) + 1.5;
    const front = (inner) => '<div class="fx fx-front fx-' + fx + '" aria-hidden="true">' + inner + '</div>';
    const back = (inner) => '<div class="fx fx-back fx-' + fx + '" aria-hidden="true">' + inner + '</div>';
    const rain = (n) => many(n, (i) => '<i class="drop" style="left:' + pos(i, 37) + '%;animation-delay:-' + ((i * 0.13) % 1).toFixed(2) + 's;animation-duration:' + (0.7 + (i % 4) * 0.12).toFixed(2) + 's"></i>');
    switch (fx) {
      case 'rays': return back('<div class="rays"></div>');
      case 'rain': return front(rain(26));
      case 'storm': return front(rain(30) + '<div class="flash"></div>');
      case 'snow': return front(many(22, (i) => '<i class="flake" style="left:' + pos(i, 41) + '%;font-size:' + (14 + (i % 4) * 6) + 'px;animation-delay:-' + ((i * 0.37) % 4).toFixed(2) + 's;animation-duration:' + (3 + (i % 3)).toFixed(1) + 's">❄</i>'));
      case 'wind': return front(many(5, (i) => '<i class="gust" style="top:' + (18 + i * 15) + '%;animation-delay:-' + (i * 0.35).toFixed(2) + 's"></i>') +
        many(4, (i) => '<span class="leaf" style="top:' + (20 + i * 18) + '%;animation-delay:-' + (i * 0.6).toFixed(2) + 's">' + U.emojiImg(i % 2 ? '🍃' : '🍂') + '</span>'));
      case 'thunder': return front('<div class="flash"></div><b class="boom">BOOM!</b>');
      case 'flash': return front('<div class="flash"></div>');
      case 'fog': return front(many(4, (i) => '<i class="fogband" style="top:' + (14 + i * 20) + '%;animation-delay:-' + (i * 2) + 's"></i>'));
      case 'heat': return back(many(5, (i) => '<i class="heatwave" style="left:' + (14 + i * 17) + '%;animation-delay:-' + (i * 0.4).toFixed(2) + 's"></i>'));
      case 'sparkle': return front(many(10, (i) => '<i class="spk" style="left:' + pos(i, 29) + '%;top:' + pos(i, 53) + '%;animation-delay:-' + ((i * 0.27) % 1.6).toFixed(2) + 's">✦</i>'));
      case 'tears': return front('<i class="tear-drop" style="left:36%"></i><i class="tear-drop" style="left:60%;animation-delay:-.6s"></i>');
      case 'zzz': return front('<b class="zz" style="--i:0">Z</b><b class="zz" style="--i:1">Z</b><b class="zz" style="--i:2">Z</b>');
      default: return '';
    }
  }

  const MOTION_FX = { drift: 'drift', shake: 'shake', shiver: 'shiver', flash: 'pulse' };

  let uid = 0;
  /** Give SVG ids (gradients, clip paths) unique names so several cards can be on screen. */
  function uniq(html) {
    if (html.indexOf('id="') < 0) return html;
    const n = ++uid;
    return html.replace(/id="([\w-]+)"/g, 'id="$1-' + n + '"').replace(/url\(#([\w-]+)\)/g, 'url(#$1-' + n + ')');
  }

  /** Main renderer. Returns HTML for the picture area. */
  function render(card) {
    const a = card.art || {};
    const cat = RB.vocab.get(card.cat);
    let type = 'emoji';
    let inner;
    if (a.img && U.safeImage(a.img)) { type = 'photo'; inner = '<img class="art-photo" src="' + a.img + '" alt="" draggable="false">'; }
    else if (a.pose) { type = 'pose'; inner = RB.poses.render(a.pose); }
    else if (a.body) { type = 'body'; inner = RB.poses.body(a.body); }
    else if (a.svg && CUSTOM[a.svg]) { type = 'custom'; inner = CUSTOM[a.svg](); }
    else if (a.shape) { type = 'shape'; inner = shapeArt(a); }
    else if (a.color) { type = 'color'; inner = colorArt(a); }
    else if (a.num != null) { type = 'number'; inner = numberArt(a, card); }
    else if (a.letter) { type = 'letter'; inner = letterArt(a); }
    else if (a.drink) { type = 'drink'; inner = drinkArt(a); }
    else if (a.group) { type = 'group'; inner = groupArt(a); }
    else if (a.flag && RB.artWorld) { type = 'flag'; inner = RB.artWorld.flag(a); }
    else if (a.continent && RB.artWorld) { type = 'continent'; inner = RB.artWorld.continent(a); }
    else if (a.country && RB.artWorld) { type = 'country'; inner = RB.artWorld.country(a); }
    else { inner = U.emojiImg(a.e || '⭐', 'art-emo'); }

    const motion = card.fx || MOTION_FX[a.fx] || (cat && cat.motion) || 'none';
    const fx = a.fx ? fxLayer(a.fx) : '';
    const fxBack = fx.indexOf('fx-back') > -1 ? fx : '';
    const fxFront = fxBack ? '' : fx;
    const badge = a.badge ? '<span class="art-badge">' + U.emojiImg(a.badge) + '</span>' : '';
    return '<div class="art art-' + type + ' motion-' + motion + '">' + fxBack +
      '<div class="art-main">' + uniq(inner) + '</div>' + badge + fxFront + '</div>';
  }

  /** Small thumbnail version (for pickers and lists). */
  function thumb(card) {
    const a = card.art || {};
    if (a.img && U.safeImage(a.img)) return '<img class="thumb-img" src="' + a.img + '" alt="">';
    if (a.e && a.e.indexOf('svg:') !== 0 && !a.pose && !a.body && !a.letter && a.num == null) return U.emojiImg(a.e, 'thumb-emo');
    return '<span class="thumb-art">' + render(card) + '</span>';
  }

  RB.art = { render, thumb, custom: CUSTOM };
})(window.RB);
