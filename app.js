(() => {
  'use strict';

  /* ---------- Catalog data (J2000 coordinates) ---------- */
  const STARS = {
    'Orion': [
      { n: 'Alnilam',  d: 'ε Orionis', ra: '05h 36m 12.8s', dec: '−01° 12′ 07″', mag: 1.69, x: 50, y: 50 },
      { n: 'Rigel',    d: 'β Orionis', ra: '05h 14m 32.3s', dec: '−08° 12′ 06″', mag: 0.13, x: 64, y: 76 },
      { n: 'Betelgeuse', d: 'α Orionis', ra: '05h 55m 10.3s', dec: '+07° 24′ 25″', mag: 0.50, x: 33, y: 27 },
      { n: 'Bellatrix', d: 'γ Orionis', ra: '05h 25m 07.9s', dec: '+06° 20′ 59″', mag: 1.64, x: 62, y: 25 },
      { n: 'Saiph',    d: 'κ Orionis', ra: '05h 47m 45.4s', dec: '−09° 40′ 11″', mag: 2.06, x: 38, y: 78 },
      { n: 'Mintaka',  d: 'δ Orionis', ra: '05h 32m 00.4s', dec: '−00° 17′ 57″', mag: 2.23, x: 56, y: 47 },
      { n: 'Alnitak',  d: 'ζ Orionis', ra: '05h 40m 45.5s', dec: '−01° 56′ 34″', mag: 1.77, x: 44, y: 53 },
    ],
    'Ursa Major': [
      { n: 'Alioth',  d: 'ε Ursae Majoris', ra: '12h 54m 01.7s', dec: '+55° 57′ 35″', mag: 1.77, x: 50, y: 45 },
      { n: 'Dubhe',   d: 'α Ursae Majoris', ra: '11h 03m 43.7s', dec: '+61° 45′ 03″', mag: 1.79, x: 80, y: 30 },
      { n: 'Merak',   d: 'β Ursae Majoris', ra: '11h 01m 50.5s', dec: '+56° 22′ 57″', mag: 2.37, x: 78, y: 50 },
      { n: 'Mizar',   d: 'ζ Ursae Majoris', ra: '13h 23m 55.5s', dec: '+54° 55′ 31″', mag: 2.23, x: 34, y: 40 },
      { n: 'Alkaid',  d: 'η Ursae Majoris', ra: '13h 47m 32.4s', dec: '+49° 18′ 48″', mag: 1.86, x: 17, y: 50 },
      { n: 'Phecda',  d: 'γ Ursae Majoris', ra: '11h 53m 49.8s', dec: '+53° 41′ 41″', mag: 2.44, x: 66, y: 58 },
      { n: 'Megrez',  d: 'δ Ursae Majoris', ra: '12h 15m 25.6s', dec: '+57° 01′ 57″', mag: 3.31, x: 62, y: 43 },
    ],
    'Cassiopeia': [
      { n: 'γ Cassiopeiae', d: 'Gamma Cas', ra: '00h 56m 42.5s', dec: '+60° 43′ 00″', mag: 2.47, x: 50, y: 58 },
      { n: 'Schedar', d: 'α Cassiopeiae', ra: '00h 40m 30.4s', dec: '+56° 32′ 14″', mag: 2.24, x: 66, y: 40 },
      { n: 'Caph',    d: 'β Cassiopeiae', ra: '00h 09m 10.7s', dec: '+59° 08′ 59″', mag: 2.28, x: 82, y: 50 },
      { n: 'Ruchbah', d: 'δ Cassiopeiae', ra: '01h 25m 49.0s', dec: '+60° 14′ 07″', mag: 2.68, x: 35, y: 42 },
      { n: 'Segin',   d: 'ε Cassiopeiae', ra: '01h 54m 23.7s', dec: '+63° 40′ 12″', mag: 3.37, x: 18, y: 52 },
    ],
    'Leo': [
      { n: 'Regulus',  d: 'α Leonis', ra: '10h 08m 22.3s', dec: '+11° 58′ 02″', mag: 1.35, x: 70, y: 64 },
      { n: 'Denebola', d: 'β Leonis', ra: '11h 49m 03.6s', dec: '+14° 34′ 19″', mag: 2.14, x: 20, y: 52 },
      { n: 'Algieba',  d: 'γ Leonis', ra: '10h 19m 58.4s', dec: '+19° 50′ 29″', mag: 2.28, x: 66, y: 44 },
      { n: 'Zosma',    d: 'δ Leonis', ra: '11h 14m 06.5s', dec: '+20° 31′ 25″', mag: 2.56, x: 36, y: 38 },
      { n: 'Chertan',  d: 'θ Leonis', ra: '11h 14m 14.4s', dec: '+15° 25′ 46″', mag: 3.33, x: 38, y: 52 },
      { n: 'Algenubi', d: 'ε Leonis', ra: '09h 45m 51.1s', dec: '+23° 46′ 27″', mag: 2.98, x: 74, y: 24 },
    ],
    'Lyra': [
      { n: 'Vega',    d: 'α Lyrae', ra: '18h 36m 56.3s', dec: '+38° 47′ 01″', mag: 0.03, x: 44, y: 24 },
      { n: 'Sheliak', d: 'β Lyrae', ra: '18h 50m 04.8s', dec: '+33° 21′ 46″', mag: 3.52, x: 42, y: 62 },
      { n: 'Sulafat', d: 'γ Lyrae', ra: '18h 58m 56.6s', dec: '+32° 41′ 22″', mag: 3.24, x: 58, y: 66 },
      { n: 'δ² Lyrae', d: 'Delta² Lyr', ra: '18h 54m 30.3s', dec: '+36° 53′ 55″', mag: 4.30, x: 58, y: 46 },
      { n: 'ζ¹ Lyrae', d: 'Zeta¹ Lyr', ra: '18h 44m 46.4s', dec: '+37° 36′ 18″', mag: 4.36, x: 40, y: 42 },
    ],
    'Cygnus': [
      { n: 'Deneb',  d: 'α Cygni', ra: '20h 41m 25.9s', dec: '+45° 16′ 49″', mag: 1.25, x: 50, y: 18 },
      { n: 'Sadr',   d: 'γ Cygni', ra: '20h 22m 13.7s', dec: '+40° 15′ 24″', mag: 2.23, x: 50, y: 44 },
      { n: 'Gienah', d: 'ε Cygni', ra: '20h 46m 12.7s', dec: '+33° 58′ 13″', mag: 2.48, x: 26, y: 56 },
      { n: 'δ Cygni', d: 'Delta Cyg', ra: '19h 44m 58.5s', dec: '+45° 07′ 51″', mag: 2.87, x: 74, y: 38 },
      { n: 'Albireo', d: 'β Cygni', ra: '19h 30m 43.3s', dec: '+27° 57′ 35″', mag: 3.18, x: 50, y: 82 },
    ],
  };
  const LINES = {
    'Orion': [[2,3],[3,5],[5,0],[0,6],[6,4],[6,1],[2,6],[5,1],[3,1],[2,4]],
    'Ursa Major': [[1,2],[2,5],[5,6],[6,3],[3,4],[6,0],[0,3]],
    'Cassiopeia': [[2,1],[1,0],[0,3],[3,4]],
    'Leo': [[5,2],[2,0],[2,3],[3,4],[4,1],[1,3],[0,4]],
    'Lyra': [[0,4],[0,3],[4,1],[3,2],[1,2]],
    'Cygnus': [[0,1],[1,4],[3,1],[1,2]],
  };
  const MOON = {
    'Sea of Tranquility':      { lat: 8.5,  lon: 31.4,  x: 66, y: 42 },
    'Ocean of Storms':         { lat: 18.4, lon: -57.4, x: 30, y: 38 },
    'Tycho Crater Highlands':  { lat: -43.3, lon: -11.2, x: 46, y: 80 },
    'Mare Serenitatis':        { lat: 28.0, lon: 17.5,  x: 58, y: 28 },
  };
  const PACKAGES = {
    'star-digital': { mode: 'star', name: 'Star Dedication — Digital Keepsake', price: 29 },
    'star-framed':  { mode: 'star', name: 'Star Dedication — Framed Print + Digital', price: 59 },
    'moon-digital': { mode: 'moon', name: 'Lunar Keepsake Acre — Digital Deed & Moon Map', price: 25 },
    'moon-framed':  { mode: 'moon', name: 'Lunar Keepsake Acre — Framed Print + Digital', price: 55 },
  };

  /* ---------- State ---------- */
  const state = { mode: 'star', starIdx: { }, moonPlot: 1, pkg: 'star-digital', regId: '' };
  Object.keys(STARS).forEach(c => state.starIdx[c] = 0);

  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const fName = $('#fName'), fOcc = $('#fOccasion'), fDate = $('#fDate'), fConst = $('#fConst'), fRegion = $('#fRegion'), fNote = $('#fNote');

  function newRegId() {
    const n = 1000 + Math.floor(Math.random() * 9000);
    state.regId = 'CR-2026-' + n;
  }

  function fmtDate(v) {
    if (!v) return '—';
    const [y, m, d] = v.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }
  const fmtLat = v => Math.abs(v).toFixed(1) + '° ' + (v >= 0 ? 'N' : 'S');
  const fmtLon = v => Math.abs(v).toFixed(1) + '° ' + (v >= 0 ? 'E' : 'W');

  function currentStar() { const c = fConst.value; return STARS[c][state.starIdx[c]]; }
  function currentMoon() {
    const r = MOON[fRegion.value];
    const k = state.moonPlot;
    const lat = r.lat + ((k * 37) % 9 - 4) * 0.11;
    const lon = r.lon + ((k * 53) % 9 - 4) * 0.13;
    return { region: fRegion.value, lat, lon, plot: 'Acre ' + String.fromCharCode(65 + (k % 26)) + '-' + (100 + k * 7), base: r };
  }

  /* ---------- Emblems ---------- */
  const starEmblem = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="#b8963e" stroke-width=".8"/><circle cx="32" cy="32" r="25.5" fill="none" stroke="#b8963e" stroke-width=".35" stroke-dasharray="1 2"/><path d="M32 11l4.7 12.2 13 .8-10 8.2 3.2 12.6L32 37.9l-10.9 6.9 3.2-12.6-10-8.2 13-.8z" fill="none" stroke="#a8852f" stroke-width="1.1" stroke-linejoin="round"/><circle cx="32" cy="32" r="1.6" fill="#a8852f"/></svg>';
  const moonEmblem = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="#b8963e" stroke-width=".8"/><circle cx="32" cy="32" r="25.5" fill="none" stroke="#b8963e" stroke-width=".35" stroke-dasharray="1 2"/><path d="M38 14a18 18 0 1 0 12 31A14.5 14.5 0 0 1 38 14z" fill="none" stroke="#a8852f" stroke-width="1.1" stroke-linejoin="round"/><circle cx="25" cy="30" r="2.2" fill="none" stroke="#a8852f" stroke-width=".8"/><circle cx="31" cy="40" r="1.5" fill="none" stroke="#a8852f" stroke-width=".8"/></svg>';

  /* ---------- QR-style visual (deterministic from Registry ID) ---------- */
  function qrSvg(seedStr) {
    let seed = 2166136261;
    for (const ch of seedStr) { seed ^= ch.charCodeAt(0); seed = Math.imul(seed, 16777619) >>> 0; }
    const rnd = () => { seed ^= seed << 13; seed >>>= 0; seed ^= seed >> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; };
    const N = 25, m = 3;
    const inFinder = (x, y) => (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);
    let rects = '';
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (inFinder(x, y)) continue;
      let on;
      if (x === 6 || y === 6) on = (x + y) % 2 === 0;
      else on = rnd() > 0.52;
      if (on) rects += '<rect x="' + (x * m) + '" y="' + (y * m) + '" width="' + m + '" height="' + m + '"/>';
    }
    const finder = (x, y) => '<rect x="' + (x * m) + '" y="' + (y * m) + '" width="' + (7 * m) + '" height="' + (7 * m) + '"/><rect x="' + ((x + 1) * m) + '" y="' + ((y + 1) * m) + '" width="' + (5 * m) + '" height="' + (5 * m) + '" fill="#fff"/><rect x="' + ((x + 2) * m) + '" y="' + ((y + 2) * m) + '" width="' + (3 * m) + '" height="' + (3 * m) + '"/>';
    return '<svg viewBox="0 0 ' + (N * m) + ' ' + (N * m) + '" shape-rendering="crispEdges" role="img" aria-label="QR code linking to the dedication page"><rect width="100%" height="100%" fill="#fff"/><g fill="#14110a">' + rects + finder(0, 0) + finder(N - 7, 0) + finder(0, N - 7) + '</g></svg>';
  }

  /* ---------- Package choices ---------- */
  function renderPkgChoice() {
    const wrap = $('#pkgChoice');
    wrap.innerHTML = Object.entries(PACKAGES).filter(([, p]) => p.mode === state.mode).map(([k, p]) =>
      '<button type="button" class="pkg-opt' + (state.pkg === k ? ' active' : '') + '" data-pkg="' + k + '"><span>' + esc(p.name.split(' — ')[1]) + '</span><b>$' + p.price + '</b></button>').join('');
  }

  /* ---------- Render certificate ---------- */
  function render() {
    const name = fName.value.trim() || 'Your Recipient';
    const note = fNote.value.trim();
    const isStar = state.mode === 'star';
    $('#certEmblem').innerHTML = isStar ? starEmblem : moonEmblem;
    $('#certTitle').textContent = isStar ? 'Certificate of Star Dedication' : 'Lunar Keepsake Deed';
    $('#certPresented').textContent = isStar ? 'This certifies that a star has been dedicated to' : 'This certifies that a symbolic lunar acre is dedicated to';
    $('#certName').textContent = name;
    $('#certNote').textContent = note ? '“' + note + '”' : '';
    $('#certOccasion').textContent = fOcc.value;
    $('#noteCount').textContent = fNote.value.length + '/140';

    let rows;
    if (isStar) {
      const c = fConst.value, s = currentStar();
      $('#certPlace').innerHTML = 'in the constellation of <strong>' + esc(c) + '</strong>';
      rows = [
        ['Star', s.n], ['Right Ascension', s.ra], ['Declination', s.dec],
        ['Magnitude', s.mag.toFixed(2)], ['Dedication Date', fmtDate(fDate.value)], ['Registry ID', state.regId],
      ];
      $('#assignLabel').textContent = 'Assigned Star';
      $('#assignVal').textContent = s.n + ' · ' + state.regId;
      $('#assignBtnText').textContent = 'Assign Another Star';
    } else {
      const mo = currentMoon();
      $('#certPlace').innerHTML = 'in the lunar region of <strong>' + esc(mo.region) + '</strong>';
      rows = [
        ['Plot', mo.plot], ['Latitude', fmtLat(mo.lat)], ['Longitude', fmtLon(mo.lon)],
        ['Region', mo.region], ['Dedication Date', fmtDate(fDate.value)], ['Registry ID', state.regId],
      ];
      $('#assignLabel').textContent = 'Assigned Lunar Acre';
      $('#assignVal').textContent = mo.plot + ' · ' + state.regId;
      $('#assignBtnText').textContent = 'Assign Another Acre';
    }
    $('#certData').innerHTML = rows.map(([k, v]) => '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>').join('');
    $('#certQr').innerHTML = qrSvg(state.regId + name);
  }

  /* ---------- Dedication page (QR modal) ---------- */
  function starField(seedStr, count) {
    let seed = 7; for (const ch of seedStr) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    let out = '';
    for (let i = 0; i < count; i++) {
      const x = 4 + rnd() * 92, y = 4 + rnd() * 92, r = 0.25 + rnd() * 0.55;
      if (Math.hypot(x - 50, y - 50) > 47) continue;
      out += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(2) + '" fill="#dfe6ff" opacity="' + (0.3 + rnd() * 0.6).toFixed(2) + '"/>';
    }
    return out;
  }

  function skyPlot() {
    const c = fConst.value, stars = STARS[c], hi = state.starIdx[c];
    let lines = LINES[c].map(([a, b]) => '<line x1="' + stars[a].x + '" y1="' + stars[a].y + '" x2="' + stars[b].x + '" y2="' + stars[b].y + '" stroke="#e5c158" stroke-opacity=".38" stroke-width=".45"/>').join('');
    let pts = stars.map((s, i) => {
      if (i === hi) return '';
      const r = Math.max(0.7, 1.9 - s.mag * 0.28);
      return '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + r.toFixed(2) + '" fill="#f6efe0"/><text x="' + s.x + '" y="' + (s.y + 4.2) + '" font-size="2.6" fill="#9aa0b4" text-anchor="middle" font-family="Inter,sans-serif">' + esc(s.n) + '</text>';
    }).join('');
    const h = stars[hi];
    const glow = '<g><circle cx="' + h.x + '" cy="' + h.y + '" r="7" fill="url(#hg)"/><circle cx="' + h.x + '" cy="' + h.y + '" r="4.6" fill="none" stroke="#e5c158" stroke-width=".4" stroke-dasharray="1 1.2"/><path d="M' + h.x + ' ' + (h.y - 3.2) + 'v6.4M' + (h.x - 3.2) + ' ' + h.y + 'h6.4" stroke="#f1d98a" stroke-width=".35" stroke-opacity=".8"/><circle cx="' + h.x + '" cy="' + h.y + '" r="1.9" fill="#f1d98a"/><text x="' + h.x + '" y="' + (h.y - 6) + '" font-size="3.2" fill="#e5c158" text-anchor="middle" font-family="Cinzel,serif" letter-spacing=".2">' + esc(h.n) + '</text></g>';
    return '<svg class="sky" viewBox="0 0 100 100" role="img" aria-label="Sky map of ' + esc(c) + ' with ' + esc(h.n) + ' highlighted">' +
      '<defs><radialGradient id="skybg" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#14224d"/><stop offset="1" stop-color="#040714"/></radialGradient>' +
      '<radialGradient id="hg"><stop offset="0" stop-color="#e5c158" stop-opacity=".75"/><stop offset="1" stop-color="#e5c158" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="skyc"><circle cx="50" cy="50" r="49"/></clipPath></defs>' +
      '<circle cx="50" cy="50" r="49" fill="url(#skybg)"/>' +
      '<g clip-path="url(#skyc)">' + starField(c, 150) + lines + pts + glow + '</g>' +
      '<text x="50" y="95" font-size="3" fill="#e5c158" fill-opacity=".7" text-anchor="middle" font-family="Cinzel,serif" letter-spacing=".6">' + esc(c.toUpperCase()) + '</text>' +
    '</svg>';
  }

  function moonPlot() {
    const mo = currentMoon(), b = mo.base;
    const maria = '<ellipse cx="60" cy="27" rx="9" ry="8" /><ellipse cx="67" cy="42" rx="12" ry="11"/><ellipse cx="55" cy="40" rx="6" ry="5"/><ellipse cx="30" cy="38" rx="17" ry="22"/><ellipse cx="40" cy="22" rx="9" ry="6"/><ellipse cx="72" cy="56" rx="6" ry="5"/><ellipse cx="22" cy="60" rx="5" ry="6"/>';
    const craters = [[46,80,3.2],[36,68,2],[60,70,2.4],[74,30,1.6],[20,30,1.8],[50,55,1.4],[66,66,1.5],[30,80,1.6]];
    const px = b.x + (mo.lon - b.lon) * 0.6, py = b.y - (mo.lat - b.lat) * 0.6;
    return '<svg class="sky" viewBox="0 0 100 100" role="img" aria-label="Moon map with ' + esc(mo.region) + ' highlighted">' +
      '<defs><radialGradient id="moonbg" cx="38%" cy="35%" r="70%"><stop offset="0" stop-color="#ece7da"/><stop offset=".7" stop-color="#bdb7a8"/><stop offset="1" stop-color="#6f6b62"/></radialGradient>' +
      '<radialGradient id="mg"><stop offset="0" stop-color="#e5c158" stop-opacity=".9"/><stop offset="1" stop-color="#e5c158" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="mc"><circle cx="50" cy="50" r="44"/></clipPath></defs>' +
      '<circle cx="50" cy="50" r="49" fill="#040714"/>' + starField('moon', 60) +
      '<circle cx="50" cy="50" r="44" fill="url(#moonbg)"/>' +
      '<g clip-path="url(#mc)" fill="#7d7a73" fill-opacity=".55">' + maria + '</g>' +
      '<g clip-path="url(#mc)" fill="none" stroke="#8b877d" stroke-width=".4" stroke-opacity=".7">' + craters.map(([x,y,r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>').join('') + '</g>' +
      '<g><circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="8" fill="url(#mg)"/><circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4.5" fill="none" stroke="#e5c158" stroke-width=".6"/><circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="1.1" fill="#fff4c8"/></g>' +
      '<circle cx="50" cy="50" r="44" fill="none" stroke="#e5c158" stroke-opacity=".35" stroke-width=".4"/>' +
    '</svg>';
  }

  function renderDedication() {
    const name = fName.value.trim() || 'Your Recipient';
    const note = fNote.value.trim();
    const isStar = state.mode === 'star';
    let place, coords;
    if (isStar) {
      const s = currentStar();
      place = s.n + ' · Constellation ' + fConst.value;
      coords = [['Right Asc.', s.ra], ['Declination', s.dec], ['Magnitude', s.mag.toFixed(2)]];
    } else {
      const mo = currentMoon();
      place = mo.plot + ' · ' + mo.region;
      coords = [['Latitude', fmtLat(mo.lat)], ['Longitude', fmtLon(mo.lon)], ['Plot', mo.plot]];
    }
    $('#dedPage').innerHTML =
      '<p class="ded-brand">Celestial Registry</p>' +
      '<p class="ded-for">' + (isStar ? 'A star dedicated to' : 'A lunar acre dedicated to') + '</p>' +
      '<p class="ded-name">' + esc(name) + '</p>' +
      '<p class="ded-place">' + esc(place) + '</p>' +
      (isStar ? skyPlot() : moonPlot()) +
      '<dl class="ded-coords">' + coords.map(([k, v]) => '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>').join('') + '</dl>' +
      (note ? '<p class="ded-msg">“' + esc(note) + '”</p>' : '') +
      '<p class="ded-date">' + esc(fOcc.value) + ' · ' + esc(fmtDate(fDate.value)) + '</p>' +
      '<p class="ded-id">' + esc(state.regId) + '</p>' +
      '<p class="ded-foot">Recorded in the Celestial Registry Private Catalog</p>';
  }

  /* ---------- Checkout ---------- */
  function renderCheckout() {
    const p = PACKAGES[state.pkg];
    const name = fName.value.trim() || 'Your Recipient';
    const detail = state.mode === 'star' ? currentStar().n + ' · ' + fConst.value : currentMoon().plot + ' · ' + fRegion.value;
    $('#coSummary').innerHTML =
      '<div class="co-row"><span>Package</span><b>' + esc(p.name) + '</b></div>' +
      '<div class="co-row"><span>Dedicated to</span><b>' + esc(name) + '</b></div>' +
      '<div class="co-row"><span>' + (state.mode === 'star' ? 'Star' : 'Lunar acre') + '</span><b>' + esc(detail) + '</b></div>' +
      '<div class="co-row"><span>Registry ID</span><b>' + esc(state.regId) + '</b></div>' +
      '<div class="co-row total"><span>Total</span><b>$' + p.price + '.00</b></div>';
    const d = $('#coDemo'); d.textContent = 'Demo preview — no real payment is connected yet.'; d.classList.remove('ok');
  }

  /* ---------- Mode ---------- */
  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.switch-btn').forEach(b => {
      const on = b.dataset.mode === mode; b.classList.toggle('active', on); b.setAttribute('aria-selected', on);
    });
    $('#constWrap').classList.toggle('hidden', mode !== 'star');
    $('#regionWrap').classList.toggle('hidden', mode !== 'moon');
    if (PACKAGES[state.pkg].mode !== mode) state.pkg = mode === 'star' ? 'star-digital' : 'moon-digital';
    newRegId();
    renderPkgChoice();
    render();
  }

  /* ---------- Events ---------- */
  document.querySelectorAll('.switch-btn').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  [fName, fOcc, fDate, fNote].forEach(el => el.addEventListener('input', render));
  fConst.addEventListener('change', () => { newRegId(); render(); });
  fRegion.addEventListener('change', () => { newRegId(); render(); });
  $('#assignBtn').addEventListener('click', () => {
    if (state.mode === 'star') { const c = fConst.value; state.starIdx[c] = (state.starIdx[c] + 1) % STARS[c].length; }
    else state.moonPlot++;
    newRegId(); render();
  });
  $('#pkgChoice').addEventListener('click', e => {
    const b = e.target.closest('[data-pkg]'); if (!b) return;
    state.pkg = b.dataset.pkg; renderPkgChoice();
  });
  document.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.pick;
    if (PACKAGES[k].mode !== state.mode) setMode(PACKAGES[k].mode);
    state.pkg = k; renderPkgChoice();
    $('#builder').scrollIntoView({ behavior: 'smooth' });
  }));

  /* Modals */
  let lastFocus = null;
  function openModal(m) { lastFocus = document.activeElement; m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); document.body.classList.add('locked'); m.querySelector('.modal-close').focus(); }
  function closeModals() { document.querySelectorAll('.modal.open').forEach(m => { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); }); document.body.classList.remove('locked'); if (lastFocus) lastFocus.focus(); }
  $('#qrBtn').addEventListener('click', () => { renderDedication(); openModal($('#qrModal')); });
  $('#checkoutBtn').addEventListener('click', () => { renderCheckout(); openModal($('#coModal')); });
  $('#coPay').addEventListener('click', () => { const d = $('#coDemo'); d.textContent = 'This is a demo preview — no payment was taken and no real checkout is connected yet.'; d.classList.add('ok'); });
  document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModals));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModals(); });

  /* ---------- Starfield canvas ---------- */
  const canvas = $('#starfield'), ctx = canvas.getContext('2d');
  let stars = [], W = 0, H = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function sizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(220, (W * H) / 5500));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.1 + 0.25,
      a: Math.random() * 0.6 + 0.2, s: Math.random() * 0.015 + 0.004, p: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.12,
    }));
  }
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    for (const st of stars) {
      const tw = reduce ? st.a : st.a * (0.6 + 0.4 * Math.sin(t * st.s + st.p));
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = st.gold ? 'rgba(229,193,88,' + tw.toFixed(3) + ')' : 'rgba(226,232,255,' + tw.toFixed(3) + ')';
      ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  sizeCanvas(); draw(0);
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { sizeCanvas(); if (reduce) draw(0); }, 150); });

  /* ---------- Init ---------- */
  newRegId();
  renderPkgChoice();
  render();
})();
