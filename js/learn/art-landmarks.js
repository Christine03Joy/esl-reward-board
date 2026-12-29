/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/* Hand-drawn landmark illustrations (flat cartoon style, same look as the other custom pictures). */
(function (RB) {
  'use strict';

  const U = RB.util;
  const L = '#3B2A6B';
  const S = (inner, cls) => '<svg class="art-svg-el ' + (cls || '') + '" viewBox="0 0 240 240" aria-hidden="true">' + inner + '</svg>';
  const st = (w) => ' stroke="' + L + '" stroke-width="' + (w || 4) + '" stroke-linejoin="round" stroke-linecap="round"';
  const ground = (c) => '<path d="M0 214 Q60 204 120 212 T240 208 V240 H0 Z" fill="' + (c || '#7ED37A') + '"/>';

  function bigben() {
    let slits = '';
    for (let y = 150; y < 200; y += 17) slits += '<rect x="106" y="' + y + '" width="8" height="12" rx="4" fill="#8A6A3A"/><rect x="126" y="' + y + '" width="8" height="12" rx="4" fill="#8A6A3A"/>';
    return S(ground() +
      '<polygon points="98,64 120,6 142,64" fill="#6F8CA3"' + st() + '/>' +
      '<rect x="92" y="60" width="56" height="16" rx="3" fill="#D9B572"' + st() + '/>' +
      '<rect x="88" y="74" width="64" height="136" fill="#E9CB8E"' + st() + '/>' +
      '<rect x="88" y="74" width="16" height="136" fill="#CDAA68" opacity=".5"/>' +
      '<circle cx="120" cy="108" r="25" fill="#FFF8DC"' + st() + '/>' +
      '<circle cx="120" cy="108" r="19" fill="none" stroke="#8A6A3A" stroke-width="2.5" stroke-dasharray="2 6.5" stroke-linecap="round"/>' +
      '<path d="M120 108 V92 M120 108 L131 114" stroke="' + L + '" stroke-width="3.6" stroke-linecap="round"/>' +
      slits +
      '<rect x="84" y="206" width="72" height="8" rx="3" fill="#CDAA68"' + st(3) + '/>' +
      '<circle cx="120" cy="8" r="4" fill="#FFD23F"' + st(2.5) + '/>');
  }

  function colosseum() {
    let arches = '';
    [[102, 7], [134, 8], [166, 8]].forEach(([y, n], row) => {
      for (let i = 0; i < n; i++) {
        const x = 36 + i * 22;
        if (row === 0 && x > 150) continue;
        arches += '<path d="M' + x + ' ' + (y + 26) + ' V' + (y + 8) + ' a7 7 0 0 1 14 0 V' + (y + 26) + ' Z" fill="#8A5A3A"/>';
      }
    });
    return S(ground('#9ADB84') +
      '<path d="M24 200 V98 H146 L162 112 L176 104 L196 124 L216 124 V200 Z" fill="#EBC890"' + st() + '/>' +
      '<path d="M216 200 V124 L196 124 L176 104 L162 112 L146 98 H132 L170 140 L196 140 V200 Z" fill="#CFA76C" opacity=".55"/>' +
      '<path d="M24 130 H216 M24 162 H216" stroke="' + L + '" stroke-width="3"/>' + arches +
      '<rect x="18" y="198" width="204" height="12" rx="4" fill="#CFA76C"' + st(3) + '/>');
  }

  function pisa() {
    let bands = '';
    for (let i = 0; i < 6; i++) {
      const y = 66 + i * 22;
      bands += '<line x1="94" y1="' + y + '" x2="146" y2="' + y + '" stroke="' + L + '" stroke-width="3"/>';
      for (let j = 0; j < 5; j++) bands += '<path d="M' + (98 + j * 10) + ' ' + (y + 18) + ' V' + (y + 9) + ' a3 3 0 0 1 6 0 V' + (y + 18) + 'Z" fill="#B8AE98"/>';
    }
    return S(ground() +
      '<g transform="rotate(9 120 208)">' +
      '<rect x="94" y="62" width="52" height="146" rx="4" fill="#F7F1E3"' + st() + '/>' + bands +
      '<rect x="102" y="38" width="36" height="26" rx="3" fill="#EFE6D0"' + st() + '/>' +
      '<path d="M100 40 Q120 14 140 40 Z" fill="#B85C45"' + st() + '/>' +
      '<rect x="110" y="46" width="6" height="12" rx="3" fill="#8A7A5A"/><rect x="124" y="46" width="6" height="12" rx="3" fill="#8A7A5A"/>' +
      '</g>');
  }

  function opera() {
    return S(
      '<path d="M0 206 Q20 198 40 206 T80 206 T120 206 T160 206 T200 206 T240 206 V240 H0Z" fill="#59B7FF"/>' +
      '<rect x="14" y="190" width="212" height="18" rx="5" fill="#C9CFD8"' + st() + '/>' +
      '<path d="M26 190 Q30 112 112 92 Q96 140 100 190 Z" fill="#fff"' + st() + '/>' +
      '<path d="M100 190 Q96 100 168 62 Q150 130 152 190 Z" fill="#fff"' + st() + '/>' +
      '<path d="M150 190 Q158 108 218 88 Q204 138 206 190 Z" fill="#fff"' + st() + '/>' +
      '<path d="M44 190 Q52 150 100 130 M120 190 Q122 130 168 80 M170 190 Q176 140 212 104" stroke="#C5D2E2" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M14 208 Q70 200 120 206 T226 208" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>');
  }

  function goldengate() {
    let sus = '';
    for (let x = 84; x <= 156; x += 8) sus += '<line x1="' + x + '" y1="' + (62 + 44 * (1 - Math.pow((x - 120) / 48, 2))).toFixed(1) + '" x2="' + x + '" y2="150" stroke="#E8452C" stroke-width="2"/>';
    const tower = (x) => '<rect x="' + (x - 9) + '" y="56" width="7" height="140" fill="#E8452C"' + st(3) + '/><rect x="' + (x + 2) + '" y="56" width="7" height="140" fill="#E8452C"' + st(3) + '/>' +
      '<rect x="' + (x - 9) + '" y="80" width="18" height="6" fill="#E8452C"' + st(2.5) + '/><rect x="' + (x - 9) + '" y="112" width="18" height="6" fill="#E8452C"' + st(2.5) + '/>';
    return S(
      '<path d="M0 176 H240 V240 H0Z" fill="#59B7FF"/><path d="M0 188 Q30 182 60 188 T120 188 T180 188 T240 188" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>' +
      '<path d="M0 176 Q30 140 70 160 Q40 176 0 178Z" fill="#8CCB6B"/><path d="M240 176 Q210 140 170 160 Q200 176 240 178Z" fill="#8CCB6B"/>' +
      sus +
      '<path d="M4 158 Q40 118 72 60 M72 60 Q120 150 168 60 M168 60 Q200 118 236 158" fill="none" stroke="#E8452C" stroke-width="4"/>' +
      '<rect x="0" y="148" width="240" height="9" fill="#C62E1A"' + st(3) + '/>' + tower(72) + tower(168));
  }

  function christ() {
    return S(
      '<path d="M0 232 Q40 150 120 142 Q200 150 240 232Z" fill="#6DBE6A"' + st() + '/>' +
      '<rect x="100" y="146" width="40" height="34" rx="3" fill="#E9E5DA"' + st() + '/>' +
      '<path d="M108 146 L113 84 L127 84 L132 146 Z" fill="#F7F4EC"' + st() + '/>' +
      '<path d="M26 88 L113 84 L127 84 L214 88 L214 98 L127 98 L113 98 L26 98 Z" fill="#F7F4EC"' + st() + '/>' +
      '<circle cx="120" cy="68" r="12" fill="#F7F4EC"' + st() + '/>' +
      '<path d="M114 66 H116 M124 66 H126" stroke="' + L + '" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M120 98 V146" stroke="#D5CFBE" stroke-width="3"/>' +
      '<path d="M120 30 V8 M104 18 L98 6 M136 18 L142 6" stroke="#FFD23F" stroke-width="4" stroke-linecap="round"/>');
  }

  function burj() {
    const tiers = [[212, 46], [190, 38], [166, 32], [140, 26], [112, 20], [84, 15], [58, 10]];
    let body = '';
    tiers.forEach(([y, w], i) => {
      const next = tiers[i + 1];
      const top = next ? next[0] : 24;
      body += '<polygon points="' + (120 - w / 2) + ',' + y + ' ' + (120 - w / 2 + 3) + ',' + top + ' ' + (120 + w / 2 - 3) + ',' + top + ' ' + (120 + w / 2) + ',' + y + '" fill="#A9CDEE"' + st(3.5) + '/>' +
        '<polygon points="120,' + y + ' ' + (120 + w / 2) + ',' + y + ' ' + (120 + w / 2 - 3) + ',' + top + ' 120,' + top + '" fill="#7FAAD6" opacity=".7"/>' +
        '<path d="M' + (120 - w / 2 + 6) + ' ' + (y - 8) + ' H' + (120 + w / 2 - 6) + ' M' + (120 - w / 2 + 7) + ' ' + (y - 16) + ' H' + (120 + w / 2 - 7) + '" stroke="#fff" stroke-width="2" opacity=".8"/>';
    });
    return S('<path d="M0 230 H240" stroke="' + L + '" stroke-width="3"/>' +
      '<rect x="14" y="186" width="30" height="40" fill="#C9D3E3"' + st(3) + '/><rect x="196" y="170" width="32" height="56" fill="#B8C4D8"' + st(3) + '/><rect x="52" y="202" width="26" height="24" fill="#D5DDEA"' + st(3) + '/>' +
      body + '<path d="M120 24 V2" stroke="' + L + '" stroke-width="4" stroke-linecap="round"/>');
  }

  function stonehenge() {
    const stone = (x, y, w, h, c) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#BDB9AD') + '"' + st() + '/>';
    return S(ground('#8FD07A') +
      stone(138, 100, 24, 110, '#AAA699') + stone(184, 112, 22, 98, '#AAA699') + stone(132, 88, 80, 20, '#AAA699') +
      stone(30, 120, 26, 90) + stone(78, 120, 26, 90) + stone(24, 104, 86, 20) +
      stone(110, 150, 24, 60, '#CFCBBE') + stone(214, 166, 14, 44, '#CFCBBE') +
      '<path d="M40 144 V196 M92 144 V196 M148 118 V196" stroke="#8F8B80" stroke-width="3" opacity=".6"/>');
  }

  function parthenon() {
    let cols = '';
    for (let i = 0; i < 8; i++) {
      const x = 38 + i * 21;
      cols += '<rect x="' + x + '" y="112" width="13" height="78" fill="#F6E9CC"' + st(3.5) + '/><path d="M' + (x + 4.5) + ' 114 V188 M' + (x + 8.5) + ' 114 V188" stroke="#D8C7A0" stroke-width="2"/>';
    }
    return S(ground('#9ADB84') +
      '<polygon points="22,94 120,44 218,94" fill="#F3E3BE"' + st() + '/><polygon points="44,90 120,54 196,90" fill="#E3CFA0" opacity=".8"/>' +
      '<rect x="28" y="94" width="184" height="16" fill="#F3E3BE"' + st() + '/>' + cols +
      '<rect x="24" y="190" width="192" height="9" fill="#EBD9AE"' + st(3.5) + '/><rect x="16" y="199" width="208" height="10" fill="#E2CE9E"' + st(3.5) + '/>');
  }

  function windmill() {
    const blade = (a) => '<g transform="rotate(' + a + ' 120 78)"><rect x="115" y="14" width="10" height="64" fill="#8A6A3A"' + st(2.5) + '/><rect x="125" y="14" width="30" height="46" fill="#fff" fill-opacity=".85"' + st(3) + '/><path d="M125 26 H155 M125 38 H155 M125 50 H155 M140 14 V60" stroke="#8A6A3A" stroke-width="1.6"/></g>';
    return S(ground('#8FD07A') +
      '<polygon points="92,206 148,206 138,96 102,96" fill="#E55B4D"' + st() + '/>' +
      '<polygon points="120,206 148,206 138,96 120,96" fill="#C9433A" opacity=".6"/>' +
      '<path d="M96 160 H144 M99 128 H141" stroke="#fff" stroke-width="5" opacity=".7"/>' +
      '<path d="M104 96 L120 70 L136 96 Z" fill="#8A6A3A"' + st() + '/>' +
      '<rect x="110" y="168" width="20" height="38" rx="10" fill="#8A6A3A"' + st(3) + '/>' +
      '<g class="spin-slow" style="animation-duration:10s">' + blade(0) + blade(90) + blade(180) + blade(270) + '</g>' +
      '<circle cx="120" cy="78" r="7" fill="#FFD23F"' + st(3) + '/>');
  }

  function niagara() {
    let streaks = '';
    for (let x = 78; x < 168; x += 11) streaks += '<rect x="' + x + '" y="' + (70 + (x % 3) * 6) + '" width="4" height="' + (104 - (x % 3) * 6) + '" rx="2" fill="#fff" opacity=".85" class="nf-streak" style="animation-delay:-' + ((x % 7) * 0.15).toFixed(2) + 's"/>';
    return S('<rect x="0" y="176" width="240" height="64" fill="#59B7FF"/>' +
      '<polygon points="0,60 74,60 80,182 0,182" fill="#9A7B5B"' + st() + '/><polygon points="240,60 166,60 160,182 240,182" fill="#9A7B5B"' + st() + '/>' +
      '<path d="M0 60 Q20 40 50 52 L74 60 H0Z M240 60 Q220 40 190 52 L166 60 H240Z" fill="#6FB75B"' + st(3) + '/>' +
      '<polygon points="74,60 166,60 160,182 80,182" fill="#8ED3FF"/>' + streaks +
      '<ellipse cx="120" cy="186" rx="54" ry="16" fill="#fff" opacity=".9"/><circle cx="84" cy="178" r="14" fill="#fff" opacity=".85"/><circle cx="156" cy="178" r="14" fill="#fff" opacity=".85"/><circle cx="120" cy="172" r="16" fill="#fff" opacity=".9"/>' +
      '<path d="M10 206 Q40 198 70 206 T130 206 T190 206 T240 206" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>');
  }

  function canyon() {
    return S(
      '<path d="M0 90 L30 70 L60 86 L96 64 L128 84 L170 60 L206 82 L240 66 V160 H0Z" fill="#F2B77A"' + st() + '/>' +
      '<path d="M0 118 L40 98 L76 112 L118 92 L158 110 L198 90 L240 108 V190 H0Z" fill="#E48A55"' + st() + '/>' +
      '<path d="M0 148 L36 132 L84 146 L130 128 L176 144 L216 126 L240 138 V240 H0Z" fill="#C8643F"' + st() + '/>' +
      '<path d="M0 214 Q50 186 90 202 Q140 220 190 196 Q220 184 240 192 V240 H0Z" fill="#8F3F2A"' + st() + '/>' +
      '<path d="M-6 226 Q50 200 100 214 Q150 228 200 206 Q226 196 246 202 V240 H-6Z" fill="#59B7FF"' + st(3) + '/>' +
      '<path d="M0 100 H240 M0 132 H240" stroke="' + L + '" stroke-width="1.5" opacity=".25"/>' +
      '<circle cx="204" cy="34" r="16" fill="#FFD23F"/>');
  }

  function angkor() {
    const tower = (cx, top, w, tiers) => {
      let s = '';
      for (let i = 0; i < tiers; i++) {
        const y = top + 100 - i * 20 - 20;
        const ww = w - i * 4;
        s = '<rect x="' + (cx - ww / 2) + '" y="' + (y + 40 - 20 * (tiers - 1 - i)) + '" width="' + ww + '" height="22" rx="3" fill="#C7A77B"' + st(3) + '/>' + s;
      }
      return s;
    };
    const lotus = (cx, y, w, h) => '<path d="M' + (cx - w / 2) + ' ' + y + ' Q' + (cx - w / 2 - 2) + ' ' + (y - h * 0.5) + ' ' + cx + ' ' + (y - h) + ' Q' + (cx + w / 2 + 2) + ' ' + (y - h * 0.5) + ' ' + (cx + w / 2) + ' ' + y + ' Z" fill="#B8935F"' + st(3.5) + '/>';
    return S(ground('#8FD07A') +
      '<rect x="14" y="190" width="212" height="22" rx="4" fill="#B8935F"' + st() + '/>' +
      '<rect x="30" y="170" width="180" height="22" rx="3" fill="#C7A77B"' + st() + '/>' +
      '<rect x="48" y="150" width="144" height="22" rx="3" fill="#D1B58C"' + st() + '/>' +
      '<rect x="102" y="86" width="36" height="66" fill="#C7A77B"' + st() + '/>' + lotus(120, 86, 36, 56) +
      '<rect x="62" y="116" width="26" height="36" fill="#C7A77B"' + st() + '/>' + lotus(75, 116, 26, 42) +
      '<rect x="152" y="116" width="26" height="36" fill="#C7A77B"' + st() + '/>' + lotus(165, 116, 26, 42) +
      '<path d="M112 130 H128 M112 112 H128 M70 140 H82 M158 140 H170" stroke="#8A6A3A" stroke-width="2.5"/>' +
      '<path d="M104 212 V192 h32 V212" fill="#8A6A3A"' + st(3) + '/>');
  }

  function hollywood() {
    return S(
      '<path d="M0 226 Q40 120 120 112 Q200 120 240 226Z" fill="#B58A5B"' + st() + '/>' +
      '<path d="M0 236 Q60 160 120 160 Q180 160 240 236Z" fill="#8BC26A"' + st() + '/>' +
      '<g font-family="\'Arial Black\',Impact,sans-serif" font-weight="900" font-size="23" fill="#fff" stroke="' + L + '" stroke-width="1.8" paint-order="stroke" text-anchor="middle">' +
      '<text x="120" y="140" textLength="190" lengthAdjust="spacingAndGlyphs">HOLLYWOOD</text></g>' +
      '<path d="M12 112 H228" stroke="' + L + '" stroke-width="0"/>' +
      '<rect x="40" y="188" width="6" height="32" rx="3" fill="#8A6A3A"/><path d="M43 190 Q24 180 16 192 M43 190 Q62 178 70 190 M43 190 Q34 170 46 164 M43 190 Q58 168 48 162" stroke="#2E9E4F" stroke-width="5" fill="none" stroke-linecap="round"/>');
  }

  function basil() {
    const dome = (cx, y, w, h, c1, c2) => '<rect x="' + (cx - w * 0.28) + '" y="' + y + '" width="' + w * 0.56 + '" height="14" fill="#F2E7D5"' + st(3) + '/>' +
      '<path d="M' + (cx - w / 2) + ' ' + y + ' Q' + (cx - w * 0.62) + ' ' + (y - h * 0.55) + ' ' + cx + ' ' + (y - h) + ' Q' + (cx + w * 0.62) + ' ' + (y - h * 0.55) + ' ' + (cx + w / 2) + ' ' + y + ' Z" fill="' + c1 + '"' + st(3.5) + '/>' +
      '<path d="M' + (cx - w * 0.3) + ' ' + (y - 4) + ' L' + (cx + w * 0.12) + ' ' + (y - h * 0.8) + ' M' + (cx + w * 0.3) + ' ' + (y - 4) + ' L' + (cx - w * 0.12) + ' ' + (y - h * 0.8) + ' M' + cx + ' ' + (y - 4) + ' V' + (y - h * 0.9) + '" stroke="' + c2 + '" stroke-width="4"/>' +
      '<path d="M' + cx + ' ' + (y - h) + ' V' + (y - h - 10) + '" stroke="#FFD23F" stroke-width="4" stroke-linecap="round"/>';
    return S(ground('#9ADB84') +
      '<rect x="22" y="148" width="196" height="62" fill="#C9553F"' + st() + '/>' +
      '<path d="M22 166 H218 M22 188 H218" stroke="#F3D9B8" stroke-width="3"/>' +
      '<rect x="98" y="96" width="44" height="54" fill="#E8D8BE"' + st() + '/>' +
      dome(120, 96, 44, 64, '#2E9E4F', '#FFD23F') +
      '<rect x="40" y="118" width="30" height="32" fill="#E8D8BE"' + st() + '/>' + dome(55, 118, 30, 38, '#FFC531', '#E8452C') +
      '<rect x="170" y="118" width="30" height="32" fill="#E8D8BE"' + st() + '/>' + dome(185, 118, 30, 38, '#4F8CFF', '#fff') +
      '<rect x="72" y="130" width="22" height="20" fill="#E8D8BE"' + st(3) + '/>' + dome(83, 130, 22, 26, '#FF5FA2', '#fff') +
      '<rect x="146" y="130" width="22" height="20" fill="#E8D8BE"' + st(3) + '/>' + dome(157, 130, 22, 26, '#8B5CF6', '#FFD23F') +
      '<rect x="108" y="176" width="24" height="34" rx="12" fill="#6B3D2A"' + st(3) + '/>');
  }

  // Needs the base art module for CUSTOM; tolerate load order.
  Object.assign(RB.art.custom, { bigben, colosseum, pisa, opera, goldengate, christ, burj, stonehenge, parthenon, windmill, niagara, canyon, angkor, hollywood, basil });
  RB.artHelpers = Object.assign(RB.artHelpers || {}, { S, st, L, ground });
  void U;
})(window.RB);
