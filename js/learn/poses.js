/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * Cartoon kid illustrations for Action Words and Body Parts.
 * One reusable SVG character; arms and legs are placed with simple 2-joint IK
 * (give a hand/foot target, the elbow/knee is worked out). Actions with two
 * frames alternate like a flip-book, so the child really claps, jumps, waves…
 */
(function (RB) {
  'use strict';

  const U = RB.util;
  const KID = { skin: '#FFD3B0', skinD: '#F0B48E', hair: '#6B3E26', shirt: '#4FB3FF', shirtD: '#2E8FE0', shorts: '#7C5CFF', shoe: '#FF6B57' };
  const FRIEND = { skin: '#E9B48A', skinD: '#C98E62', hair: '#2E1F1A', shirt: '#FF7AB6', shirtD: '#E0559A', shorts: '#3DBE6B', shoe: '#FFB000' };
  const LINE = '#3B2A6B';
  const SH = { l: [102, 104], r: [138, 104] };
  const HIP = { l: [111, 152], r: [129, 152] };
  const UA = 30, FA = 27, TH = 33, SN = 32;
  const DEF = { l: [92, 156, -1], r: [148, 156, 1], lf: [110, 217, -1], rf: [130, 217, 1] };

  const r1 = (n) => Math.round(n * 10) / 10;
  const pt = (p) => r1(p[0]) + ' ' + r1(p[1]);

  /** 2-bone IK: from joint S toward target T. Returns elbow/knee E and end H. */
  function ik(S, T, L1, L2, bend) {
    const dx = T[0] - S[0];
    const dy = T[1] - S[1];
    let d = Math.hypot(dx, dy);
    d = Math.min(Math.max(d, Math.abs(L1 - L2) + 0.5), L1 + L2 - 0.2);
    const a = Math.atan2(dx, dy);
    const c = (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d);
    const al = Math.acos(Math.max(-1, Math.min(1, c)));
    const t1 = a + (bend || 1) * al;
    const E = [S[0] + L1 * Math.sin(t1), S[1] + L1 * Math.cos(t1)];
    const t2 = Math.atan2(T[0] - E[0], T[1] - E[1]);
    const H = [E[0] + L2 * Math.sin(t2), E[1] + L2 * Math.cos(t2)];
    return { E, H, t2 };
  }

  /* ---------- body parts ---------- */

  function limb(S, E, H, upper, lower, w) {
    return '<path d="M' + pt(S) + ' L' + pt(E) + ' L' + pt(H) + '" stroke="' + LINE + '" stroke-width="' + (w + 5) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<line x1="' + r1(S[0]) + '" y1="' + r1(S[1]) + '" x2="' + r1(E[0]) + '" y2="' + r1(E[1]) + '" stroke="' + upper + '" stroke-width="' + w + '" stroke-linecap="round"/>' +
      '<line x1="' + r1(E[0]) + '" y1="' + r1(E[1]) + '" x2="' + r1(H[0]) + '" y2="' + r1(H[1]) + '" stroke="' + lower + '" stroke-width="' + (w - 1) + '" stroke-linecap="round"/>';
  }

  function face(kind, c) {
    const eyes = '<ellipse cx="109" cy="60" rx="3.8" ry="4.8" fill="' + LINE + '"/><ellipse cx="131" cy="60" rx="3.8" ry="4.8" fill="' + LINE + '"/>' +
      '<circle cx="110.3" cy="58.3" r="1.4" fill="#fff"/><circle cx="132.3" cy="58.3" r="1.4" fill="#fff"/>';
    const happyEyes = '<path d="M103.5 62 Q109 54.5 114.5 62 M125.5 62 Q131 54.5 136.5 62" stroke="' + LINE + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
    const closed = '<path d="M103.5 60 Q109 65 114.5 60 M125.5 60 Q131 65 136.5 60" stroke="' + LINE + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    const sadEyes = '<path d="M103.5 63 Q109 58 114.5 63 M125.5 63 Q131 58 136.5 63" stroke="' + LINE + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M102 51 L113 54 M138 51 L127 54" stroke="' + LINE + '" stroke-width="2.6" stroke-linecap="round"/>';
    const cheeks = '<circle cx="100" cy="70" r="5.5" fill="#FF8FA3" opacity=".55"/><circle cx="140" cy="70" r="5.5" fill="#FF8FA3" opacity=".55"/>';
    const nose = '<ellipse cx="120" cy="67" rx="3.2" ry="2.6" fill="' + c.skinD + '"/>';
    const smile = '<path d="M111 72 Q120 81 129 72" stroke="' + LINE + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    const bigMouth = '<path d="M108.5 70.5 Q120 89 131.5 70.5 Z" fill="#E8505B" stroke="' + LINE + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M113 79 Q120 75 127 79 Q120 85 113 79Z" fill="#FF9AA8"/>';
    const openMouth = '<ellipse cx="120" cy="76" rx="6" ry="7" fill="#8E2B3B" stroke="' + LINE + '" stroke-width="2.4"/>';
    const grin = '<path d="M108 70 Q120 87 132 70 Z" fill="#fff" stroke="' + LINE + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M110 74.5 L130 74.5 M115 71 L115 78 M120 71 L120 79.5 M125 71 L125 78" stroke="#C9C9D6" stroke-width="1.2"/>';
    const frown = '<path d="M112 78 Q120 71 128 78" stroke="' + LINE + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    const small = '<ellipse cx="120" cy="76" rx="3.2" ry="3.6" fill="#8E2B3B"/>';
    switch (kind) {
      case 'big': return eyes + cheeks + nose + bigMouth;
      case 'laugh': return happyEyes + cheeks + nose + bigMouth;
      case 'open': return eyes + cheeks + nose + openMouth;
      case 'sleep': return closed + cheeks + nose + small;
      case 'cry': return sadEyes + nose + frown;
      case 'grin': return eyes + cheeks + nose + grin;
      default: return eyes + cheeks + nose + smile;
    }
  }

  function head(f, c) {
    const back = f.back;
    let s = '<rect x="113" y="80" width="14" height="16" rx="5" fill="' + c.skin + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<circle cx="89" cy="61" r="7.5" fill="' + c.skin + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<circle cx="151" cy="61" r="7.5" fill="' + c.skin + '" stroke="' + LINE + '" stroke-width="2.5"/>';
    if (back) {
      s += '<circle cx="120" cy="58" r="30" fill="' + c.hair + '" stroke="' + LINE + '" stroke-width="3"/>' +
        '<path d="M104 40 Q120 30 136 40" stroke="#ffffff" stroke-opacity=".25" stroke-width="4" fill="none" stroke-linecap="round"/>';
    } else {
      s += '<circle cx="120" cy="58" r="30" fill="' + c.skin + '" stroke="' + LINE + '" stroke-width="3"/>' +
        '<path d="M90 57 C89 35 104 27 120 27 C137 27 151 35 150 57 C146 46 139 42 130 44 C124 36 110 37 106 46 C99 45 93 50 90 57 Z" fill="' + c.hair + '" stroke="' + LINE + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        face(f.face, c);
    }
    if (f.hat === 'chef') {
      s += '<path d="M98 34 C88 14 104 2 114 10 C118 0 132 2 134 12 C148 6 156 24 142 34 Z" fill="#fff" stroke="' + LINE + '" stroke-width="2.6"/>' +
        '<rect x="98" y="30" width="44" height="10" rx="3" fill="#fff" stroke="' + LINE + '" stroke-width="2.6"/>';
    }
    return s;
  }

  function torso(f, c) {
    if (f.back) {
      return '<rect x="98" y="90" width="44" height="58" rx="18" fill="' + c.shirt + '" stroke="' + LINE + '" stroke-width="3"/>' +
        '<path d="M120 96 L120 142" stroke="' + c.shirtD + '" stroke-width="2" opacity=".5"/>';
    }
    return '<rect x="98" y="90" width="44" height="58" rx="18" fill="' + c.shirt + '" stroke="' + LINE + '" stroke-width="3"/>' +
      '<path d="M111 92 Q120 101 129 92" stroke="' + c.shirtD + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M120 110 l3.2 6.6 7.2 1 -5.2 5 1.3 7.2 -6.5 -3.4 -6.5 3.4 1.3 -7.2 -5.2 -5 7.2 -1z" fill="#FFD23F" stroke="' + c.shirtD + '" stroke-width="1.2"/>';
  }

  /** One kid figure. Returns { svg, j } where j holds joint positions (local coords). */
  function figure(f) {
    const c = f.colors || KID;
    const tgt = (k) => f[k] || DEF[k];
    const arm = (side) => {
      const t = tgt(side);
      const r = ik(SH[side], t, UA, FA, t[2]);
      return { S: SH[side], E: r.E, H: r.H, t2: r.t2 };
    };
    const leg = (side) => {
      const t = tgt(side + 'f');
      const r = ik(HIP[side], t, TH, SN, t[2]);
      return { S: HIP[side], E: r.E, H: r.H, t2: r.t2 };
    };
    const A = { l: arm('l'), r: arm('r') };
    const L = { l: leg('l'), r: leg('r') };

    let legs = '';
    ['l', 'r'].forEach((s) => {
      const g = L[s];
      legs += limb(g.S, g.E, g.H, c.skin, c.skin, 13);
      const mid = [g.S[0] + (g.E[0] - g.S[0]) * 0.42, g.S[1] + (g.E[1] - g.S[1]) * 0.42];
      legs += '<line x1="' + r1(g.S[0]) + '" y1="' + r1(g.S[1] - 4) + '" x2="' + r1(mid[0]) + '" y2="' + r1(mid[1]) + '" stroke="' + c.shorts + '" stroke-width="17" stroke-linecap="round"/>';
      const dir = f.sideFeet ? 1 : (s === 'l' ? -1 : 1);
      const fx = g.H[0] + dir * 5;
      const fy = g.H[1] + 3;
      if (f.barefoot) {
        legs += '<ellipse cx="' + r1(fx) + '" cy="' + r1(fy) + '" rx="11" ry="6.5" fill="' + c.skin + '" stroke="' + LINE + '" stroke-width="2.4"/>';
        for (let i = 0; i < 3; i++) legs += '<circle cx="' + r1(fx + dir * (3 + i * 3.4)) + '" cy="' + r1(fy + 4.5) + '" r="1.7" fill="' + c.skinD + '"/>';
      } else {
        legs += '<ellipse cx="' + r1(fx) + '" cy="' + r1(fy) + '" rx="12" ry="7" fill="' + c.shoe + '" stroke="' + LINE + '" stroke-width="2.6"/>';
      }
    });

    let arms = '';
    ['l', 'r'].forEach((s) => {
      const g = A[s];
      arms += limb(g.S, g.E, g.H, c.shirt, c.skin, 12);
      if (f.finger === s) {
        const tip = [g.H[0] + 13 * Math.sin(g.t2), g.H[1] + 13 * Math.cos(g.t2)];
        arms += '<line x1="' + r1(g.H[0]) + '" y1="' + r1(g.H[1]) + '" x2="' + r1(tip[0]) + '" y2="' + r1(tip[1]) + '" stroke="' + LINE + '" stroke-width="7" stroke-linecap="round"/>' +
          '<line x1="' + r1(g.H[0]) + '" y1="' + r1(g.H[1]) + '" x2="' + r1(tip[0]) + '" y2="' + r1(tip[1]) + '" stroke="' + c.skin + '" stroke-width="3.6" stroke-linecap="round"/>';
      }
      arms += '<circle cx="' + r1(g.H[0]) + '" cy="' + r1(g.H[1]) + '" r="8" fill="' + c.skin + '" stroke="' + LINE + '" stroke-width="2.5"/>';
    });

    const shorts = '<rect x="100" y="134" width="40" height="26" rx="9" fill="' + c.shorts + '" stroke="' + LINE + '" stroke-width="3"/>';
    const body = legs + shorts + (f.armsBack ? arms + torso(f, c) : torso(f, c) + arms) + head(f, c);

    const dx = f.dx || 0;
    const dy = f.dy || 0;
    const sc = f.scale || 1;
    let tf = 'translate(' + dx + ' ' + dy + ')';
    if (sc !== 1) tf += ' translate(120 220) scale(' + sc + ') translate(-120 -220)';
    if (f.rot) tf += ' rotate(' + f.rot + ' 120 150)';
    const j = { la: A.l, ra: A.r, ll: L.l, rl: L.r, dx, dy, sc };
    return { svg: '<g transform="' + tf + '">' + body + '</g>', j };
  }

  /** Map a local joint position into world coords for a figure. */
  function world(j, p) {
    const sc = j.sc || 1;
    return [120 + (p[0] - 120) * sc + j.dx, 220 + (p[1] - 220) * sc + j.dy];
  }

  /* ---------- props & scenery ---------- */

  const SCENE = {
    chair: '<g stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"><rect x="86" y="118" width="14" height="104" rx="5" fill="#C97B4A"/><rect x="92" y="184" width="78" height="12" rx="5" fill="#E0965F"/><rect x="158" y="194" width="10" height="28" rx="3" fill="#C97B4A"/><rect x="98" y="194" width="10" height="28" rx="3" fill="#C97B4A"/></g>',
    chairSide: '<g stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round" opacity=".9"><rect x="168" y="150" width="12" height="72" rx="5" fill="#C97B4A"/><rect x="168" y="184" width="54" height="11" rx="5" fill="#E0965F"/><rect x="210" y="194" width="9" height="28" rx="3" fill="#C97B4A"/></g>',
    desk: '<g stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"><rect x="34" y="160" width="172" height="16" rx="6" fill="#E0965F"/><rect x="44" y="174" width="152" height="48" rx="4" fill="#C97B4A"/><rect x="56" y="184" width="128" height="10" rx="3" fill="#B26A3C" stroke-width="2"/></g>',
    paper: '<g stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"><path d="M188 96 L172 222 M202 96 L218 222" stroke="#B26A3C" stroke-width="6" stroke-linecap="round"/><rect x="150" y="62" width="82" height="100" rx="6" fill="#fff"/></g>' +
      '<circle cx="176" cy="92" r="12" fill="none" stroke="#FFB000" stroke-width="4"/><path d="M176 72 V76 M176 108 V112 M156 92 H160 M192 92 H196" stroke="#FFB000" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M196 150 L196 126 L212 112 L228 126 L228 150 Z" fill="none" stroke="#FF5FA2" stroke-width="4" stroke-linejoin="round"/>',
    canvas: '<g stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"><path d="M188 96 L172 222 M202 96 L218 222" stroke="#B26A3C" stroke-width="6" stroke-linecap="round"/><rect x="150" y="62" width="82" height="100" rx="6" fill="#fff"/></g>' +
      '<circle cx="174" cy="96" r="13" fill="#FF5FA2"/><circle cx="198" cy="84" r="13" fill="#FFD23F"/><circle cx="210" cy="110" r="13" fill="#4FB3FF"/><circle cx="186" cy="118" r="13" fill="#3DBE6B"/><circle cx="192" cy="100" r="7" fill="#FF8A3D"/><path d="M192 120 L192 152" stroke="#3DBE6B" stroke-width="5" stroke-linecap="round"/>',
    bed: '<g stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"><rect x="18" y="112" width="16" height="110" rx="6" fill="#A66BFF"/><rect x="206" y="150" width="16" height="72" rx="6" fill="#A66BFF"/><rect x="26" y="176" width="190" height="30" rx="8" fill="#C9A7FF"/><rect x="38" y="128" width="62" height="34" rx="16" fill="#fff"/></g>',
    blanket: '<path d="M88 150 C 120 132 190 136 214 152 L216 198 L84 198 Z" fill="#FF8FB8" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="170" r="5" fill="#fff" opacity=".7"/><circle cx="150" cy="182" r="5" fill="#fff" opacity=".7"/><circle cx="180" cy="166" r="5" fill="#fff" opacity=".7"/><circle cx="196" cy="186" r="5" fill="#fff" opacity=".7"/>',
    blanketUp: '<path d="M22 176 C 70 160 170 160 218 176 L218 214 L22 214 Z" fill="#FF8FB8" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="192" r="5" fill="#fff" opacity=".7"/><circle cx="110" cy="198" r="5" fill="#fff" opacity=".7"/><circle cx="160" cy="190" r="5" fill="#fff" opacity=".7"/><circle cx="196" cy="200" r="5" fill="#fff" opacity=".7"/>',
    doorOpen: '<rect x="150" y="56" width="70" height="166" rx="4" fill="#FFF3B0" stroke="' + LINE + '" stroke-width="3"/><path d="M162 70 L192 98 M170 120 L205 120 M162 170 L192 142" stroke="#FFD23F" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M150 56 L120 70 L120 214 L150 222 Z" fill="#C97B4A" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"/><circle cx="128" cy="142" r="4" fill="#FFD23F" stroke="' + LINE + '" stroke-width="2"/>',
    doorClosed: '<rect x="150" y="56" width="70" height="166" rx="4" fill="#C97B4A" stroke="' + LINE + '" stroke-width="3"/><rect x="160" y="70" width="50" height="60" rx="4" fill="none" stroke="#9C5A30" stroke-width="3"/><rect x="160" y="142" width="50" height="66" rx="4" fill="none" stroke="#9C5A30" stroke-width="3"/><circle cx="162" cy="140" r="4.5" fill="#FFD23F" stroke="' + LINE + '" stroke-width="2"/>' +
      '<path d="M228 70 Q240 140 228 210" stroke="' + LINE + '" stroke-width="3" fill="none" stroke-dasharray="6 6" stroke-linecap="round"/>',
    water: '<path d="M0 158 Q20 148 40 158 T80 158 T120 158 T160 158 T200 158 T240 158 V240 H0 Z" fill="#4FB3FF" opacity=".88"/><path d="M0 172 Q20 162 40 172 T80 172 T120 172 T160 172 T200 172 T240 172" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>',
    speed: '<path d="M18 120 H58 M8 140 H50 M22 160 H60" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>',
    steam: '<path class="steam" d="M182 92 q-8 -10 0 -20 q8 -10 0 -20 M196 96 q-8 -10 0 -20 q8 -10 0 -20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>',
    arrowsSpin: ''
  };

  function bubble(text, x, y, w) {
    const ww = w || 70;
    return '<g class="bubble-pop"><rect x="' + x + '" y="' + y + '" width="' + ww + '" height="34" rx="14" fill="#fff" stroke="' + LINE + '" stroke-width="3"/>' +
      '<path d="M' + (x + 16) + ' ' + (y + 33) + ' l-6 12 l16 -12" fill="#fff" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="' + (x + 10) + '" y="' + (y + 28) + '" width="18" height="6" fill="#fff"/>' +
      '<text x="' + (x + ww / 2) + '" y="' + (y + 23) + '" text-anchor="middle" font-size="17" font-weight="700" fill="' + LINE + '" font-family="Fredoka, sans-serif">' + U.escapeHtml(text) + '</text></g>';
  }

  /** Emoji prop. p: { e, x, y, s, at:'lh'|'rh', dx, dy, rot, cls } */
  function prop(p, j) {
    let x = p.x;
    let y = p.y;
    const s = p.s || 40;
    if (p.at && j) {
      const joint = p.at === 'lh' ? j.la.H : j.ra.H;
      const w = world(j, joint);
      x = w[0] - s / 2 + (p.dx || 0);
      y = w[1] - s / 2 + (p.dy || 0);
    }
    const img = '<g class="' + (p.cls || '') + '">' + U.emojiSvg(p.e, r1(x), r1(y), s) + '</g>';
    return p.rot ? '<g transform="rotate(' + p.rot + ' ' + r1(x + s / 2) + ' ' + r1(y + s / 2) + ')">' + img + '</g>' : img;
  }

  function shadow(f) {
    const air = Math.min(0, f.dy || 0);
    const k = Math.max(0.45, 1 + air / 70);
    return '<ellipse cx="' + (120 + (f.dx || 0)) + '" cy="224" rx="' + r1(46 * k * (f.scale || 1)) + '" ry="' + r1(7 * k) + '" fill="#3B2A6B" opacity=".15"/>';
  }

  /** Render one frame: { figs:[...]} or a single figure spec, plus frame props. */
  function frame(fr) {
    const figs = fr.figs || [fr];
    let back = '';
    let mid = '';
    let front = '';
    figs.forEach((f) => {
      if (!f.noShadow) back += shadow(f);
      const out = figure(f);
      mid += out.svg;
      (f.props || []).forEach((p) => { front += p.svg ? p.svg : prop(p, out.j); });
      (f.propsBack || []).forEach((p) => { back += p.svg ? p.svg : prop(p, out.j); });
    });
    return back + mid + front;
  }

  /* ---------- the actions ---------- */

  const P = {
    clap: { speed: 0.7, frames: [
      { face: 'big', l: [80, 92, 1], r: [160, 92, -1] },
      { face: 'big', l: [117, 104, -1], r: [123, 104, 1], props: [{ e: '✨', x: 100, y: 66, s: 40, cls: 'pop' }] }
    ] },
    stand: { cls: 'fig-rise', back: [{ svg: SCENE.chairSide }], front: [{ e: '⬆️', x: 20, y: 40, s: 44, cls: 'bob-y' }], frames: [{ face: 'big' }] },
    sit: { back: [{ svg: SCENE.chair }], frames: [{ face: 'smile', dy: 30, sideFeet: true, lf: [142, 186, 1], rf: [150, 186, 1], l: [134, 150, -1], r: [156, 150, 1] }] },
    jump: { speed: 0.9, frames: [
      { face: 'smile', dy: 12, l: [82, 140, -1], r: [158, 140, 1], lf: [100, 205, -1], rf: [140, 205, 1] },
      { face: 'big', dy: -38, l: [80, 50, 1], r: [160, 50, -1], lf: [104, 200, -1], rf: [136, 200, 1] }
    ] },
    run: { speed: 0.36, front: [{ svg: SCENE.speed }], frames: [
      { face: 'big', dy: -4, rot: -5, l: [116, 126, -1], r: [164, 140, 1], lf: [90, 208, -1], rf: [148, 194, 1] },
      { face: 'big', dy: -4, rot: -5, l: [76, 140, -1], r: [124, 126, 1], lf: [96, 194, -1], rf: [150, 208, 1] }
    ] },
    walk: { speed: 0.8, back: [{ e: '🏫', x: 172, y: 120, s: 60 }], frames: [
      { face: 'smile', l: [98, 154, -1], r: [152, 150, 1], lf: [104, 216, -1], rf: [136, 212, 1] },
      { face: 'smile', l: [88, 150, -1], r: [142, 154, 1], lf: [106, 212, -1], rf: [138, 216, 1] }
    ] },
    dance: { speed: 0.8, front: [{ e: '🎶', x: 176, y: 30, s: 46, cls: 'float-y' }, { e: '🎵', x: 14, y: 70, s: 36, cls: 'float-y' }], frames: [
      { face: 'big', rot: -8, l: [64, 62, 1], r: [150, 72, -1], lf: [104, 217, -1], rf: [148, 204, 1] },
      { face: 'big', rot: 8, l: [90, 72, 1], r: [176, 62, -1], lf: [92, 204, -1], rf: [136, 217, 1] }
    ] },
    sing: { speed: 0.9, front: [{ e: '🎵', x: 170, y: 22, s: 38, cls: 'float-y' }, { e: '🎶', x: 26, y: 30, s: 38, cls: 'float-y' }], frames: [
      { face: 'open', l: [66, 112, -1], r: [140, 90, -1], props: [{ e: '🎤', x: 120, y: 70, s: 34, rot: 10 }] },
      { face: 'big', l: [70, 104, -1], r: [140, 90, -1], props: [{ e: '🎤', x: 120, y: 70, s: 34, rot: 10 }] }
    ] },
    read: { cls: 'fig-bob', frames: [{ face: 'smile', l: [104, 126, -1], r: [136, 126, 1], props: [{ e: '📖', x: 90, y: 92, s: 60 }] }] },
    write: { speed: 0.7, back: [], front: [{ svg: SCENE.desk }, { e: '📝', x: 96, y: 112, s: 54 }], frames: [
      { face: 'smile', l: [96, 160, -1], r: [134, 140, 1], props: [{ e: '✏️', at: 'rh', s: 36, dx: 6, dy: -14 }] },
      { face: 'smile', l: [96, 160, -1], r: [144, 138, 1], props: [{ e: '✏️', at: 'rh', s: 36, dx: 6, dy: -14 }] }
    ] },
    draw: { speed: 0.8, back: [{ svg: SCENE.paper }], frames: [
      { face: 'smile', dx: -36, l: [96, 156, -1], r: [194, 112, 1], props: [{ e: '🖍️', at: 'rh', s: 34, dx: 4, dy: -12 }] },
      { face: 'smile', dx: -36, l: [96, 156, -1], r: [194, 126, 1], props: [{ e: '🖍️', at: 'rh', s: 34, dx: 4, dy: -12 }] }
    ] },
    paint: { speed: 0.8, back: [{ svg: SCENE.canvas }], frames: [
      { face: 'big', dx: -36, l: [84, 132, -1], r: [194, 106, 1], props: [{ e: '🎨', at: 'lh', s: 44, dx: -6 }, { e: '🖌️', at: 'rh', s: 34, dx: 4, dy: -12 }] },
      { face: 'big', dx: -36, l: [84, 132, -1], r: [194, 122, 1], props: [{ e: '🎨', at: 'lh', s: 44, dx: -6 }, { e: '🖌️', at: 'rh', s: 34, dx: 4, dy: -12 }] }
    ] },
    eat: { speed: 1, frames: [
      { face: 'open', r: [134, 84, -1], props: [{ e: '🥪', at: 'rh', s: 40, dx: -6, dy: -4 }] },
      { face: 'smile', r: [152, 120, 1], props: [{ e: '🥪', at: 'rh', s: 40, dx: 0, dy: -8 }] }
    ] },
    drink: { speed: 1.2, frames: [
      { face: 'smile', r: [134, 86, -1], props: [{ e: '🥛', at: 'rh', s: 40, dx: -4, dy: -10, rot: -35 }] },
      { face: 'big', r: [152, 122, 1], props: [{ e: '🥛', at: 'rh', s: 40, dy: -10 }] }
    ] },
    sleep: { custom: 'sleep' },
    wakeup: { speed: 1.1, back: [{ svg: SCENE.bed }, { e: '☀️', x: 6, y: 4, s: 54, cls: 'spin-slow' }], front: [{ svg: SCENE.blanketUp }, { e: '⏰', x: 182, y: 34, s: 46, cls: 'ring' }], frames: [
      { face: 'open', dy: 6, l: [78, 40, 1], r: [162, 40, -1] },
      { face: 'big', dy: 6, l: [86, 48, 1], r: [154, 48, -1] }
    ] },
    open: { back: [{ svg: SCENE.doorOpen }], front: [{ e: '✨', x: 186, y: 20, s: 40, cls: 'pop' }], frames: [{ face: 'big', dx: -34, r: [158, 142, 1] }] },
    close: { back: [{ svg: SCENE.doorClosed }], frames: [{ face: 'smile', dx: -34, l: [92, 150, -1], r: [186, 118, 1] }] },
    listen: { speed: 1.2, front: [{ e: '🔊', x: 186, y: 96, s: 44 }, { e: '🎵', x: 168, y: 46, s: 30, cls: 'float-in' }], frames: [
      { face: 'smile', r: [154, 66, -1] },
      { face: 'big', r: [154, 64, -1] }
    ] },
    speak: { speed: 0.6, front: [], frames: [
      { face: 'open', l: [70, 122, -1], props: [{ svg: bubble('Hello!', 148, 14, 82) }] },
      { face: 'smile', l: [74, 116, -1], props: [{ svg: bubble('Hello!', 148, 14, 82) }] }
    ] },
    talk: { speed: 1.4, frames: [
      { figs: [
        { face: 'open', dx: -52, scale: 0.8, r: [150, 128, 1], props: [{ svg: bubble('Hi!', 20, 30, 60) }] },
        { face: 'smile', dx: 56, scale: 0.8, colors: FRIEND }
      ] },
      { figs: [
        { face: 'smile', dx: -52, scale: 0.8 },
        { face: 'open', dx: 56, scale: 0.8, colors: FRIEND, l: [90, 128, -1], props: [{ svg: bubble('Hello!', 150, 30, 80) }] }
      ] }
    ] },
    look: { front: [{ e: '🌈', x: 168, y: 20, s: 66, cls: 'pop' }], frames: [{ face: 'big', r: [136, 46, -1] }] },
    point: { front: [{ e: '⭐', x: 196, y: 70, s: 40, cls: 'twinkle' }], frames: [{ face: 'big', r: [196, 102, 1], finger: 'r' }] },
    touch: { speed: 0.8, front: [{ e: '✨', x: 100, y: 0, s: 34, cls: 'pop' }], frames: [
      { face: 'big', l: [92, 42, 1], r: [148, 42, -1] },
      { face: 'big', l: [94, 46, 1], r: [146, 46, -1] }
    ] },
    smile: { speed: 1.4, front: [{ e: '✨', x: 160, y: 20, s: 36, cls: 'twinkle' }, { e: '✨', x: 44, y: 40, s: 28, cls: 'twinkle' }], frames: [{ face: 'smile' }, { face: 'big' }] },
    laugh: { speed: 0.4, front: [{ svg: '<text x="196" y="50" text-anchor="middle" font-size="26" font-weight="700" fill="#FF5FA2" font-family="Fredoka, sans-serif" class="pop">Ha ha!</text>' }], frames: [
      { face: 'laugh', l: [112, 130, -1], r: [128, 130, 1], dy: 0 },
      { face: 'laugh', l: [112, 130, -1], r: [128, 130, 1], dy: -3 }
    ] },
    cry: { speed: 0.9, front: [{ e: '💧', x: 90, y: 70, s: 20, cls: 'tear' }, { e: '💧', x: 132, y: 70, s: 20, cls: 'tear tear2' }], frames: [
      { face: 'cry', l: [104, 70, 1], r: [136, 70, -1] },
      { face: 'cry', l: [100, 74, 1], r: [140, 74, -1] }
    ] },
    wave: { speed: 0.6, front: [{ svg: bubble('Hi!', 168, 8, 58) }], frames: [
      { face: 'big', r: [176, 56, -1] },
      { face: 'big', r: [154, 46, -1] }
    ] },
    turn: { speed: 1.4, front: [{ e: '🔄', x: 180, y: 18, s: 48, cls: 'spin' }], frames: [{ face: 'big' }, { back: true }] },
    raise: { cls: 'fig-bob', front: [{ e: '❓', x: 166, y: 6, s: 36, cls: 'bob-y' }], frames: [{ face: 'big', r: [148, 30, -1] }] },
    pickup: { speed: 1.5, front: [{ e: '⬆️', x: 186, y: 60, s: 40, cls: 'bob-y' }], frames: [
      { face: 'smile', dy: 18, l: [106, 178, -1], r: [134, 178, 1], lf: [100, 199, -1], rf: [140, 199, 1], props: [{ e: '📦', x: 98, y: 178, s: 44 }] },
      { face: 'big', l: [106, 128, -1], r: [134, 128, 1], props: [{ e: '📦', x: 98, y: 104, s: 44 }] }
    ] },
    putdown: { speed: 1.5, front: [{ e: '⬇️', x: 186, y: 60, s: 40, cls: 'bob-y' }], frames: [
      { face: 'big', l: [106, 128, -1], r: [134, 128, 1], props: [{ e: '📦', x: 98, y: 104, s: 44 }] },
      { face: 'smile', dy: 18, l: [106, 178, -1], r: [134, 178, 1], lf: [100, 199, -1], rf: [140, 199, 1], props: [{ e: '📦', x: 98, y: 178, s: 44 }] }
    ] },
    throw: { speed: 1.1, frames: [
      { face: 'open', rot: -6, l: [86, 132, -1], r: [150, 50, -1], props: [{ e: '🏐', at: 'rh', s: 34, dy: -8 }] },
      { face: 'big', rot: 6, l: [80, 150, -1], r: [194, 92, 1], props: [{ e: '🏐', x: 196, y: 14, s: 34 }] }
    ] },
    catch: { speed: 1.1, frames: [
      { face: 'open', l: [138, 66, 1], r: [174, 76, -1], props: [{ e: '🏐', x: 196, y: 4, s: 34 }] },
      { face: 'big', l: [140, 70, 1], r: [172, 78, -1], props: [{ e: '🏐', x: 140, y: 54, s: 34 }] }
    ] },
    kick: { speed: 1, frames: [
      { face: 'smile', l: [76, 132, -1], r: [164, 136, 1], rf: [142, 208, 1], props: [{ e: '⚽', x: 146, y: 194, s: 30 }] },
      { face: 'big', l: [74, 126, -1], r: [166, 130, 1], rf: [174, 186, 1], props: [{ e: '⚽', x: 196, y: 120, s: 30 }] }
    ] },
    swim: { speed: 0.9, front: [{ svg: SCENE.water }, { e: '💦', x: 24, y: 112, s: 34, cls: 'pop' }], frames: [
      { face: 'big', dy: 44, l: [70, 66, 1], r: [168, 152, 1] },
      { face: 'big', dy: 44, l: [72, 152, -1], r: [170, 66, -1] }
    ] },
    fly: { speed: 1.2, cls: 'fig-float', back: [{ e: '☁️', x: 4, y: 150, s: 64, cls: 'drift' }, { e: '☁️', x: 172, y: 164, s: 52, cls: 'drift' }], front: [{ e: '🐦', x: 184, y: 26, s: 40, cls: 'float-y' }], frames: [
      { face: 'big', dy: -24, noShadow: true, l: [48, 98, -1], r: [192, 98, 1], lf: [114, 214, -1], rf: [126, 214, 1] },
      { face: 'big', dy: -24, noShadow: true, l: [50, 82, 1], r: [190, 82, -1], lf: [114, 214, -1], rf: [126, 214, 1] }
    ] },
    cook: { speed: 0.9, front: [{ svg: SCENE.steam }], frames: [
      { face: 'big', hat: 'chef', l: [84, 136, -1], r: [168, 132, 1], props: [{ e: '🍳', at: 'rh', s: 48, dx: 12, dy: -6 }, { e: '🥄', at: 'lh', s: 32, dy: -10 }] },
      { face: 'big', hat: 'chef', l: [84, 132, -1], r: [168, 124, 1], props: [{ e: '🍳', at: 'rh', s: 48, dx: 12, dy: -6 }, { e: '🥄', at: 'lh', s: 32, dy: -10 }] }
    ] },
    clean: { speed: 0.8, front: [{ e: '✨', x: 160, y: 190, s: 30, cls: 'twinkle' }, { e: '✨', x: 40, y: 196, s: 24, cls: 'twinkle' }], frames: [
      { face: 'smile', l: [116, 132, -1], r: [132, 152, 1], props: [{ e: '🧹', x: 92, y: 120, s: 100, rot: 18 }] },
      { face: 'smile', l: [122, 132, -1], r: [138, 152, 1], props: [{ e: '🧹', x: 100, y: 120, s: 100, rot: -12 }] }
    ] },
    wash: { speed: 0.5, front: [{ e: '🫧', x: 76, y: 104, s: 36, cls: 'float-y' }, { e: '🫧', x: 140, y: 96, s: 30, cls: 'float-y' }, { e: '🧼', x: 170, y: 168, s: 40 }], frames: [
      { face: 'big', l: [114, 140, -1], r: [126, 136, 1] },
      { face: 'big', l: [116, 136, -1], r: [128, 140, 1] }
    ] },
    brush: { speed: 0.4, front: [{ e: '🫧', x: 140, y: 52, s: 26, cls: 'float-y' }], frames: [
      { face: 'grin', r: [130, 84, -1], props: [{ e: '🪥', at: 'rh', s: 38, dx: -8, dy: -8, rot: -60 }] },
      { face: 'grin', r: [138, 84, -1], props: [{ e: '🪥', at: 'rh', s: 38, dx: -8, dy: -8, rot: -60 }] }
    ] },
    play: { speed: 0.9, front: [{ e: '🧸', x: 14, y: 174, s: 46 }, { e: '🪀', x: 190, y: 182, s: 36 }], frames: [
      { face: 'big', l: [84, 120, -1], r: [156, 120, 1], props: [{ e: '⚽', x: 162, y: 186, s: 32 }] },
      { face: 'big', dy: -16, l: [80, 60, 1], r: [160, 60, -1], props: [{ e: '⚽', x: 168, y: 128, s: 32 }] }
    ] }
  };

  function sleepScene() {
    const headOnly = '<g transform="translate(-48 84) rotate(-14 120 58)">' + head({ face: 'sleep' }, KID) + '</g>';
    return SCENE.bed + headOnly + '<g class="breathe">' + SCENE.blanket + '</g>' +
      prop({ e: '🌙', x: 176, y: 8, s: 48 }) +
      '<g class="zzz">' + '<text x="118" y="104" font-size="24" font-weight="700" fill="#7C5CFF" font-family="Fredoka, sans-serif">Z</text><text x="138" y="80" font-size="30" font-weight="700" fill="#7C5CFF" font-family="Fredoka, sans-serif">Z</text><text x="162" y="52" font-size="36" font-weight="700" fill="#7C5CFF" font-family="Fredoka, sans-serif">Z</text></g>';
  }

  function svgWrap(inner, cls) {
    return '<svg class="kid-svg ' + (cls || '') + '" viewBox="0 0 240 240" role="img" aria-hidden="true">' + inner + '</svg>';
  }

  /** Render an action pose by name. */
  function render(name) {
    const p = P[name];
    if (!p) return svgWrap(frame({ face: 'smile' }));
    if (p.custom === 'sleep') return svgWrap(sleepScene(), 'pose-sleep');
    const common = (list) => (list || []).map((x) => (x.svg ? x.svg : prop(x))).join('');
    let frames;
    if (p.frames.length > 1) {
      frames = '<g class="pf pf1">' + frame(p.frames[0]) + '</g><g class="pf pf2">' + frame(p.frames[1]) + '</g>';
    } else {
      frames = frame(p.frames[0]);
    }
    return '<svg class="kid-svg ' + (p.cls || '') + '" viewBox="0 0 240 240" role="img" aria-hidden="true" style="--spd:' + (p.speed || 1) + 's">' +
      common(p.back) + '<g class="fig">' + frames + '</g>' + common(p.front) + '</svg>';
  }

  /* ---------- Body parts: same kid with a glowing highlight ---------- */

  function body(part) {
    const f = { face: part === 'teeth' ? 'grin' : 'smile', l: [78, 150, -1], r: [162, 150, 1], lf: [104, 217, -1], rf: [136, 217, 1], barefoot: part === 'feet' || part === 'toes', back: part === 'back' };
    const out = figure(f);
    const j = out.j;
    const ring = (x, y, rx, ry) => '<ellipse class="hl" cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + rx + '" ry="' + (ry || rx) + '"/>';
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let hl = '';
    switch (part) {
      case 'head': hl = ring(120, 58, 40); break;
      case 'hair': hl = ring(120, 37, 36, 17); break;
      case 'eyes': hl = ring(109, 60, 9) + ring(131, 60, 9); break;
      case 'ears': hl = ring(88, 61, 11) + ring(152, 61, 11); break;
      case 'nose': hl = ring(120, 67, 8); break;
      case 'mouth': case 'teeth': hl = ring(120, 76, 15, 11); break;
      case 'neck': hl = ring(120, 89, 11, 9); break;
      case 'shoulders': hl = ring(SH.l[0], SH.l[1], 12) + ring(SH.r[0], SH.r[1], 12); break;
      case 'arms': hl = ring(j.la.E[0], j.la.E[1], 16, 30) + ring(j.ra.E[0], j.ra.E[1], 16, 30); break;
      case 'hands': case 'fingers': hl = ring(j.la.H[0], j.la.H[1], 14) + ring(j.ra.H[0], j.ra.H[1], 14); break;
      case 'legs': { const a = mid(HIP.l, j.ll.H); const b = mid(HIP.r, j.rl.H); hl = ring(a[0] - 4, a[1], 14, 38) + ring(b[0] + 4, b[1], 14, 38); break; }
      case 'knees': hl = ring(j.ll.E[0], j.ll.E[1], 11) + ring(j.rl.E[0], j.rl.E[1], 11); break;
      case 'feet': hl = ring(j.ll.H[0] - 5, j.ll.H[1] + 3, 17, 11) + ring(j.rl.H[0] + 5, j.rl.H[1] + 3, 17, 11); break;
      case 'toes': hl = ring(j.ll.H[0] - 12, j.ll.H[1] + 6, 9) + ring(j.rl.H[0] + 12, j.rl.H[1] + 6, 9); break;
      case 'stomach': hl = ring(120, 126, 19); break;
      case 'back': hl = ring(120, 118, 26, 30); break;
    }
    return svgWrap(shadow(f) + out.svg + '<g class="hl-group">' + hl + '</g>', 'body-svg');
  }

  RB.poses = { render, body, names: Object.keys(P) };
})(window.RB);
