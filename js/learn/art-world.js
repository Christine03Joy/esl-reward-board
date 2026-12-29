/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/* Flags, country outlines and continent maps (Natural Earth data, public domain; flags from flag-icons, MIT). */
(function (RB) {
  'use strict';

  const U = RB.util;
  const L = '#3B2A6B';
  const COLORS = { Asia: '#FF8A5C', Africa: '#FFC531', Europe: '#5C98FF', 'North America': '#43C47A', 'South America': '#FF6FAE', Oceania: '#A878FF', Antarctica: '#6FD8EA' };
  // Zoomed views (x y w h) of the flat world map: x = longitude + 180, y = 90 - latitude.
  const VIEW = {
    Asia: '198 6 166 112', Africa: '148 40 104 100', Europe: '146 8 106 72', 'North America': '0 4 144 100',
    'South America': '80 66 88 94', Oceania: '262 72 100 76'
  };

  const flagSrc = (code) => (window.RB_ASSET_BASE || '') + 'assets/flags/' + code + '.svg';
  const maps = () => RB.MAPS || { continents: {}, countries: {} };

  function flag(a) {
    return '<div class="flag-art"><span class="flag-pole"></span><span class="flag-cloth"><img class="flag-img" src="' + flagSrc(a.flag) + '" alt="" draggable="false"></span></div>';
  }

  function continent(a) {
    const m = maps().continents;
    const name = a.continent;
    const col = COLORS[name] || '#FFC531';
    if (name === 'Antarctica') {
      return '<svg class="art-svg-el map-svg" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#BFE6FF" stroke="' + L + '" stroke-width="4"/>' +
        '<circle cx="100" cy="100" r="64" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 5" opacity=".7"/><circle cx="100" cy="100" r="32" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 5" opacity=".7"/>' +
        '<path class="land on" d="' + (m.AntarcticaPolar || '') + '" fill="#fff" stroke="' + L + '" stroke-width="3" stroke-linejoin="round"/></svg>';
    }
    const vb = VIEW[name] || '0 0 360 180';
    const [x, y, w, h] = vb.split(' ').map(Number);
    const lands = Object.keys(m).filter((k) => !/Antarctica/.test(k) && k !== name).map((k) => m[k]).join('');
    let grid = '';
    for (let gx = Math.ceil(x / 30) * 30; gx < x + w; gx += 30) grid += 'M' + gx + ' ' + y + 'V' + (y + h);
    for (let gy = Math.ceil(y / 30) * 30; gy < y + h; gy += 30) grid += 'M' + x + ' ' + gy + 'H' + (x + w);
    return '<svg class="art-svg-el map-svg" viewBox="' + vb + '" aria-hidden="true">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#BFE6FF"/>' +
      '<path d="' + grid + '" stroke="#fff" stroke-width=".5" opacity=".8"/>' +
      '<path class="land" d="' + lands + '" fill="#E6E0F4" stroke="#C4B8E2" stroke-width=".5" stroke-linejoin="round"/>' +
      '<path class="land on" d="' + (m[name] || '') + '" fill="' + col + '" stroke="' + L + '" stroke-width="1.2" stroke-linejoin="round"/>' +
      '</svg>';
  }

  function country(a) {
    const c = maps().countries[a.country];
    if (!c) return '';
    const pad = 12;
    return '<div class="country-art"><svg class="art-svg-el" viewBox="' + -pad + ' ' + -pad + ' ' + (c.w + pad * 2) + ' ' + (c.h + pad * 2) + '" aria-hidden="true">' +
      '<path d="' + c.d + '" fill="' + (COLORS[a.cont] || '#FFC531') + '" stroke="' + L + '" stroke-width="3.5" stroke-linejoin="round" fill-rule="evenodd"/></svg>' +
      '<span class="flag-badge"><img src="' + flagSrc(a.country) + '" alt="" draggable="false"></span></div>';
  }

  RB.artWorld = { flag, continent, country, COLORS };
  void U;
})(window.RB);
