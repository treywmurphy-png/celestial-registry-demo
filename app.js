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
  // Real binary / double star systems (J2000 coordinates of the primary)
  const BINARIES = [
    { n: 'Albireo AB',      c: 'Cygnus',          ra: '19h 30m 43.3s', dec: '+27° 57′ 35″', a: 'Albireo A', b: 'Albireo B', sep: '34″' },
    { n: 'Mizar & Alcor',   c: 'Ursa Major',      ra: '13h 23m 55.5s', dec: '+54° 55′ 31″', a: 'Mizar',     b: 'Alcor',     sep: '12′' },
    { n: 'Castor AB',       c: 'Gemini',          ra: '07h 34m 36.0s', dec: '+31° 53′ 18″', a: 'Castor A',  b: 'Castor B',  sep: '5″' },
    { n: 'Cor Caroli AB',   c: 'Canes Venatici',  ra: '12h 56m 01.7s', dec: '+38° 19′ 06″', a: 'Cor Caroli A', b: 'Cor Caroli B', sep: '19″' },
    { n: 'Gamma Arietis',   c: 'Aries',           ra: '01h 53m 31.8s', dec: '+19° 17′ 37″', a: 'γ¹ Arietis', b: 'γ² Arietis', sep: '8″' },
  ];
  // Real open clusters / sky sectors (J2000 center coordinates)
  const SECTORS = [
    { n: 'Pleiades (M45) · Taurus',            short: 'Pleiades (M45)',        c: 'Taurus',          ra: '03h 47m 24s', dec: '+24° 07′ 00″' },
    { n: 'Hyades · Taurus',                    short: 'Hyades',                c: 'Taurus',          ra: '04h 27m 00s', dec: '+15° 52′ 00″' },
    { n: 'Beehive Cluster (M44) · Cancer',     short: 'Beehive Cluster (M44)', c: 'Cancer',          ra: '08h 40m 24s', dec: '+19° 40′ 00″' },
    { n: 'Coma Star Cluster · Coma Berenices', short: 'Coma Star Cluster',     c: 'Coma Berenices',  ra: '12h 25m 06s', dec: '+25° 51′ 00″' },
    { n: 'Alpha Persei Cluster · Perseus',     short: 'Alpha Persei Cluster',  c: 'Perseus',         ra: '03h 24m 19s', dec: '+49° 51′ 40″' },
  ];
  const PACKAGES = {
    'star-digital': { mode: 'star', name: 'Single Star — Digital Keepsake', price: 29, pay: 'https://buy.stripe.com/00w5kFgI02LJ0ko44Y5J601' },
    'star-framed':  { mode: 'star', name: 'Single Star — Framed Print + Digital', price: 59, pay: 'https://buy.stripe.com/aFa14pfDWaeb5EIbxq5J602' },
    'couple-digital': { mode: 'couple', name: 'Couples Binary Star — Digital Keepsake', price: 49, pay: 'https://buy.stripe.com/cNi9AV3Ve8637MQ30U5J603' },
    'couple-framed':  { mode: 'couple', name: 'Couples Binary Star — Framed Print + Digital', price: 89, pay: 'https://buy.stripe.com/5kQ6oJfDWdqnd7adFy5J604' },
    'custom-digital': { mode: 'custom', name: 'Custom Constellation — Digital Keepsake', price: 79, pay: 'https://buy.stripe.com/00w6oJajC3PN3wA7ha5J605' },
    'custom-framed':  { mode: 'custom', name: 'Custom Constellation — Framed Print + Digital', price: 129, pay: 'https://buy.stripe.com/dRm28tfDWbifaZ2fNG5J606' },
    'moon-digital': { mode: 'moon', name: 'Lunar Keepsake Acre — Digital Deed & Moon Map', price: 25, pay: 'https://buy.stripe.com/9B628t1N60DB8QUfNG5J607' },
    'moon-framed':  { mode: 'moon', name: 'Lunar Keepsake Acre — Framed Print + Digital', price: 55, pay: 'https://buy.stripe.com/9B6dRbcrK863aZ2dFy5J608' },
  };

  /* ---------- State ---------- */
  const state = { mode: 'star', starIdx: { }, moonPlot: 1, binIdx: 0, secIdx: 0, shapeIdx: 0, pkg: 'star-digital', regId: '' };
  Object.keys(STARS).forEach(c => state.starIdx[c] = 0);

  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const fName = $('#fName'), fOcc = $('#fOccasion'), fDate = $('#fDate'), fConst = $('#fConst'), fRegion = $('#fRegion'), fNote = $('#fNote');
  const fFirst = $('#fFirst'), fSecond = $('#fSecond'), fCName = $('#fCName'), fBinary = $('#fBinary'), fSector = $('#fSector');
  const starNameInputs = Array.from(document.querySelectorAll('.star-name'));

  function coupleNames() {
    const a = fFirst.value.trim() || 'First Name', b = fSecond.value.trim() || 'Second Name';
    return { a, b, full: a + ' & ' + b };
  }
  function customStarNames() { return starNameInputs.map(i => i.value.trim()); }
  function recipientLabel() {
    if (state.mode === 'couple') return coupleNames().full;
    if (state.mode === 'custom') return fCName.value.trim() || 'Your Constellation';
    return fName.value.trim() || 'Your Recipient';
  }
  // Mini-constellation shapes: 5 points in a 0-100 box
  const SHAPES = [
    [[16, 66], [32, 34], [52, 52], [70, 24], [86, 60]],
    [[14, 40], [34, 66], [52, 30], [72, 64], [88, 36]],
    [[18, 28], [30, 70], [52, 46], [72, 72], [84, 30]],
  ];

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

  const coupleEmblem = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="#b8963e" stroke-width=".8"/><circle cx="32" cy="32" r="25.5" fill="none" stroke="#b8963e" stroke-width=".35" stroke-dasharray="1 2"/><ellipse cx="32" cy="32" rx="21" ry="10" fill="none" stroke="#a8852f" stroke-width=".6" stroke-dasharray="1.5 1.8" transform="rotate(-22 32 32)"/><path d="M24 40l2.2-5.8 6.2-.4-4.7-3.9 1.5-6-5.2 3.3-5.2-3.3 1.5 6-4.7 3.9 6.2.4z" fill="#a8852f"/><path d="M43 31l1.6-4.2 4.5-.3-3.4-2.8 1.1-4.4-3.8 2.4-3.8-2.4 1.1 4.4-3.4 2.8 4.5.3z" fill="none" stroke="#a8852f" stroke-width="1" stroke-linejoin="round"/></svg>';
  const customEmblem = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="#b8963e" stroke-width=".8"/><circle cx="32" cy="32" r="25.5" fill="none" stroke="#b8963e" stroke-width=".35" stroke-dasharray="1 2"/><path d="M17 41l7-15 10 6 8-14 7 17" fill="none" stroke="#a8852f" stroke-width=".8"/><circle cx="17" cy="41" r="2.2" fill="#a8852f"/><circle cx="24" cy="26" r="2.6" fill="#a8852f"/><circle cx="34" cy="32" r="2" fill="#a8852f"/><circle cx="42" cy="18" r="2.4" fill="#a8852f"/><circle cx="49" cy="35" r="2" fill="#a8852f"/></svg>';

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
    const mode = state.mode;
    const name = recipientLabel();
    const note = fNote.value.trim();
    const emblems = { star: starEmblem, moon: moonEmblem, couple: coupleEmblem, custom: customEmblem };
    const titles = { star: 'Certificate of Star Dedication', moon: 'Lunar Keepsake Deed', couple: 'Couples Binary Star Certificate', custom: 'Custom Constellation Certificate' };
    const presented = {
      star: 'This certifies that a star has been dedicated to',
      moon: 'This certifies that a symbolic lunar acre is dedicated to',
      couple: 'This certifies that a binary star pair has been dedicated to',
      custom: 'This certifies that a constellation has been named',
    };
    $('#certEmblem').innerHTML = emblems[mode];
    $('#certTitle').textContent = titles[mode];
    $('#certPresented').textContent = presented[mode];
    const nameEl = $('#certName');
    if (mode === 'couple') {
      const cn = coupleNames();
      nameEl.innerHTML = esc(cn.a) + ' <span class="amp">&amp;</span> ' + esc(cn.b);
    } else {
      nameEl.textContent = name;
    }
    nameEl.classList.toggle('cert-name-long', mode === 'couple' || mode === 'custom');
    $('#certNote').textContent = note ? '“' + note + '”' : '';
    $('#certOccasion').textContent = fOcc.value;
    $('#noteCount').textContent = fNote.value.length + '/140';

    const diagram = $('#certDiagram'), starList = $('#certStars');
    diagram.classList.toggle('hidden', mode !== 'custom');
    starList.classList.toggle('hidden', mode !== 'custom');

    let rows;
    if (mode === 'star') {
      const c = fConst.value, s = currentStar();
      $('#certPlace').innerHTML = 'in the constellation of <strong>' + esc(c) + '</strong>';
      rows = [
        ['Star', s.n], ['Right Ascension', s.ra], ['Declination', s.dec],
        ['Magnitude', s.mag.toFixed(2)], ['Dedication Date', fmtDate(fDate.value)], ['Registry ID', state.regId],
      ];
      $('#assignLabel').textContent = 'Assigned Star';
      $('#assignVal').textContent = s.n + ' · ' + state.regId;
      $('#assignBtnText').textContent = 'Assign Another Star';
    } else if (mode === 'couple') {
      const b = BINARIES[state.binIdx];
      $('#certPlace').innerHTML = 'the binary star <strong>' + esc(b.n) + '</strong> in ' + esc(b.c);
      rows = [
        ['Binary System', b.n], ['Constellation', b.c], ['Right Ascension', b.ra],
        ['Declination', b.dec], ['Dedication Date', fmtDate(fDate.value)], ['Registry ID', state.regId],
      ];
      $('#assignLabel').textContent = 'Assigned Binary Pair';
      $('#assignVal').textContent = b.n + ' · ' + state.regId;
      $('#assignBtnText').textContent = 'Assign Another Pair';
      if (fBinary.value !== b.n) fBinary.value = b.n;
    } else if (mode === 'custom') {
      const sec = SECTORS[state.secIdx];
      const names = customStarNames();
      $('#certPlace').innerHTML = 'charted in the <strong>' + esc(sec.short) + '</strong> sector of ' + esc(sec.c);
      diagram.innerHTML = constellationSvg(names, { dark: false });
      const shown = names.map((n, i) => n || 'Star ' + (i + 1));
      starList.innerHTML = shown.map((n, i) => '<li><span>' + (i + 1) + '</span>' + esc(n) + '</li>').join('');
      rows = [
        ['Sky Sector', sec.short], ['Constellation', sec.c], ['Center R.A.', sec.ra],
        ['Center Dec.', sec.dec], ['Dedication Date', fmtDate(fDate.value)], ['Registry ID', state.regId],
      ];
      $('#assignLabel').textContent = 'Assigned Sky Sector';
      $('#assignVal').textContent = sec.short + ' · ' + state.regId;
      $('#assignBtnText').textContent = 'Assign Another Sector';
      if (fSector.value !== sec.n) fSector.value = sec.n;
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

  /* ---------- Custom constellation diagram ---------- */
  function constellationSvg(names, opts) {
    const dark = opts.dark;
    const pts = SHAPES[state.shapeIdx % SHAPES.length];
    const lineCol = dark ? '#e5c158' : '#b8963e';
    const starCol = dark ? '#f1d98a' : '#a8852f';
    const labelCol = dark ? '#f6efe0' : '#3d3522';
    let lines = '';
    for (let i = 0; i < pts.length - 1; i++) {
      lines += '<line x1="' + pts[i][0] + '" y1="' + (pts[i][1] * 0.72) + '" x2="' + pts[i + 1][0] + '" y2="' + (pts[i + 1][1] * 0.72) + '" stroke="' + lineCol + '" stroke-opacity="' + (dark ? '.55' : '.7') + '" stroke-width="' + (dark ? '.45' : '.5') + '"/>';
    }
    let stars = pts.map((p, i) => {
      const x = p[0], y = p[1] * 0.72;
      const label = names[i] !== undefined && names[i] !== '' ? names[i] : 'Star ' + (i + 1);
      const r = [2.2, 2.7, 2.1, 2.5, 2.2][i];
      const above = y > 36;
      const ly = above ? y - 5 : y + 7.2;
      const glow = dark ? '<circle cx="' + x + '" cy="' + y + '" r="6.5" fill="url(#cg)"/>' : '<circle cx="' + x + '" cy="' + y + '" r="4.6" fill="#b8963e" fill-opacity=".14"/>';
      return '<g>' + glow + '<path d="M' + x + ' ' + (y - r * 1.9) + 'v' + (r * 3.8) + 'M' + (x - r * 1.9) + ' ' + y + 'h' + (r * 3.8) + '" stroke="' + starCol + '" stroke-width=".3" stroke-opacity=".75"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + starCol + '"/>' +
        '<text x="' + x + '" y="' + ly + '" font-size="' + (dark ? 3.6 : 4) + '" fill="' + labelCol + '" text-anchor="middle" font-family="' + (dark ? 'Inter,sans-serif' : 'Cormorant Garamond,serif') + '" font-style="' + (dark ? 'normal' : 'italic') + '">' + esc(label) + '</text></g>';
    }).join('');
    if (dark) {
      return '<svg class="sky" viewBox="0 0 100 100" role="img" aria-label="Custom constellation with named stars">' +
        '<defs><radialGradient id="skybg2" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#14224d"/><stop offset="1" stop-color="#040714"/></radialGradient>' +
        '<radialGradient id="cg"><stop offset="0" stop-color="#e5c158" stop-opacity=".7"/><stop offset="1" stop-color="#e5c158" stop-opacity="0"/></radialGradient>' +
        '<clipPath id="skyc2"><circle cx="50" cy="50" r="49"/></clipPath></defs>' +
        '<circle cx="50" cy="50" r="49" fill="url(#skybg2)"/>' +
        '<g clip-path="url(#skyc2)">' + starField('custom' + state.secIdx, 170) + '<g transform="translate(0 14)">' + lines + stars + '</g></g>' +
        '<text x="50" y="95" font-size="3" fill="#e5c158" fill-opacity=".75" text-anchor="middle" font-family="Cinzel,serif" letter-spacing=".5">' + esc(SECTORS[state.secIdx].short.toUpperCase()) + '</text>' +
      '</svg>';
    }
    return '<svg viewBox="0 0 100 66" role="img" aria-label="Custom constellation diagram">' + lines + stars + '</svg>';
  }

  /* ---------- Binary pair sky map ---------- */
  function binaryPlot() {
    const b = BINARIES[state.binIdx], cn = coupleNames();
    const wide = b.n === 'Mizar & Alcor';
    const ax = wide ? 40 : 43, ay = wide ? 56 : 55, bx = wide ? 62 : 57, by = wide ? 40 : 45;
    const mx = (ax + bx) / 2, my = (ay + by) / 2;
    const rx = Math.hypot(bx - ax, by - ay) / 2 + 5;
    return '<svg class="sky" viewBox="0 0 100 100" role="img" aria-label="Sky map of ' + esc(b.n) + ' with the twin stars highlighted">' +
      '<defs><radialGradient id="skybg3" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#14224d"/><stop offset="1" stop-color="#040714"/></radialGradient>' +
      '<radialGradient id="bg1"><stop offset="0" stop-color="#e5c158" stop-opacity=".8"/><stop offset="1" stop-color="#e5c158" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="bg2"><stop offset="0" stop-color="#bcd0ff" stop-opacity=".75"/><stop offset="1" stop-color="#bcd0ff" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="skyc3"><circle cx="50" cy="50" r="49"/></clipPath></defs>' +
      '<circle cx="50" cy="50" r="49" fill="url(#skybg3)"/>' +
      '<g clip-path="url(#skyc3)">' + starField(b.n, 160) +
        '<g transform="rotate(-24 ' + mx + ' ' + my + ')"><ellipse cx="' + mx + '" cy="' + my + '" rx="' + (rx + 6) + '" ry="' + (rx * 0.62) + '" fill="none" stroke="#e5c158" stroke-opacity=".45" stroke-width=".4" stroke-dasharray="1.4 1.6"/></g>' +
        '<line x1="' + ax + '" y1="' + ay + '" x2="' + bx + '" y2="' + by + '" stroke="#e5c158" stroke-opacity=".6" stroke-width=".4"/>' +
        '<g><circle cx="' + ax + '" cy="' + ay + '" r="9" fill="url(#bg1)"/><circle cx="' + ax + '" cy="' + ay + '" r="2.8" fill="#f1d98a"/><path d="M' + ax + ' ' + (ay - 5.5) + 'v11M' + (ax - 5.5) + ' ' + ay + 'h11" stroke="#f1d98a" stroke-width=".3" stroke-opacity=".7"/>' +
          '<text x="' + ax + '" y="' + (ay + 11) + '" font-size="4" fill="#f6efe0" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic">' + esc(cn.a) + '</text>' +
          '<text x="' + ax + '" y="' + (ay + 15) + '" font-size="2.6" fill="#9aa0b4" text-anchor="middle" font-family="Inter,sans-serif">' + esc(b.a) + '</text></g>' +
        '<g><circle cx="' + bx + '" cy="' + by + '" r="7.5" fill="url(#bg2)"/><circle cx="' + bx + '" cy="' + by + '" r="2.2" fill="#dfe8ff"/><path d="M' + bx + ' ' + (by - 4.5) + 'v9M' + (bx - 4.5) + ' ' + by + 'h9" stroke="#dfe8ff" stroke-width=".3" stroke-opacity=".7"/>' +
          '<text x="' + bx + '" y="' + (by - 8) + '" font-size="4" fill="#f6efe0" text-anchor="middle" font-family="Cormorant Garamond,serif" font-style="italic">' + esc(cn.b) + '</text>' +
          '<text x="' + bx + '" y="' + (by - 12) + '" font-size="2.6" fill="#9aa0b4" text-anchor="middle" font-family="Inter,sans-serif">' + esc(b.b) + '</text></g>' +
      '</g>' +
      '<text x="50" y="95" font-size="3" fill="#e5c158" fill-opacity=".75" text-anchor="middle" font-family="Cinzel,serif" letter-spacing=".5">' + esc(b.n.toUpperCase() + ' · ' + b.c.toUpperCase()) + '</text>' +
    '</svg>';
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
    const mode = state.mode;
    const note = fNote.value.trim();
    let place, coords, lead, map, heading = recipientLabel();
    if (mode === 'star') {
      const st = currentStar();
      lead = 'A star dedicated to';
      place = st.n + ' · Constellation ' + fConst.value;
      coords = [['Right Asc.', st.ra], ['Declination', st.dec], ['Magnitude', st.mag.toFixed(2)]];
      map = skyPlot();
    } else if (mode === 'couple') {
      const b = BINARIES[state.binIdx];
      lead = 'A binary star pair dedicated to';
      place = b.n + ' · Constellation ' + b.c;
      coords = [['Right Asc.', b.ra], ['Declination', b.dec], ['Separation', b.sep]];
      map = binaryPlot();
    } else if (mode === 'custom') {
      const sec = SECTORS[state.secIdx];
      lead = 'A constellation named';
      place = 'Charted in ' + sec.short + ' · ' + sec.c;
      coords = [['Center R.A.', sec.ra], ['Center Dec.', sec.dec], ['Stars', String(customStarNames().filter(Boolean).length || 5)]];
      map = constellationSvg(customStarNames(), { dark: true });
    } else {
      const mo = currentMoon();
      lead = 'A lunar acre dedicated to';
      place = mo.plot + ' · ' + mo.region;
      coords = [['Latitude', fmtLat(mo.lat)], ['Longitude', fmtLon(mo.lon)], ['Plot', mo.plot]];
      map = moonPlot();
    }
    $('#dedPage').innerHTML =
      '<p class="ded-brand">Celestial Registry</p>' +
      '<p class="ded-for">' + lead + '</p>' +
      '<p class="ded-name">' + esc(heading) + '</p>' +
      '<p class="ded-place">' + esc(place) + '</p>' +
      map +
      '<dl class="ded-coords">' + coords.map(([k, v]) => '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>').join('') + '</dl>' +
      (note ? '<p class="ded-msg">“' + esc(note) + '”</p>' : '') +
      '<p class="ded-date">' + esc(fOcc.value) + ' · ' + esc(fmtDate(fDate.value)) + '</p>' +
      '<p class="ded-id">' + esc(state.regId) + '</p>' +
      '<p class="ded-foot">Recorded in the Celestial Registry Private Catalog</p>';
  }

  /* ---------- Checkout ---------- */
  function renderCheckout() {
    const p = PACKAGES[state.pkg];
    const name = recipientLabel();
    const detailMap = {
      star: () => currentStar().n + ' · ' + fConst.value,
      couple: () => BINARIES[state.binIdx].n + ' · ' + BINARIES[state.binIdx].c,
      custom: () => SECTORS[state.secIdx].short + ' · ' + SECTORS[state.secIdx].c,
      moon: () => currentMoon().plot + ' · ' + fRegion.value,
    };
    const labelMap = { star: 'Star', couple: 'Binary pair', custom: 'Sky sector', moon: 'Lunar acre' };
    const detail = detailMap[state.mode]();
    $('#coSummary').innerHTML =
      '<div class="co-row"><span>Package</span><b>' + esc(p.name) + '</b></div>' +
      '<div class="co-row"><span>' + (state.mode === 'custom' ? 'Constellation' : 'Dedicated to') + '</span><b>' + esc(name) + '</b></div>' +
      '<div class="co-row"><span>' + labelMap[state.mode] + '</span><b>' + esc(detail) + '</b></div>' +
      '<div class="co-row"><span>Registry ID</span><b>' + esc(state.regId) + '</b></div>' +
      '<div class="co-row total"><span>Total</span><b>$' + p.price + '.00</b></div>';
  }

  /* ---------- Mode ---------- */
  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.switch-btn').forEach(b => {
      const on = b.dataset.mode === mode; b.classList.toggle('active', on); b.setAttribute('aria-selected', on);
    });
    $('#constWrap').classList.toggle('hidden', mode !== 'star');
    $('#regionWrap').classList.toggle('hidden', mode !== 'moon');
    $('#binaryWrap').classList.toggle('hidden', mode !== 'couple');
    $('#sectorWrap').classList.toggle('hidden', mode !== 'custom');
    $('#nameWrap').classList.toggle('hidden', mode === 'couple' || mode === 'custom');
    $('#coupleWrap').classList.toggle('hidden', mode !== 'couple');
    $('#customWrap').classList.toggle('hidden', mode !== 'custom');
    if (PACKAGES[state.pkg].mode !== mode) state.pkg = mode + '-digital';
    newRegId();
    renderPkgChoice();
    render();
  }

  /* ---------- Events ---------- */
  document.querySelectorAll('.switch-btn').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  [fName, fFirst, fSecond, fCName, fOcc, fDate, fNote, ...starNameInputs].forEach(el => el.addEventListener('input', render));
  fBinary.addEventListener('change', () => { state.binIdx = Math.max(0, BINARIES.findIndex(b => b.n === fBinary.value)); newRegId(); render(); });
  fSector.addEventListener('change', () => { state.secIdx = Math.max(0, SECTORS.findIndex(b => b.n === fSector.value)); newRegId(); render(); });
  fConst.addEventListener('change', () => { newRegId(); render(); });
  fRegion.addEventListener('change', () => { newRegId(); render(); });
  $('#assignBtn').addEventListener('click', () => {
    if (state.mode === 'star') { const c = fConst.value; state.starIdx[c] = (state.starIdx[c] + 1) % STARS[c].length; }
    else if (state.mode === 'couple') state.binIdx = (state.binIdx + 1) % BINARIES.length;
    else if (state.mode === 'custom') { state.secIdx = (state.secIdx + 1) % SECTORS.length; state.shapeIdx = (state.shapeIdx + 1) % SHAPES.length; }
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
  $('#coPay').addEventListener('click', () => { const url = PACKAGES[state.pkg] && PACKAGES[state.pkg].pay; if (url) window.location.href = url; });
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
