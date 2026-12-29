/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/* Hand-drawn illustrations: parts of the house, school supplies, toys, snacks. */
(function (RB) {
  'use strict';

  const U = RB.util;
  const { S, st, L, ground } = RB.artHelpers;

  /* ---------- Parts of the house: one cartoon house with the named part glowing ---------- */

  function house(part) {
    const on = (name, shape) => (part === name ? '<g class="hl-group">' + shape + '</g>' : '');
    let pickets = '';
    for (let i = 0; i < 5; i++) pickets += '<path d="M' + (8 + i * 9) + ' 208 V176 L' + (12.5 + i * 9) + ' 170 L' + (17 + i * 9) + ' 176 V208 Z" fill="#fff"' + st(2.5) + '/>';
    let pickets2 = '';
    for (let i = 0; i < 5; i++) pickets2 += '<path d="M' + (198 + i * 9) + ' 208 V176 L' + (202.5 + i * 9) + ' 170 L' + (207 + i * 9) + ' 176 V208 Z" fill="#fff"' + st(2.5) + '/>';
    return S(ground() +
      '<rect x="158" y="40" width="22" height="52" fill="#C0603E"' + st() + '/><rect x="153" y="33" width="32" height="10" rx="3" fill="#A24E30"' + st() + '/>' +
      '<g class="steam" opacity=".9"><circle cx="170" cy="22" r="7" fill="#fff"/><circle cx="178" cy="10" r="5" fill="#fff"/></g>' +
      '<polygon points="26,114 120,34 214,114" fill="#E8503A"' + st() + '/>' +
      '<polygon points="120,34 214,114 120,114" fill="#C9402C" opacity=".35"/>' +
      '<path d="M58 98 H182 M74 82 H166 M92 66 H148" stroke="#A8301E" stroke-width="3" stroke-linecap="round" opacity=".6"/>' +
      '<rect x="52" y="112" width="136" height="96" fill="#FFE7B8"' + st() + '/>' +
      '<rect x="104" y="146" width="32" height="62" rx="14" fill="#8A5A3A"' + st() + '/><circle cx="128" cy="180" r="3.2" fill="#FFD23F"/>' +
      '<rect x="64" y="130" width="30" height="30" rx="4" fill="#A7DDFF"' + st(3.5) + '/><path d="M79 130 V160 M64 145 H94" stroke="' + L + '" stroke-width="3"/>' +
      '<rect x="146" y="130" width="30" height="30" rx="4" fill="#A7DDFF"' + st(3.5) + '/><path d="M161 130 V160 M146 145 H176" stroke="' + L + '" stroke-width="3"/>' +
      '<path d="M4 188 H46 M4 198 H46 M194 188 H236 M194 198 H236" stroke="' + L + '" stroke-width="3" stroke-linecap="round"/>' + pickets + pickets2 +
      on('roof', '<polygon class="hl" points="18,118 120,26 222,118"/>') +
      on('chimney', '<rect class="hl" x="148" y="26" width="42" height="68" rx="8"/>') +
      on('wall', '<rect class="hl" x="46" y="108" width="148" height="104" rx="8"/>') +
      on('door', '<rect class="hl" x="98" y="140" width="44" height="72" rx="14"/>') +
      on('window', '<rect class="hl" x="58" y="124" width="42" height="42" rx="8"/><rect class="hl" x="140" y="124" width="42" height="42" rx="8"/>') +
      on('fence', '<rect class="hl" x="2" y="164" width="52" height="48" rx="8"/><rect class="hl" x="188" y="164" width="52" height="48" rx="8"/>'));
  }

  function stairs() {
    let steps = '';
    for (let i = 0; i < 6; i++) {
      const x = 22 + i * 32;
      const y = 196 - i * 24;
      steps += '<rect x="' + x + '" y="' + y + '" width="' + (222 - x) + '" height="' + (24 + i * 24 + 14) + '" fill="' + (i % 2 ? '#D9A56B' : '#E3B27A') + '"' + st(3.5) + '/>' +
        '<rect x="' + x + '" y="' + y + '" width="' + Math.min(32, 222 - x) + '" height="8" fill="#F3CF9E" opacity=".9"/>';
    }
    let posts = '';
    for (let i = 0; i < 6; i++) posts += '<line x1="' + (38 + i * 32) + '" y1="' + (186 - i * 24) + '" x2="' + (38 + i * 32) + '" y2="' + (150 - i * 24) + '" stroke="#8A5A3A" stroke-width="5" stroke-linecap="round"/>';
    return S(ground('#C9B48F') + steps + posts + '<path d="M38 148 L198 28" stroke="#8A5A3A" stroke-width="7" stroke-linecap="round"/><path d="M38 148 L198 28" stroke="#C98B5A" stroke-width="3" stroke-linecap="round"/>');
  }

  function floor() {
    let planks = '';
    for (let i = -4; i <= 4; i++) planks += '<line x1="' + (120 + i * 18) + '" y1="118" x2="' + (120 + i * 38) + '" y2="236" stroke="' + L + '" stroke-width="2.5" opacity=".55"/>';
    let rows = '';
    [136, 158, 186, 220].forEach((y) => { rows += '<line x1="0" y1="' + y + '" x2="240" y2="' + y + '" stroke="' + L + '" stroke-width="2.5" opacity=".4"/>'; });
    return S('<rect x="0" y="0" width="240" height="118" fill="#FFE7C8"/><rect x="0" y="104" width="240" height="14" fill="#fff"' + st(3) + '/>' +
      '<polygon points="0,118 240,118 240,240 0,240" fill="#D9A06A"/>' + planks + rows +
      '<ellipse cx="120" cy="176" rx="74" ry="26" fill="#FF7AB6"' + st() + '/><ellipse cx="120" cy="176" rx="52" ry="16" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 6"/>' +
      U.emojiSvg('🧸', 96, 130, 48));
  }

  function garage() {
    let slats = '';
    for (let y = 90; y < 118; y += 9) slats += '<line x1="62" y1="' + y + '" x2="178" y2="' + y + '" stroke="' + L + '" stroke-width="2.5"/>';
    return S(ground() +
      '<polygon points="20,98 120,34 220,98" fill="#7A8CA3"' + st() + '/>' +
      '<rect x="36" y="96" width="168" height="112" fill="#E6D6BD"' + st() + '/>' +
      '<rect x="62" y="104" width="116" height="104" fill="#3F3858"' + st() + '/>' +
      U.emojiSvg('🚗', 78, 138, 84) +
      '<rect x="62" y="82" width="116" height="36" fill="#C7D1DE"' + st() + '/>' + slats +
      '<rect x="100" y="118" width="40" height="5" rx="2" fill="#8F9BAD"/>');
  }

  /* ---------- School supplies ---------- */

  function eraser() {
    return S('<g transform="translate(120 124) scale(1.4) translate(-120 -124)">' + '<g transform="rotate(-18 120 124)"><rect x="52" y="92" width="136" height="64" rx="12" fill="#FF8FB8"' + st() + '/>' +
      '<rect x="52" y="92" width="80" height="64" rx="12" fill="#4F8CFF"' + st() + '/><rect x="120" y="92" width="12" height="64" fill="#4F8CFF"/><line x1="132" y1="92" x2="132" y2="156" stroke="' + L + '" stroke-width="4"/>' +
      '<path d="M66 108 H112 M66 124 H112" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>' +
      '<circle cx="196" cy="186" r="5" fill="#FF8FB8"' + st(2.5) + '/><circle cx="178" cy="198" r="4" fill="#FF8FB8"' + st(2.5) + '/><circle cx="208" cy="168" r="3.5" fill="#FF8FB8"' + st(2.5) + '/>' +
      '<path d="M30 206 q10 -12 20 0 t20 0 t20 0" stroke="#B8B2CF" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 8" opacity=".8"/></g>');
  }

  function glue() {
    return S('<g transform="translate(120 130) scale(1.25) translate(-120 -130)">' + '<rect x="94" y="96" width="52" height="108" rx="14" fill="#4F8CFF"' + st() + '/>' +
      '<rect x="102" y="62" width="36" height="40" rx="6" fill="#fff"' + st() + '/><path d="M110 70 V96 M120 70 V96 M130 70 V96" stroke="#E4E0F0" stroke-width="3"/>' +
      '<ellipse cx="120" cy="138" rx="22" ry="30" fill="#FFD23F"' + st(3) + '/>' +
      '<text x="120" y="146" text-anchor="middle" font-family="\'Arial Black\',Impact,sans-serif" font-size="16" fill="' + L + '">GLUE</text>' +
      '<g transform="rotate(22 186 176)"><rect x="166" y="140" width="40" height="64" rx="10" fill="#FFD23F"' + st() + '/><rect x="172" y="148" width="6" height="46" rx="3" fill="#fff" opacity=".6"/></g>' +
      '<path d="M40 214 q16 -14 28 -2 q10 8 22 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M40 214 q16 -14 28 -2 q10 8 22 0" stroke="' + L + '" stroke-width="1.5" fill="none" opacity=".4"/></g>');
  }

  function pencilcase() {
    const pencil = (x, a, c) => '<g transform="rotate(' + a + ' ' + x + ' 130)"><rect x="' + (x - 8) + '" y="44" width="16" height="90" fill="' + c + '"' + st(3.5) + '/><polygon points="' + (x - 8) + ',44 ' + x + ',22 ' + (x + 8) + ',44" fill="#F2C894"' + st(3.5) + '/><polygon points="' + (x - 3) + ',30 ' + x + ',22 ' + (x + 3) + ',30" fill="' + L + '"/></g>';
    return S(pencil(98, -14, '#FFD23F') + pencil(122, 2, '#3DBE6B') + pencil(148, 16, '#4F8CFF') +
      '<rect x="30" y="108" width="180" height="92" rx="40" fill="#FF5FA2"' + st() + '/>' +
      '<path d="M44 130 Q120 118 196 130" stroke="' + L + '" stroke-width="3" fill="none"/><path d="M48 128 Q120 117 192 128" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="3 6"/>' +
      '<rect x="168" y="120" width="12" height="18" rx="5" fill="#FFD23F"' + st(3) + '/>' +
      '<polygon points="94,150 99,162 112,162 102,170 106,182 94,175 82,182 86,170 76,162 89,162" fill="#FFD23F"' + st(3) + '/>' +
      '<polygon points="160,160 163,167 171,167 165,172 167,180 160,176 153,180 155,172 149,167 157,167" fill="#fff"/>');
  }

  function calculator() {
    let keys = '';
    const cols = ['#FF8A3D', '#B8C4D8', '#B8C4D8', '#B8C4D8'];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      keys += '<rect x="' + (74 + c * 24) + '" y="' + (100 + r * 24) + '" width="19" height="19" rx="5" fill="' + (c === 3 ? cols[0] : (r === 3 && c === 2 ? '#3DBE6B' : '#EEF2FA')) + '"' + st(2.5) + '/>';
    }
    return S('<rect x="62" y="28" width="116" height="184" rx="18" fill="#5B6B7F"' + st() + '/>' +
      '<rect x="74" y="42" width="92" height="42" rx="8" fill="#C9F0D0"' + st(3.5) + '/>' +
      '<text x="158" y="75" text-anchor="end" font-family="\'Arial Black\',Impact,sans-serif" font-size="28" fill="' + L + '">1+1=2</text>' + keys +
      '<path d="M70 38 H100" stroke="#fff" stroke-width="3" opacity=".4" stroke-linecap="round"/>');
  }

  function whiteboard() {
    return S('<path d="M60 176 L44 224 M180 176 L196 224" stroke="#8F9BAD" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="14" y="34" width="212" height="140" rx="10" fill="#fff"' + st() + '/><rect x="14" y="34" width="212" height="140" rx="10" fill="none" stroke="#B8C4D8" stroke-width="9" opacity=".8"/>' +
      '<g font-family="\'Arial Black\',Impact,sans-serif" font-weight="900"><text x="30" y="92" font-size="40" fill="#E8452C">ABC</text><text x="30" y="144" font-size="34" fill="#4F8CFF">1+2=3</text></g>' +
      '<path d="M150 80 q12 -22 24 0 q12 22 24 0" stroke="#3DBE6B" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="196" cy="130" r="16" fill="none" stroke="#FF8A3D" stroke-width="5"/>' +
      '<rect x="60" y="170" width="120" height="12" rx="5" fill="#B8C4D8"' + st(3) + '/><rect x="76" y="162" width="30" height="9" rx="4" fill="#E8452C"' + st(2.5) + '/><rect x="112" y="162" width="30" height="9" rx="4" fill="#4F8CFF"' + st(2.5) + '/>');
  }

  function desk() {
    return S(ground('#C9B48F') +
      '<rect x="40" y="108" width="10" height="100" rx="4" fill="#8F9BAD"' + st(3) + '/><rect x="190" y="108" width="10" height="100" rx="4" fill="#8F9BAD"' + st(3) + '/>' +
      '<rect x="56" y="124" width="128" height="46" rx="6" fill="#D9A56B"' + st(3.5) + '/><rect x="96" y="136" width="48" height="8" rx="4" fill="#8A5A3A"/>' +
      '<rect x="24" y="92" width="192" height="20" rx="8" fill="#E3B27A"' + st() + '/>' +
      '<rect x="48" y="62" width="60" height="30" rx="4" fill="#FF5FA2"' + st(3.5) + '/><rect x="48" y="62" width="10" height="30" fill="#E0559A"/><path d="M64 72 H100 M64 82 H92" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
      U.emojiSvg('🍎', 150, 52, 42) + U.emojiSvg('✏️', 112, 60, 36));
  }

  /* ---------- Toys ---------- */

  function doll() {
    return S('<path d="M96 110 H144 L170 200 H70 Z" fill="#FF7AB6"' + st() + '/><path d="M96 110 H144 L150 128 H90 Z" fill="#fff"' + st(3) + '/>' +
      '<g fill="#fff"><circle cx="100" cy="158" r="5"/><circle cx="132" cy="170" r="5"/><circle cx="116" cy="142" r="5"/><circle cx="148" cy="152" r="5"/></g>' +
      '<path d="M92 118 L66 150 M148 118 L174 150" stroke="' + L + '" stroke-width="15" stroke-linecap="round"/><path d="M92 118 L66 150 M148 118 L174 150" stroke="#FFD3B0" stroke-width="9" stroke-linecap="round"/>' +
      '<rect x="98" y="198" width="14" height="22" rx="4" fill="#FFD3B0"' + st(3) + '/><rect x="128" y="198" width="14" height="22" rx="4" fill="#FFD3B0"' + st(3) + '/>' +
      '<ellipse cx="104" cy="224" rx="14" ry="7" fill="#FF5FA2"' + st(3) + '/><ellipse cx="136" cy="224" rx="14" ry="7" fill="#FF5FA2"' + st(3) + '/>' +
      '<circle cx="76" cy="76" r="18" fill="#6B3E26"' + st() + '/><circle cx="164" cy="76" r="18" fill="#6B3E26"' + st() + '/>' +
      '<path d="M70 62 q-8 -4 -4 -12 q10 4 8 12z M170 62 q8 -4 4 -12 q-10 4 -8 12z" fill="#FF5FA2"' + st(2.5) + '/>' +
      '<circle cx="120" cy="74" r="40" fill="#FFD3B0"' + st() + '/>' +
      '<path d="M80 72 Q82 32 120 32 Q158 32 160 72 Q148 52 120 54 Q92 52 80 72Z" fill="#6B3E26"' + st(3.5) + '/>' +
      '<ellipse cx="105" cy="78" rx="4.5" ry="6" fill="' + L + '"/><ellipse cx="135" cy="78" rx="4.5" ry="6" fill="' + L + '"/><circle cx="106.5" cy="75.5" r="1.6" fill="#fff"/><circle cx="136.5" cy="75.5" r="1.6" fill="#fff"/>' +
      '<circle cx="94" cy="90" r="6.5" fill="#FF8FA3" opacity=".6"/><circle cx="146" cy="90" r="6.5" fill="#FF8FA3" opacity=".6"/>' +
      '<path d="M110 94 Q120 103 130 94" stroke="' + L + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>');
  }

  function blocks() {
    const cube = (x, y, c, ch) => '<rect x="' + x + '" y="' + y + '" width="64" height="64" rx="8" fill="' + c + '"' + st() + '/>' +
      '<rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="52" height="52" rx="5" fill="#fff" opacity=".28"/>' +
      '<text x="' + (x + 32) + '" y="' + (y + 47) + '" text-anchor="middle" font-family="\'Arial Black\',Impact,sans-serif" font-size="38" fill="#fff" stroke="' + L + '" stroke-width="1.6" paint-order="stroke">' + ch + '</text>';
    return S(ground('#C9B48F') + cube(34, 146, '#FF5FA2', 'A') + cube(104, 146, '#4F8CFF', 'B') + cube(142, 80, '#FFB000', 'C'));
  }

  /* ---------- Snacks ---------- */

  function chips() {
    let crimp = '';
    for (let x = 62; x <= 174; x += 14) crimp += (x === 62 ? 'M' : 'L') + x + ' ' + (x / 14 % 2 ? 40 : 52) + ' ';
    return S('<path d="' + crimp + 'L178 206 Q120 222 62 206 Z" fill="#E8452C"' + st() + '/>' +
      '<path d="M62 206 L66 52 L98 52 L94 214 Q80 212 62 206Z" fill="#C9332B" opacity=".5"/>' +
      '<ellipse cx="120" cy="120" rx="46" ry="38" fill="#FFD23F"' + st() + '/>' +
      '<text x="120" y="130" text-anchor="middle" font-family="\'Arial Black\',Impact,sans-serif" font-size="24" fill="' + L + '">CHIPS</text>' +
      '<g fill="#F5C242"' + st(3) + '><ellipse cx="196" cy="196" rx="20" ry="14" transform="rotate(-20 196 196)"/><ellipse cx="164" cy="222" rx="18" ry="12" transform="rotate(15 164 222)"/><ellipse cx="44" cy="216" rx="18" ry="12" transform="rotate(-10 44 216)"/></g>' +
      '<path d="M186 192 q8 -4 14 0 M156 220 q8 -3 14 1 M36 214 q8 -4 14 0" stroke="#D49A1E" stroke-width="2.5" fill="none" stroke-linecap="round"/>');
  }

  function biscuits() {
    const holes = (x, y) => { let s = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += '<circle cx="' + (x + 12 + i * 16) + '" cy="' + (y + 12 + j * 16) + '" r="2.8" fill="#B9803A"/>'; return s; };
    return S(ground('#E8D7BC') +
      '<g transform="rotate(-12 80 110)"><rect x="34" y="62" width="92" height="92" rx="10" fill="#EBB86B"' + st() + '/>' + holes(36, 64).replace(/cx="(\d+)"/g, (m, n) => 'cx="' + (Number(n) + 8) + '"') + '<path d="M34 72 q0 -10 10 -10 M126 144 q0 10 -10 10" stroke="#F7D9A0" stroke-width="4" fill="none" opacity=".8"/></g>' +
      '<g transform="rotate(10 160 150)"><rect x="112" y="108" width="92" height="92" rx="10" fill="#E5AA55"' + st() + '/>' + holes(112, 108).replace(/cx="(\d+)"/g, (m, n) => 'cx="' + (Number(n) + 8) + '"') + '</g>' +
      '<circle cx="64" cy="196" r="30" fill="#EBB86B"' + st() + '/><circle cx="64" cy="196" r="22" fill="none" stroke="#B9803A" stroke-width="3" stroke-dasharray="3 5"/><circle cx="64" cy="196" r="6" fill="#B9803A"/>' +
      '<circle cx="206" cy="214" r="3" fill="#C98F45"/><circle cx="108" cy="222" r="3" fill="#C98F45"/><circle cx="120" cy="214" r="2.5" fill="#C98F45"/>');
  }

  const things = { house: house.bind(null, ''), stairs, floor, garage, eraser, glue, pencilcase, calculator, whiteboard, desk, doll, blocks, chips, biscuits };
  ['roof', 'chimney', 'wall', 'door', 'window', 'fence'].forEach((p) => { things['house-' + p] = house.bind(null, p); });
  Object.assign(RB.art.custom, things);
})(window.RB);
