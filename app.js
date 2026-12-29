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
    { n: 'Albireo AB',      c: 'Cygnus',          ra: '19h 30m 43.3s', dec: '+27° 57′ 35″', a: 'Albireo A', b: 'Albireo B', sep: '34″', raH: 19.5120, decD: 27.9597, code: 'ALBIREO' },
    { n: 'Mizar & Alcor',   c: 'Ursa Major',      ra: '13h 23m 55.5s', dec: '+54° 55′ 31″', a: 'Mizar',     b: 'Alcor',     sep: '12′', raH: 13.3987, decD: 54.9254, code: 'MIZAR' },
    { n: 'Castor AB',       c: 'Gemini',          ra: '07h 34m 36.0s', dec: '+31° 53′ 18″', a: 'Castor A',  b: 'Castor B',  sep: '5″', raH: 7.5767, decD: 31.8883, code: 'CASTOR' },
    { n: 'Cor Caroli AB',   c: 'Canes Venatici',  ra: '12h 56m 01.7s', dec: '+38° 19′ 06″', a: 'Cor Caroli A', b: 'Cor Caroli B', sep: '19″', raH: 12.9338, decD: 38.3184, code: 'CORCAROLI' },
    { n: 'Gamma Arietis',   c: 'Aries',           ra: '01h 53m 31.8s', dec: '+19° 17′ 37″', a: 'γ¹ Arietis', b: 'γ² Arietis', sep: '8″', raH: 1.8922, decD: 19.2936, code: 'GAMMAARIETIS' },
  ];
  // Real open clusters / sky sectors (J2000 center coordinates)
  const SECTORS = [
    { n: 'Pleiades (M45) · Taurus',            short: 'Pleiades (M45)',        c: 'Taurus',          ra: '03h 47m 24s', dec: '+24° 07′ 00″', raH: 3.7900, decD: 24.1167, code: 'PLEIADES' },
    { n: 'Hyades · Taurus',                    short: 'Hyades',                c: 'Taurus',          ra: '04h 27m 00s', dec: '+15° 52′ 00″', raH: 4.4500, decD: 15.8667, code: 'HYADES' },
    { n: 'Beehive Cluster (M44) · Cancer',     short: 'Beehive Cluster (M44)', c: 'Cancer',          ra: '08h 40m 24s', dec: '+19° 40′ 00″', raH: 8.6733, decD: 19.6667, code: 'BEEHIVE' },
    { n: 'Coma Star Cluster · Coma Berenices', short: 'Coma Star Cluster',     c: 'Coma Berenices',  ra: '12h 25m 06s', dec: '+25° 51′ 00″', raH: 12.4183, decD: 25.8500, code: 'COMACLUSTER' },
    { n: 'Alpha Persei Cluster · Perseus',     short: 'Alpha Persei Cluster',  c: 'Perseus',         ra: '03h 24m 19s', dec: '+49° 51′ 40″', raH: 3.4053, decD: 49.8611, code: 'ALPHAPER' },
  ];

  /* ---------- Bright-star catalog for "Visible From Home" (J2000, approx.) ---------- */
  // code, name, constellation, RA (hours), Dec (degrees), visual magnitude
  const BRIGHT = [
    ['SIRIUS','Sirius','Canis Major',6.7525,-16.7161,-1.46],
    ['CANOPUS','Canopus','Carina',6.3992,-52.6957,-0.74],
    ['ARCTURUS','Arcturus','Boötes',14.2610,19.1824,-0.05],
    ['VEGA','Vega','Lyra',18.6156,38.7837,0.03],
    ['CAPELLA','Capella','Auriga',5.2782,45.9980,0.08],
    ['RIGEL','Rigel','Orion',5.2423,-8.2016,0.13],
    ['PROCYON','Procyon','Canis Minor',7.6550,5.2250,0.34],
    ['ACHERNAR','Achernar','Eridanus',1.6286,-57.2368,0.46],
    ['BETELGEUSE','Betelgeuse','Orion',5.9195,7.4071,0.50],
    ['HADAR','Hadar','Centaurus',14.0637,-60.3730,0.61],
    ['ALTAIR','Altair','Aquila',19.8464,8.8683,0.76],
    ['ACRUX','Acrux','Crux',12.4433,-63.0991,0.76],
    ['ALDEBARAN','Aldebaran','Taurus',4.5987,16.5093,0.85],
    ['SPICA','Spica','Virgo',13.4199,-11.1613,0.97],
    ['ANTARES','Antares','Scorpius',16.4901,-26.4319,1.06],
    ['POLLUX','Pollux','Gemini',7.7553,28.0262,1.14],
    ['FOMALHAUT','Fomalhaut','Piscis Austrinus',22.9608,-29.6222,1.16],
    ['DENEB','Deneb','Cygnus',20.6905,45.2803,1.25],
    ['MIMOSA','Mimosa','Crux',12.7953,-59.6888,1.25],
    ['REGULUS','Regulus','Leo',10.1395,11.9672,1.35],
    ['ADHARA','Adhara','Canis Major',6.9771,-28.9721,1.50],
    ['CASTOR','Castor','Gemini',7.5767,31.8883,1.58],
    ['SHAULA','Shaula','Scorpius',17.5601,-37.1038,1.62],
    ['BELLATRIX','Bellatrix','Orion',5.4189,6.3497,1.64],
    ['ELNATH','Elnath','Taurus',5.4382,28.6075,1.65],
    ['MIAPLACIDUS','Miaplacidus','Carina',9.2200,-69.7172,1.67],
    ['ALNILAM','Alnilam','Orion',5.6036,-1.2019,1.69],
    ['ALNAIR','Alnair','Grus',22.1372,-46.9610,1.73],
    ['ALNITAK','Alnitak','Orion',5.6793,-1.9426,1.74],
    ['ALIOTH','Alioth','Ursa Major',12.9005,55.9598,1.76],
    ['DUBHE','Dubhe','Ursa Major',11.0621,61.7510,1.81],
    ['MIRFAK','Mirfak','Perseus',3.4054,49.8612,1.79],
    ['WEZEN','Wezen','Canis Major',7.1399,-26.3932,1.83],
    ['REGOR','Regor','Vela',8.1589,-47.3366,1.83],
    ['ALKAID','Alkaid','Ursa Major',13.7923,49.3133,1.85],
    ['SARGA','Sargas','Scorpius',17.6219,-42.9978,1.86],
    ['AVIOR','Avior','Carina',8.3752,-59.5095,1.86],
    ['MENKALINAN','Menkalinan','Auriga',5.9921,44.9474,1.90],
    ['ATRIA','Atria','Triangulum Australe',16.8111,-69.0277,1.91],
    ['ALHENA','Alhena','Gemini',6.6285,16.3993,1.93],
    ['PEACOCK','Peacock','Pavo',20.4275,-56.7351,1.94],
    ['POLARIS','Polaris','Ursa Minor',2.5303,89.2641,1.98],
    ['MIRZAM','Mirzam','Canis Major',6.3783,-17.9559,1.98],
    ['ALPHARD','Alphard','Hydra',9.4598,-8.6586,1.99],
    ['HAMAL','Hamal','Aries',2.1196,23.4624,2.01],
    ['DIPHDA','Diphda','Cetus',0.7265,-17.9866,2.04],
    ['NUNKI','Nunki','Sagittarius',18.9211,-26.2967,2.05],
    ['MENKENT','Menkent','Centaurus',14.1114,-36.3700,2.06],
    ['ALDERAMIN','Alderamin','Cepheus',21.3097,62.5856,2.45],
    ['ALPHERATZ','Alpheratz','Andromeda',0.1398,29.0904,2.07],
    ['MIRACH','Mirach','Andromeda',1.1622,35.6206,2.07],
    ['KOCHAB','Kochab','Ursa Minor',14.8451,74.1555,2.07],
    ['RASALHAGUE','Rasalhague','Ophiuchus',17.5822,12.5600,2.08],
    ['ALGOL','Algol','Perseus',3.1361,40.9556,2.09],
    ['ALMACH','Almach','Andromeda',2.0649,42.3297,2.10],
    ['DENEBOLA','Denebola','Leo',11.8177,14.5721,2.14],
    ['NAOS','Naos','Puppis',8.0597,-40.0031,2.21],
    ['ALHALE','Muhlifain','Centaurus',12.6919,-48.9599,2.20],
    ['MIZAR','Mizar','Ursa Major',13.3987,54.9254,2.23],
    ['SADR','Sadr','Cygnus',20.3705,40.2567,2.23],
    ['SCHEDAR','Schedar','Cassiopeia',0.6751,56.5373,2.24],
    ['ELTANIN','Eltanin','Draco',17.9434,51.4889,2.24],
    ['KAUSAUSTRALIS','Kaus Australis','Sagittarius',18.4029,-34.3846,1.79],
    ['ALPHACCA','Alphecca','Corona Borealis',15.5781,26.7147,2.22],
    ['ENIF','Enif','Pegasus',21.7364,9.8750,2.38],
    ['SCHEAT','Scheat','Pegasus',23.0629,28.0828,2.44],
    ['MARKAB','Markab','Pegasus',23.0793,15.2053,2.49],
    ['SABIK','Sabik','Ophiuchus',17.1729,-15.7249,2.43],
    ['GIENAH','Gienah','Cygnus',20.7702,33.9703,2.48],
    ['ALJANAH','Aljanah','Corvus',12.2634,-17.5419,2.58],
    ['ZUBENESCHAMALI','Zubeneschamali','Libra',15.2834,-9.3829,2.61],
    ['UNUKALHAI','Unukalhai','Serpens',15.7378,6.4256,2.63],
    ['ALBIREO','Albireo','Cygnus',19.5120,27.9597,3.05],
    ['CORCAROLI','Cor Caroli','Canes Venatici',12.9338,38.3184,2.89],
    ['IZAR','Izar','Boötes',14.7498,27.0742,2.35],
    ['MIRAK','Muphrid','Boötes',13.9114,18.3977,2.68],
    ['CAPH','Caph','Cassiopeia',0.1529,59.1498,2.28],
    ['ALCYONE','Alcyone','Taurus',3.7914,24.1051,2.85],
    ['THUBAN','Thuban','Draco',14.0732,64.3758,3.67],
    ['DENEBKAITOS','Deneb Kaitos', 'Cetus',0.7265,-17.9866,2.04],
    ['ACAMAR','Acamar','Eridanus',2.9710,-40.3047,2.88],
    ['ANKAA','Ankaa','Phoenix',0.4381,-42.3061,2.40],
    ['ATR','Atria2','x',0,0,9],
  ].filter(s => s[5] <= 4.5 && s[0] !== 'ATR' && s[0] !== 'DENEBKAITOS' && s[0] !== 'ALHALE').map(([code, n, c, raH, decD, mag]) => ({ code, n, c, raH, decD, mag }));

  const PACKAGES = {
    // Dec 29, 2026: every star package is Visible From Home.
    'star-home':    { mode: 'star', name: 'Single Star — Visible From Home', price: 39, pay: 'https://buy.stripe.com/fZu3cx0J22LJ2sw8le5J60c', home: true },
    'couple-home':    { mode: 'couple', name: 'Couples Binary Star — Visible From Home', price: 59, pay: 'https://buy.stripe.com/cNibJ363meur1oscBu5J60d', home: true },
    'custom-home':    { mode: 'custom', name: 'Custom Constellation — Visible From Home', price: 89, pay: 'https://buy.stripe.com/8x26oJgI05XVffiatm5J60e', home: true },
  };
  // Valentine's Day Flash Sale: 25% off, through Feb 14, 2027 (ends Feb 15, 2027 00:00 ET).
  const SALE_ENDS_AT = Date.parse('2027-02-15T05:00:00Z');
  const SALE_ON = Date.now() < SALE_ENDS_AT;
  const SALE = {
    'star-home':   { price: 29, pay: 'https://buy.stripe.com/4gM4gB1N6bifebe30U5J60g' },
    'couple-home': { price: 44, pay: 'https://buy.stripe.com/7sYeVf77qgCz2swbxq5J60h' },
    'custom-home': { price: 67, pay: 'https://buy.stripe.com/eVqdRb77qcmj4AEatm5J60i' },
  };
  function pkgPrice(k) { return SALE_ON && SALE[k] ? SALE[k].price : PACKAGES[k].price; }
  function pkgPay(k) { return SALE_ON && SALE[k] ? SALE[k].pay : PACKAGES[k].pay; }
  const DEFAULT_PKG = { star: 'star-home', couple: 'couple-home', custom: 'custom-home', moon: 'moon-digital' };

  /* ---------- State ---------- */
  const state = { mode: 'star', starIdx: { }, moonPlot: 1, binIdx: 0, secIdx: 0, shapeIdx: 0, pkg: 'star-home', regId: '', home: null, homeIdx: 0, starCode: '' };
  Object.keys(STARS).forEach(c => state.starIdx[c] = 0);

  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const HAS_BUILDER = !!$('#builderForm');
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
  // The Digital / Visible From Home package toggle was removed: every star is Visible From Home.
  function renderPkgChoice() {}
  function isBundle() { return false; }


  /* ---------- Visible From Home ---------- */
  const RAD = Math.PI / 180;
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const STATES = { alabama:'AL', alaska:'AK', arizona:'AZ', arkansas:'AR', california:'CA', colorado:'CO', connecticut:'CT', delaware:'DE', florida:'FL', georgia:'GA', hawaii:'HI', idaho:'ID', illinois:'IL', indiana:'IN', iowa:'IA', kansas:'KS', kentucky:'KY', louisiana:'LA', maine:'ME', maryland:'MD', massachusetts:'MA', michigan:'MI', minnesota:'MN', mississippi:'MS', missouri:'MO', montana:'MT', nebraska:'NE', nevada:'NV', 'new hampshire':'NH', 'new jersey':'NJ', 'new mexico':'NM', 'new york':'NY', 'north carolina':'NC', 'north dakota':'ND', ohio:'OH', oklahoma:'OK', oregon:'OR', pennsylvania:'PA', 'rhode island':'RI', 'south carolina':'SC', 'south dakota':'SD', tennessee:'TN', texas:'TX', utah:'UT', vermont:'VT', virginia:'VA', washington:'WA', 'west virginia':'WV', wisconsin:'WI', wyoming:'WY', 'district of columbia':'DC' };
  const ABBR = Object.fromEntries(Object.entries(STATES).map(([k, v]) => [v, k]));

  function isHomePkg() { return !!(PACKAGES[state.pkg] && PACKAGES[state.pkg].home); }
  function slugCode(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '').slice(0, 24) || 'STAR'; }

  function fmtRaH(h) {
    let hh = Math.floor(h), m = Math.round((h - hh) * 60);
    if (m === 60) { m = 0; hh = (hh + 1) % 24; }
    return String(hh).padStart(2, '0') + 'h ' + String(m).padStart(2, '0') + 'm';
  }
  function fmtDecD(d) {
    const sign = d < 0 ? '−' : '+';
    const a = Math.abs(d);
    let dd = Math.floor(a), m = Math.round((a - dd) * 60);
    if (m === 60) { m = 0; dd += 1; }
    return sign + String(dd).padStart(2, '0') + '° ' + String(m).padStart(2, '0') + '′';
  }

  function julianDate(date) { return date.getTime() / 86400000 + 2440587.5; }
  function gmstHours(date) {
    const jd = julianDate(date);
    const T = (jd - 2451545.0) / 36525;
    let gmst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T - (T * T * T) / 38710000;
    gmst = ((gmst % 360) + 360) % 360;
    return gmst / 15;
  }
  function lstHours(date, lon) { return ((gmstHours(date) + lon / 15) % 24 + 24) % 24; }

  function altAz(lat, dec, haHours) {
    const ha = haHours * 15 * RAD, phi = lat * RAD, d = dec * RAD;
    const sinAlt = Math.sin(phi) * Math.sin(d) + Math.cos(phi) * Math.cos(d) * Math.cos(ha);
    const alt = Math.asin(Math.max(-1, Math.min(1, sinAlt))) / RAD;
    const cosAlt = Math.cos(alt * RAD);
    let az = 0;
    if (cosAlt > 1e-6) {
      const cosAz = (Math.sin(d) - Math.sin(alt * RAD) * Math.sin(phi)) / (cosAlt * Math.cos(phi));
      az = Math.acos(Math.max(-1, Math.min(1, cosAz))) / RAD;
      if (Math.sin(ha) > 0) az = 360 - az;
    }
    return { alt, az };
  }
  function compass(az) {
    const dirs = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];
    return dirs[Math.round(az / 45) % 8];
  }
  function maxAltitude(lat, dec) { return 90 - Math.abs(lat - dec); }

  function zonedParts(date, tz) {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(date);
    const o = {};
    for (const p of parts) if (p.type !== 'literal') o[p.type] = Number(p.value);
    return o;
  }
  function zonedLocalToUtc(y, m, d, hh, tz) {
    let utc = Date.UTC(y, m - 1, d, hh, 0);
    for (let i = 0; i < 4; i++) {
      const p = zonedParts(new Date(utc), tz);
      const asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
      utc += Date.UTC(y, m - 1, d, hh, 0) - asUTC;
    }
    return new Date(utc);
  }
  function ninePm(tz, y, m, d) { return zonedLocalToUtc(y, m, d, 21, tz); }

  function viewingMonths(lat, lon, dec, raH, tz) {
    const now = new Date();
    const year = zonedParts(now, tz).year;
    const good = [];
    for (let m = 1; m <= 12; m++) {
      const when = ninePm(tz, year, m, 15);
      const ha = ((lstHours(when, lon) - raH + 36) % 24) - 12;
      const { alt } = altAz(lat, dec, ha);
      if (alt >= 25) good.push(m);
    }
    if (!good.length) return 'Best seen when it is high in the sky; it stays low around 9 PM this year';
    // merge consecutive months, wrapping December to January
    const set = new Set(good);
    if (good.length === 12) return 'Visible around 9 PM in every month';
    const ranges = [];
    for (let m = 1; m <= 12; m++) {
      if (!set.has(m) || set.has(m === 1 ? 12 : m - 1)) continue;
      let end = m;
      while (set.has(end === 12 ? 1 : end + 1) && (end === 12 ? 1 : end + 1) !== m) end = end === 12 ? 1 : end + 1;
      ranges.push(m === end ? MONTHS[m - 1] : MONTHS[m - 1] + '–' + MONTHS[end - 1]);
    }
    return ranges.join(', ');
  }

  function describeSky(obj, place) {
    const lat = place.lat, lon = place.lon, tz = place.tz || 'America/New_York';
    const now = new Date();
    const p = zonedParts(now, tz);
    const when = ninePm(tz, p.year, p.month, p.day);
    const ha = ((lstHours(when, lon) - obj.raH + 36) % 24) - 12;
    const pos = altAz(lat, obj.decD, ha);
    const maxAlt = maxAltitude(lat, obj.decD);
    const circumpolar = obj.decD >= 90 - lat || obj.decD <= -90 - lat ? (lat >= 0 ? obj.decD >= 90 - lat : obj.decD <= -90 - lat) : false;
    return {
      maxAlt,
      altNow: pos.alt,
      dirNow: compass(pos.az),
      aboveNow: pos.alt >= 10,
      circumpolar,
      months: viewingMonths(lat, lon, obj.decD, obj.raH, tz),
      transitDir: obj.decD > lat ? 'north' : 'south',
    };
  }

  function candidatesFor(mode, place) {
    let list;
    if (mode === 'couple') list = BINARIES.map((b, i) => ({ ...b, idx: i, label: b.n, kind: 'binary' }));
    else if (mode === 'custom') list = SECTORS.map((s, i) => ({ ...s, idx: i, label: s.short, kind: 'sector' }));
    else list = BRIGHT.map((s, i) => ({ ...s, idx: i, label: s.n, kind: 'star' }));
    const scored = list.map(o => {
      const sky = describeSky(o, place);
      return { o, sky };
    }).filter(x => x.sky.maxAlt >= 30 && (place.lat >= 0 ? x.o.decD > place.lat - 90 : x.o.decD < place.lat + 90));
    scored.sort((a, b) => {
      const aUp = a.sky.altNow >= 20 ? 1 : 0, bUp = b.sky.altNow >= 20 ? 1 : 0;
      if (aUp !== bUp) return bUp - aUp;
      const am = a.o.mag == null ? 2.5 : a.o.mag, bm = b.o.mag == null ? 2.5 : b.o.mag;
      if (aUp && bUp) return (b.sky.altNow - a.sky.altNow) * 0.15 + (am - bm);
      return (b.sky.maxAlt - a.sky.maxAlt) * 0.05 + (am - bm);
    });
    return scored;
  }

  function currentHomePick() {
    if (!state.home || !state.home.cands || !state.home.cands.length) return null;
    return state.home.cands[state.homeIdx % state.home.cands.length];
  }

  function applyHomePick() {
    const pick = currentHomePick();
    if (!pick || !isHomePkg()) return;
    if (state.mode === 'star') {
      // keep constellation dropdown in sync when the chosen star is one of the mapped constellations
    } else if (state.mode === 'couple') {
      state.binIdx = pick.o.idx;
    } else if (state.mode === 'custom') {
      state.secIdx = pick.o.idx;
    }
  }

  function placeLabel(place) { return place.label; }

  function homeLine(pick) {
    if (!pick) return '';
    return 'Visible from ' + state.home.label;
  }

  function renderHomeResult() {
    const box = $('#homeResult'), status = $('#homeStatus'), up = $('#homeUpgrade');
    const finder = $('#homeFinder');
    finder.classList.toggle('hidden', state.mode === 'moon');
    finder.classList.toggle('is-active', isHomePkg());
    if (state.mode === 'moon') return;
    const pick = currentHomePick();
    if (!pick) {
      box.classList.add('hidden');
      up.classList.add('hidden');
      return;
    }
    const sky = pick.sky;
    const where = sky.aboveNow
      ? 'Around 9 PM local time today it is about ' + Math.round(sky.altNow) + '° above the horizon, looking ' + sky.dirNow + '.'
      : 'Around 9 PM local time today it is below or very near the horizon. It climbs highest toward the ' + sky.transitDir + '.';
    const polar = sky.circumpolar ? ' It never sets from this latitude.' : '';
    box.classList.remove('hidden');
    box.innerHTML =
      '<p class="home-place">Visible from <strong>' + esc(state.home.label) + '</strong></p>' +
      '<p class="home-star">' + esc(pick.o.label) + ' <span>· ' + esc(pick.o.c) + '</span></p>' +
      '<dl class="home-facts">' +
        '<div><dt>Highest point</dt><dd>' + Math.round(sky.maxAlt) + '° above the horizon</dd></div>' +
        '<div><dt>Best months</dt><dd>' + esc(sky.months) + '</dd></div>' +
        '<div><dt>Tonight</dt><dd>' + esc(where + polar) + '</dd></div>' +
      '</dl>' +
      (isHomePkg() ? '<p class="home-applied">This ' + (state.mode === 'couple' ? 'binary pair' : state.mode === 'custom' ? 'star field' : 'star') + ' is on the certificate.</p>'
                   : '<p class="home-applied">Preview only. Choose Visible From Home to put it on the certificate.</p>');
    up.classList.toggle('hidden', isHomePkg() || state.mode === 'moon');
  }

  let lastGeoAt = 0;
  async function geoSearch(name) {
    const wait = Math.max(0, 1100 - (Date.now() - lastGeoAt));
    if (wait) await new Promise(r => setTimeout(r, wait));
    lastGeoAt = Date.now();
    const url = 'https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(name) + '&count=20&language=en&format=json';
    const res = await fetch(url);
    if (!res.ok) throw new Error('geocode ' + res.status);
    const data = await res.json();
    return data.results || [];
  }

  function parsePlaceQuery(raw) {
    const q = raw.trim().replace(/\s+/g, ' ');
    const zip = (q.match(/\b(\d{5})(?:-\d{4})?\b/) || [])[1] || '';
    let stateName = '';
    const abbrMatch = q.match(/\b([A-Z]{2})\b/);
    if (abbrMatch && ABBR[abbrMatch[1]]) stateName = ABBR[abbrMatch[1]];
    if (!stateName) {
      const low = q.toLowerCase();
      for (const name of Object.keys(STATES).sort((a, b) => b.length - a.length)) {
        if (new RegExp('\\b' + name + '\\b').test(low)) { stateName = name; break; }
      }
    }
    let city = q.replace(/\b\d{5}(?:-\d{4})?\b/g, ' ');
    if (stateName) {
      const ab = STATES[stateName].toLowerCase();
      city = city.replace(new RegExp('\\b' + ab + '\\b', 'ig'), ' ').replace(new RegExp('\\b' + stateName + '\\b', 'ig'), ' ');
    }
    city = city.replace(/,/g, ' ').replace(/\b(usa|us|united states)\b/ig, ' ').replace(/\s+/g, ' ').trim();
    // drop a leading street address if a city remains after a comma in the original
    const parts = q.split(',').map(s => s.trim()).filter(Boolean);
    if (parts.length >= 2 && /^\d/.test(parts[0])) city = parts[1].replace(/\b\d{5}(?:-\d{4})?\b/g, '').replace(new RegExp('\\b(' + (stateName || 'zzzz') + '|' + (stateName ? STATES[stateName] : 'zzzz') + ')\\b', 'ig'), '').trim() || city;
    return { q, zip, stateName, city };
  }

  function stateMatches(result, stateName) {
    if (!stateName) return true;
    const admin = String(result.admin1 || '').toLowerCase();
    return admin === stateName || STATES[admin] === STATES[stateName];
  }

  function labelFor(result, parsed) {
    const st = STATES[String(result.admin1 || '').toLowerCase()];
    if (result.country_code === 'US' && st) return result.name + ', ' + st;
    if (result.admin1) return result.name + ', ' + result.admin1;
    return result.name + (result.country ? ', ' + result.country : '');
  }

  async function findHome() {
    const input = $('#fHome');
    const status = $('#homeStatus');
    const raw = input.value.trim();
    if (!raw) { status.textContent = 'Enter an address, city, or ZIP first.'; return; }
    status.textContent = 'Looking up that location…';
    $('#homeResult').classList.add('hidden');
    try {
      const parsed = parsePlaceQuery(raw);
      let results = [];
      if (parsed.zip) results = await geoSearch(parsed.zip);
      if (!results.length && parsed.city) results = await geoSearch(parsed.city);
      if (!results.length) results = await geoSearch(parsed.q);
      let pool = results.filter(r => stateMatches(r, parsed.stateName));
      if (!pool.length && parsed.stateName) pool = [];
      if (!pool.length) pool = results;
      const us = pool.filter(r => r.country_code === 'US');
      const chosen = (us[0] || pool[0]);
      if (!chosen) {
        state.home = null;
        status.textContent = 'We couldn’t find that place. Try a city and state, like Springfield, KY, or a 5-digit ZIP.';
        renderHomeResult();
        render();
        return;
      }
      if (parsed.stateName && !stateMatches(chosen, parsed.stateName)) {
        state.home = null;
        status.textContent = 'We couldn’t match that city and state. Try a 5-digit ZIP.';
        renderHomeResult();
        render();
        return;
      }
      const place = {
        label: labelFor(chosen, parsed),
        lat: chosen.latitude,
        lon: chosen.longitude,
        tz: chosen.timezone || 'America/New_York',
      };
      const cands = candidatesFor(state.mode, place);
      if (!cands.length) {
        state.home = null;
        status.textContent = 'We found ' + place.label + ', but couldn’t match a bright star that rises high enough from there.';
        renderHomeResult();
        render();
        return;
      }
      state.home = { ...place, cands };
      state.homeIdx = 0;
      status.textContent = '';
      applyHomePick();
      renderHomeResult();
      render();
    } catch (err) {
      status.textContent = 'The location lookup didn’t respond. Check your connection and try again.';
    }
  }

  function assignedCode() {
    if (isBundle()) {
      const hp = currentHomePick();
      const bin = hp ? hp.o.code : (BINARIES[state.binIdx].code || slugCode(BINARIES[state.binIdx].n));
      return bin + '-' + slugCode(currentMoon().plot);
    }
    if (isHomePkg() && currentHomePick()) return currentHomePick().o.code;
    if (state.mode === 'star') return slugCode(currentStar().n);
    if (state.mode === 'couple') return BINARIES[state.binIdx].code || slugCode(BINARIES[state.binIdx].n);
    if (state.mode === 'custom') return SECTORS[state.secIdx].code || slugCode(SECTORS[state.secIdx].short);
    const mo = currentMoon();
    return slugCode(mo.plot);
  }

  function checkoutUrl() {
    const p = PACKAGES[state.pkg];
    if (!p || !p.pay) return '';
    const pay = pkgPay(state.pkg) || p.pay;
    let ref = (state.regId + '_' + assignedCode()).replace(/[^A-Za-z0-9_-]/g, '');
    if (ref.length > 200) ref = ref.slice(0, 200);
    return pay + '?client_reference_id=' + encodeURIComponent(ref);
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
    const homePick = isHomePkg() ? currentHomePick() : null;
    if (mode === 'star' && homePick) {
      const s = homePick.o, sky = homePick.sky;
      $('#certPlace').innerHTML = 'in the constellation of <strong>' + esc(s.c) + '</strong><br><span class="cert-home">' + esc(homeLine(homePick)) + '</span>';
      rows = [
        ['Star', s.n], ['Right Ascension', fmtRaH(s.raH)], ['Declination', fmtDecD(s.decD)],
        ['Magnitude', s.mag.toFixed(2)], ['Highest Point', Math.round(sky.maxAlt) + '° above the horizon'],
        ['Best Months', sky.months], ['Dedication Date', fmtDate(fDate.value)], ['Registry ID', state.regId],
      ];
      $('#assignLabel').textContent = 'Star Visible From Home';
      $('#assignVal').textContent = s.n + ' · ' + state.regId;
      $('#assignBtnText').textContent = 'Assign Another Visible Star';
    } else if (mode === 'star') {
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
      const homeBit = homePick ? '<br><span class="cert-home">' + esc(homeLine(homePick)) + '</span>' : '';
      $('#certPlace').innerHTML = 'the binary star <strong>' + esc(b.n) + '</strong> in ' + esc(b.c) + homeBit;
      rows = [
        ['Binary System', b.n], ['Constellation', b.c], ['Right Ascension', b.ra],
        ['Declination', b.dec],
      ];
      if (homePick) rows.push(['Highest Point', Math.round(homePick.sky.maxAlt) + '° above the horizon'], ['Best Months', homePick.sky.months]);
      rows.push(['Dedication Date', fmtDate(fDate.value)], ['Registry ID', state.regId]);
      $('#assignLabel').textContent = 'Assigned Binary Pair';
      $('#assignVal').textContent = b.n + ' · ' + state.regId;
      $('#assignBtnText').textContent = 'Assign Another Pair';
      if (fBinary.value !== b.n) fBinary.value = b.n;
    } else if (mode === 'custom') {
      const sec = SECTORS[state.secIdx];
      const names = customStarNames();
      const homeBit = homePick ? '<br><span class="cert-home">' + esc(homeLine(homePick)) + '</span>' : '';
      $('#certPlace').innerHTML = 'charted in the <strong>' + esc(sec.short) + '</strong> sector of ' + esc(sec.c) + homeBit;
      diagram.innerHTML = constellationSvg(names, { dark: false });
      const shown = names.map((n, i) => n || 'Star ' + (i + 1));
      starList.innerHTML = shown.map((n, i) => '<li><span>' + (i + 1) + '</span>' + esc(n) + '</li>').join('');
      rows = [
        ['Sky Sector', sec.short], ['Constellation', sec.c], ['Center R.A.', sec.ra],
        ['Center Dec.', sec.dec],
      ];
      if (homePick) rows.push(['Highest Point', Math.round(homePick.sky.maxAlt) + '° above the horizon'], ['Best Months', homePick.sky.months]);
      rows.push(['Dedication Date', fmtDate(fDate.value)], ['Registry ID', state.regId]);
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
    $('#constWrap').classList.toggle('hidden', mode !== 'star' || isHomePkg());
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


  function homeSkyPlot(st) {
    return '<svg class="sky" viewBox="0 0 100 100" role="img" aria-label="Sky map highlighting ' + esc(st.n) + '">' +
      '<defs><radialGradient id="skybgh" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#14224d"/><stop offset="1" stop-color="#040714"/></radialGradient>' +
      '<radialGradient id="hgh"><stop offset="0" stop-color="#e5c158" stop-opacity=".75"/><stop offset="1" stop-color="#e5c158" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="skych"><circle cx="50" cy="50" r="49"/></clipPath></defs>' +
      '<circle cx="50" cy="50" r="49" fill="url(#skybgh)"/>' +
      '<g clip-path="url(#skych)">' + starField(st.code, 160) +
      '<g><circle cx="50" cy="46" r="9" fill="url(#hgh)"/><circle cx="50" cy="46" r="5" fill="none" stroke="#e5c158" stroke-width=".4" stroke-dasharray="1 1.2"/><path d="M50 42v8M46 46h8" stroke="#f1d98a" stroke-width=".35" stroke-opacity=".8"/><circle cx="50" cy="46" r="2.1" fill="#f1d98a"/>' +
      '<text x="50" y="38" font-size="3.4" fill="#e5c158" text-anchor="middle" font-family="Cinzel,serif">' + esc(st.n) + '</text></g></g>' +
      '<text x="50" y="95" font-size="3" fill="#e5c158" fill-opacity=".7" text-anchor="middle" font-family="Cinzel,serif" letter-spacing=".6">' + esc(String(st.c).toUpperCase()) + '</text>' +
    '</svg>';
  }

  function renderDedication() {
    const mode = state.mode;
    const note = fNote.value.trim();
    let place, coords, lead, map, heading = recipientLabel();
    const dedHome = isHomePkg() ? currentHomePick() : null;
    if (mode === 'star' && dedHome) {
      const st = dedHome.o;
      lead = 'A star dedicated to';
      place = st.n + ' · Constellation ' + st.c;
      coords = [['Right Asc.', fmtRaH(st.raH)], ['Declination', fmtDecD(st.decD)], ['Magnitude', st.mag.toFixed(2)], ['Visible From', state.home.label], ['Highest Point', Math.round(dedHome.sky.maxAlt) + '°']];
      map = homeSkyPlot(st);
    } else if (mode === 'star') {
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
      if (dedHome) coords.push(['Visible From', state.home.label]);
      map = binaryPlot();
    } else if (mode === 'custom') {
      const sec = SECTORS[state.secIdx];
      lead = 'A constellation named';
      place = 'Charted in ' + sec.short + ' · ' + sec.c;
      coords = [['Center R.A.', sec.ra], ['Center Dec.', sec.dec], ['Stars', String(customStarNames().filter(Boolean).length || 5)]];
      if (dedHome) coords.push(['Visible From', state.home.label]);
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
      star: () => { const hp = isHomePkg() ? currentHomePick() : null; return hp ? hp.o.n + ' · ' + hp.o.c + ' · Visible from ' + state.home.label : currentStar().n + ' · ' + fConst.value; },
      couple: () => { const b = BINARIES[state.binIdx]; const hp = isHomePkg() ? currentHomePick() : null; return b.n + ' · ' + b.c + (hp ? ' · Visible from ' + state.home.label : ''); },
      custom: () => { const s = SECTORS[state.secIdx]; const hp = isHomePkg() ? currentHomePick() : null; return s.short + ' · ' + s.c + (hp ? ' · Visible from ' + state.home.label : ''); },
      moon: () => currentMoon().plot + ' · ' + fRegion.value,
    };
    const labelMap = { star: 'Star', couple: 'Binary pair', custom: 'Sky sector', moon: 'Lunar acre' };
    const detail = detailMap[state.mode]();
    $('#coSummary').innerHTML =
      '<div class="co-row"><span>Package</span><b>' + esc(p.name) + '</b></div>' +
      '<div class="co-row"><span>' + (state.mode === 'custom' ? 'Constellation' : 'Dedicated to') + '</span><b>' + esc(name) + '</b></div>' +
      '<div class="co-row"><span>' + labelMap[state.mode] + '</span><b>' + esc(detail) + '</b></div>' +
      (isBundle() ? '<div class="co-row"><span>Lunar acre</span><b>' + esc(currentMoon().plot) + ' · ' + esc(fRegion.value) + '</b></div>' : '') +
      '<div class="co-row"><span>Registry ID</span><b>' + esc(state.regId) + '</b></div>' +
      (isHomePkg() && !currentHomePick() ? '<div class="co-row"><span>Location</span><b>Add a city or ZIP in “Find a Star Above Your Home” so we can choose the star</b></div>' : '') +
      (pkgPrice(state.pkg) < p.price ? '<div class="co-row"><span>Regular price</span><b><s>$' + p.price + '.00</s></b></div><div class="co-row"><span>Valentine&rsquo;s Flash Sale</span><b>25% OFF</b></div>' : '') +
      '<div class="co-row total"><span>Total</span><b>$' + pkgPrice(state.pkg) + '.00</b></div>';
  }

  /* ---------- Mode ---------- */
  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.switch-btn').forEach(b => {
      const on = b.dataset.mode === mode; b.classList.toggle('active', on); b.setAttribute('aria-selected', on);
    });
    $('#constWrap').classList.toggle('hidden', mode !== 'star' || isHomePkg());
    if ($('#regionWrap')) $('#regionWrap').classList.toggle('hidden', mode !== 'moon');
    $('#binaryWrap').classList.toggle('hidden', mode !== 'couple');
    $('#sectorWrap').classList.toggle('hidden', mode !== 'custom');
    $('#nameWrap').classList.toggle('hidden', mode === 'couple' || mode === 'custom');
    $('#coupleWrap').classList.toggle('hidden', mode !== 'couple');
    $('#customWrap').classList.toggle('hidden', mode !== 'custom');
    if (PACKAGES[state.pkg].mode !== mode) state.pkg = DEFAULT_PKG[mode];
    if (state.home) {
      state.home.cands = candidatesFor(state.mode, state.home);
      state.homeIdx = 0;
      applyHomePick();
    }
    newRegId();
    renderPkgChoice();
    renderHomeResult();
    render();
  }

  /* ---------- Events ---------- */
  if (HAS_BUILDER) {
    document.querySelectorAll('.switch-btn').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
    [fName, fFirst, fSecond, fCName, fOcc, fDate, fNote, ...starNameInputs].forEach(el => el.addEventListener('input', render));
    fBinary.addEventListener('change', () => { state.binIdx = Math.max(0, BINARIES.findIndex(b => b.n === fBinary.value)); newRegId(); render(); });
    fSector.addEventListener('change', () => { state.secIdx = Math.max(0, SECTORS.findIndex(b => b.n === fSector.value)); newRegId(); render(); });
    fConst.addEventListener('change', () => { newRegId(); render(); });
    if (fRegion) fRegion.addEventListener('change', () => { newRegId(); render(); });
    $('#assignBtn').addEventListener('click', () => {
      if (isHomePkg() && state.home && state.home.cands && state.home.cands.length) {
        state.homeIdx = (state.homeIdx + 1) % state.home.cands.length;
        applyHomePick();
        renderHomeResult();
      } else if (state.mode === 'star') { const c = fConst.value; state.starIdx[c] = (state.starIdx[c] + 1) % STARS[c].length; }
      else if (state.mode === 'couple') state.binIdx = (state.binIdx + 1) % BINARIES.length;
      else if (state.mode === 'custom') { state.secIdx = (state.secIdx + 1) % SECTORS.length; state.shapeIdx = (state.shapeIdx + 1) % SHAPES.length; }
      else state.moonPlot++;
      newRegId(); render();
    });
    document.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.pick;
      if (PACKAGES[k].mode !== state.mode) setMode(PACKAGES[k].mode);
      state.pkg = k; applyHomePick(); renderPkgChoice(); renderHomeResult(); render();
      const target = (PACKAGES[k].home && state.mode !== 'moon') ? $('#homeFinder') : $('#builder');
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));

    /* Modals */
    let lastFocus = null;
    function openModal(m) { lastFocus = document.activeElement; m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); document.body.classList.add('locked'); m.querySelector('.modal-close').focus(); }
    function closeModals() { document.querySelectorAll('.modal.open').forEach(m => { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); }); document.body.classList.remove('locked'); if (lastFocus) lastFocus.focus(); }
    $('#qrBtn').addEventListener('click', () => { renderDedication(); openModal($('#qrModal')); });
    $('#checkoutBtn').addEventListener('click', () => { renderCheckout(); openModal($('#coModal')); });
    $('#coPay').addEventListener('click', () => { const url = checkoutUrl(); if (url) window.location.href = url; });
    $('#homeBtn').addEventListener('click', findHome);
    $('#fHome').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); findHome(); } });
    $('#homeUpgrade').addEventListener('click', () => {
      if (state.mode === 'moon') return;
      state.pkg = DEFAULT_PKG[state.mode];
      applyHomePick();
      renderPkgChoice();
      renderHomeResult();
      render();
    });
    document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModals));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModals(); });


  }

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

  if (HAS_BUILDER) {
    const fixed = document.body.dataset.product;
    if (fixed && DEFAULT_PKG[fixed]) { state.mode = fixed; state.pkg = DEFAULT_PKG[fixed]; }
    newRegId();
    if (fixed) setMode(fixed);
  }
  // Sale display: banner, struck-through regular prices and 25% OFF tags only while the sale is on.
  (function () {
    const banner = $('#saleBanner');
    if (!SALE_ON) {
      if (banner) banner.hidden = true;
      document.querySelectorAll('[data-sale-only]').forEach(el => { el.hidden = true; });
      document.querySelectorAll('[data-price-for]').forEach(el => { el.textContent = '$' + PACKAGES[el.dataset.priceFor].price; });
      document.body.classList.remove('sale-on');
    } else {
      if (banner) banner.hidden = false;
      document.body.classList.add('sale-on');
    }
  })();
  if (HAS_BUILDER) {
    renderPkgChoice();
    renderHomeResult();
    render();
  }
})();
