// Counter-Cartographies · open call landing: a small animation that sets the Swiss context.
// It shows no data. The only information is where and when the workshops take place.
(() => {
  // Which cities and which dates: content/workshops.json (window.CC_WORKSHOPS, written into the page at build time).
  // A city is lime once its workshop is over. The first upcoming one is marked "Soon" only when
  // every workshop before it has a confirmed date; otherwise all stay off.
  // Here only the drawing: where each city is and where its tag goes (small = on phones).
  // To offer a new city, add it here and to the city list in .pages.yml.
  const PLACES = {
    'Genève':      { at: [-1.428, -.596], tag: [26, 46],   small: [2, 26] },
    'Bern':        { at: [-.536, .148],   tag: [-50, 30],  small: [-40, 4] },
    'Basel':       { at: [-.438, .7],     tag: [-40, -48], small: [-20, -24] },
    'Zürich':      { at: [.213, .577],    tag: [10, -34],  small: [-14, -26] },
    'St. Gallen':  { at: [.785, .6],      tag: [40, -48],  small: [24, -24] },
    'Luzern':      { at: [.054, .25],     tag: [50, 40],   small: [42, 12] },
    'Mendrisio':   { at: [.5, -.86],      tag: [-90, 30],  small: [-20, 26] },
    'Biel/Bienne': { at: [-.671, .309],   tag: [-60, -34], small: [-36, -22] },
    'Chur':        { at: [.884, .077],    tag: [40, 34],   small: [20, 24] },
    'Fribourg':    { at: [-.731, -.004],  tag: [-30, 36],  small: [-20, 24] },
    'Lausanne':    { at: [-1.094, -.283], tag: [40, 36],   small: [24, 24] },
    'Lugano':      { at: [.482, -.733],   tag: [70, -20],  small: [44, -10] },
    'Neuchâtel':   { at: [-.888, .165],   tag: [-60, -34], small: [-36, -22] },
    'Sion':        { at: [-.6, -.542],    tag: [30, 36],   small: [16, 24] },
    'Winterthur':  { at: [.338, .675],    tag: [50, -44],  small: [30, -24] }
  };
  const WORKSHOPS = (window.CC_WORKSHOPS || []).filter(w => PLACES[w.city]).map(w => ({ ...w, ...PLACES[w.city] }));
  const BORDER = [960,253,969,261,994,263,1019,245,1035,244,1039,238,1063,240,1100,214,1116,225,1127,223,1123,211,1135,202,1138,192,1124,164,1129,158,1127,136,1169,115,1196,117,1205,104,1230,97,1248,77,1249,63,1274,60,1284,42,1296,50,1327,52,1344,68,1371,68,1366,98,1377,133,1415,121,1428,127,1422,149,1436,155,1449,191,1466,192,1475,201,1484,198,1504,176,1501,161,1546,140,1544,117,1530,86,1534,74,1531,37,1524,32,1520,6,1501,-10,1514,-27,1514,-47,1485,-66,1498,-84,1473,-114,1487,-162,1517,-157,1548,-183,1535,-255,1526,-257,1521,-268,1498,-247,1483,-255,1452,-243,1443,-256,1434,-247,1424,-252,1414,-249,1408,-228,1395,-221,1385,-227,1378,-221,1377,-207,1389,-188,1375,-163,1359,-182,1343,-173,1299,-193,1282,-188,1281,-214,1277,-221,1265,-224,1270,-232,1258,-248,1242,-258,1248,-276,1241,-289,1245,-299,1241,-318,1248,-335,1238,-352,1250,-358,1256,-373,1262,-370,1271,-377,1300,-367,1310,-370,1314,-386,1319,-383,1326,-391,1322,-411,1299,-421,1300,-438,1285,-448,1283,-465,1291,-485,1316,-505,1332,-540,1311,-568,1293,-573,1277,-570,1260,-582,1242,-568,1253,-550,1248,-532,1209,-514,1206,-503,1212,-486,1198,-476,1209,-448,1187,-435,1183,-421,1169,-423,1160,-433,1148,-418,1121,-436,1097,-438,1060,-463,1036,-447,1022,-458,1025,-466,1018,-475,1024,-485,1016,-506,999,-505,990,-496,967,-512,951,-511,896,-491,866,-434,843,-423,848,-410,838,-378,846,-329,844,-318,835,-314,843,-314,845,-291,824,-301,808,-332,794,-326,781,-309,783,-295,777,-290,721,-302,715,-315,717,-337,696,-352,697,-366,719,-386,716,-404,721,-415,716,-431,721,-441,730,-443,732,-473,720,-490,722,-502,700,-531,697,-565,679,-570,677,-585,666,-590,660,-620,653,-628,637,-629,620,-645,611,-664,577,-681,588,-709,581,-734,543,-746,534,-762,547,-805,533,-818,524,-818,520,-828,537,-838,541,-870,568,-878,580,-887,580,-900,587,-897,588,-902,565,-925,549,-978,523,-976,526,-964,518,-960,507,-966,492,-955,467,-968,469,-957,490,-932,482,-928,469,-881,454,-866,455,-840,439,-838,412,-811,381,-810,395,-777,404,-773,415,-755,411,-751,421,-750,428,-737,426,-723,395,-698,391,-704,379,-705,363,-697,351,-677,332,-702,293,-686,286,-675,262,-676,260,-666,249,-656,256,-643,236,-634,206,-580,164,-566,161,-554,147,-550,155,-535,136,-500,162,-465,159,-446,164,-438,159,-412,166,-403,156,-376,162,-354,148,-335,112,-347,94,-347,66,-373,54,-373,41,-390,59,-400,57,-422,38,-435,24,-435,23,-453,-1,-463,-12,-489,-21,-497,-46,-503,-63,-497,-98,-532,-100,-542,-81,-549,-79,-560,-62,-573,-52,-608,-43,-617,-54,-639,-50,-651,-59,-663,-78,-668,-81,-686,-133,-698,-142,-730,-132,-755,-148,-768,-148,-787,-156,-787,-166,-802,-219,-802,-229,-820,-240,-825,-237,-835,-247,-862,-241,-872,-250,-882,-280,-872,-294,-881,-315,-862,-329,-858,-338,-875,-347,-875,-357,-864,-355,-851,-375,-842,-386,-823,-438,-828,-445,-813,-464,-812,-470,-823,-469,-842,-499,-836,-518,-852,-516,-863,-537,-867,-553,-887,-566,-887,-579,-902,-605,-884,-619,-889,-639,-877,-665,-911,-669,-906,-693,-910,-704,-923,-706,-939,-721,-936,-736,-920,-760,-940,-771,-939,-776,-923,-810,-876,-817,-843,-835,-829,-826,-818,-834,-801,-851,-794,-854,-779,-866,-768,-875,-747,-885,-743,-884,-734,-893,-734,-915,-753,-926,-751,-922,-729,-915,-725,-920,-705,-909,-675,-942,-672,-951,-666,-967,-669,-979,-662,-983,-636,-969,-617,-975,-596,-963,-567,-940,-544,-933,-519,-937,-508,-945,-509,-961,-487,-978,-478,-980,-466,-988,-466,-998,-444,-973,-419,-975,-407,-963,-372,-1058,-344,-1170,-342,-1234,-383,-1296,-395,-1352,-438,-1375,-487,-1355,-497,-1352,-509,-1362,-523,-1347,-547,-1334,-547,-1322,-535,-1322,-543,-1314,-544,-1313,-555,-1323,-574,-1355,-594,-1371,-597,-1396,-617,-1396,-633,-1432,-658,-1457,-655,-1462,-647,-1489,-647,-1500,-662,-1529,-654,-1554,-671,-1528,-616,-1550,-602,-1542,-584,-1530,-583,-1531,-577,-1525,-579,-1502,-560,-1493,-567,-1481,-553,-1477,-558,-1464,-553,-1455,-561,-1440,-548,-1455,-514,-1442,-502,-1443,-486,-1430,-459,-1408,-431,-1416,-419,-1422,-421,-1458,-390,-1481,-383,-1466,-356,-1475,-333,-1458,-317,-1448,-289,-1431,-268,-1426,-271,-1418,-253,-1449,-222,-1369,-151,-1340,-116,-1271,-74,-1255,-51,-1230,-42,-1215,-25,-1211,-10,-1227,3,-1230,14,-1223,18,-1222,33,-1210,53,-1207,92,-1229,130,-1185,176,-1179,167,-1117,194,-1102,193,-1087,204,-1074,228,-1033,252,-1052,268,-1044,282,-1028,293,-1016,294,-1019,310,-973,333,-944,357,-937,367,-949,373,-927,387,-923,401,-871,445,-881,487,-873,494,-843,497,-830,515,-834,526,-809,528,-802,536,-799,545,-807,549,-807,562,-828,574,-858,561,-908,561,-923,554,-920,575,-901,588,-903,598,-896,608,-883,607,-882,635,-870,635,-861,648,-840,655,-852,696,-840,701,-824,706,-789,690,-753,705,-731,692,-703,695,-719,670,-724,645,-707,637,-682,640,-673,622,-647,636,-615,643,-597,635,-565,637,-546,661,-529,672,-537,680,-553,682,-543,699,-519,682,-507,684,-491,698,-500,722,-496,716,-482,717,-477,729,-486,736,-497,730,-499,741,-459,767,-453,779,-441,777,-438,791,-427,786,-427,779,-417,778,-399,798,-376,794,-381,786,-369,773,-371,767,-377,770,-381,765,-407,763,-385,739,-371,734,-301,756,-277,789,-262,784,-230,788,-217,771,-218,754,-195,745,-184,760,-144,752,-110,766,-94,760,-82,784,-63,785,-56,796,-43,796,-14,822,0,807,20,817,25,811,46,809,49,788,68,773,104,767,116,779,143,769,182,783,177,789,163,786,156,804,164,805,171,817,191,819,200,836,233,819,228,803,242,798,257,816,251,844,259,854,263,846,256,841,268,840,274,853,253,874,239,863,226,872,212,865,213,859,208,865,204,862,207,847,181,848,179,844,169,851,170,846,162,844,162,858,148,855,133,868,125,868,121,876,131,885,120,899,146,923,155,924,152,942,178,975,192,978,199,972,204,980,222,986,228,979,238,983,237,991,228,994,232,1010,241,1002,267,1000,267,969,275,960,290,975,286,996,293,1002,310,985,317,958,332,967,349,955,349,948,338,947,330,932,335,923,347,918,341,894,387,877,391,893,397,895,386,906,370,908,371,916,396,938,394,927,408,918,404,915,422,912,423,906,440,906,442,896,426,899,426,882,441,872,442,856,457,849,487,858,541,888,592,880,611,869,635,868,645,857,703,860,832,796,883,738,904,736,913,696,934,666,939,663,946,671,952,660,979,653,969,633,973,606,988,593,988,583,977,570,955,568,941,553,931,520,908,500,891,472,916,443,905,425,916,421,928,407,914,372,924,372,943,350,953,353,955,334,962,329,952,312,961,302,961,285,946,281,943,262];
  const SAND = '#ECE6DA', BLUE = '#34495E', LIME = '#C8F03C', ink = o => `rgba(52,73,94,${o})`;
  const border = []; for (let i = 0; i < BORDER.length; i += 2) border.push([BORDER[i] / 1000, BORDER[i + 1] / 1000]);
  const inside = (x, y) => { let k = false; for (let i = 0, j = border.length - 1; i < border.length; j = i++) { const a = border[i], b = border[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) k = !k; } return k; };
  // round cells on a regular grid, all the same
  const DOTS = []; let seed = 3; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let y = 1.05, row = 0; y > -1.05; y -= .03, row++) for (let x = -1.7 + (row % 2) * .015; x < 1.7; x += .03) if (inside(x, y)) { let m = 9; for (let i = 0, j = border.length - 1; i < border.length; j = i++) { const a = border[j], b = border[i], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); m = Math.min(m, Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t)); } DOTS.push([x, y, m]); }
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  // a workshop is done once its last day is over; the first one that is not done is the next
  const states = day => { let open = true; return WORKSHOPS.map(w => { if (w.to && w.to < day) return 'done'; if (open && w.from) { open = false; return 'next'; } open = false; return 'later'; }); };

  function draw(c, W, H, time, day) {
    const small = W < 620, px = Math.max(.7, W / 1000), pitch = .9, yaw = Math.sin(time * .25) * .06 - .04, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), S = W / (small ? 3.3 : 3.45), dist = 6;
    const P = (x, y) => { const X = x * cy - y * sy, Y = x * sy + y * cy, k = dist / (dist + Y * cp); return [W * .5 + X * S * k, H * .5 - Y * sp * S * k, k]; };
    c.clearRect(0, 0, W, H);
    const st = states(day), q = WORKSHOPS.map(w => P(...w.at));
    // halftone: cell size follows a soft pattern that drifts slowly, so the outline stays sharp; it is texture, not data
    // long diagonal waves of tone that roll across the country, like light moving over water; no round shapes
    const T = time, n = (x, y) => Math.sin(x * 2.4 + y * 1.3 - T * .8) * .75 + Math.sin(x * 3.2 - y * .9 - T * 1.1 + Math.sin(y * 1.3 + T * .3)) * .3;
    DOTS.forEach(([x, y, e]) => { const p = P(x, y), v = Math.max(0, Math.min(1, .55 + n(x, y) * .4)), rad = (.95 + v * 2.85) * (W / 1000) * p[2]; c.beginPath(); c.arc(p[0], p[1], rad, 0, 7); c.fillStyle = BLUE; c.fill(); });
    // lime arcs that leave one city and travel to the next, with their shadow on the ground
    const arc = (a, b, s, up) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s - (up ? Math.sin(Math.PI * s) * L * .34 : 0)]; };
    const done = []; for (let i = 0; i + 1 < q.length; i++) if (st[i] === 'done' && st[i + 1] !== 'later') done.push(i);
    if (!done.length) for (let i = 0; i + 1 < q.length; i++) done.push(i);   // before any workshop: decorative links that travel from city to city, then start again
    const each = 1.4, cycle = done.length * each + 3.2, t = time % cycle, fade = Math.min(1, Math.max(0, (cycle - t) / .8));
    for (let i = 0; i + 1 < q.length; i++) {
      const n = done.indexOf(i), s1 = n < 0 ? 1 : ease(Math.min(1, Math.max(0, (t - n * each) / each))); if (s1 <= 0) continue;
      const line = up => { const p = new Path2D(); for (let k = 0; k <= 60; k++) { const v = arc(q[i], q[i + 1], s1 * k / 60, up); k ? p.lineTo(...v) : p.moveTo(...v); } return p; };
      c.lineCap = 'round';
      if (n < 0) continue;   // only the routes already travelled are drawn
      c.globalAlpha = fade; c.strokeStyle = ink(.16); c.lineWidth = 3 * px; c.stroke(line(false));
      c.strokeStyle = LIME; c.lineWidth = 3.6 * px; c.stroke(line(true)); c.globalAlpha = 1;
    }
    q.forEach((v, i) => {
      const s = st[i], r = Math.max(5.5, 7.5 * px);
      if (s === 'next') { const k = (time / 2.2) % 1; c.beginPath(); c.arc(v[0], v[1], r + 3 * px + k * 20 * px, 0, 7); c.strokeStyle = ink(.7 * (1 - k)); c.lineWidth = 1.5 * px; c.stroke(); }
      c.beginPath(); c.arc(v[0], v[1], r + 3.5 * px, 0, 7); c.fillStyle = SAND; c.fill();
      c.beginPath(); c.arc(v[0], v[1], r, 0, 7); c.fillStyle = s === 'done' ? LIME : s === 'next' ? SAND : BLUE; c.fill(); c.strokeStyle = BLUE; c.lineWidth = 1.8 * px; c.stroke();
      if (s === 'next') { c.beginPath(); c.arc(v[0], v[1], r * .45, 0, 7); c.fillStyle = BLUE; c.fill(); }
    });
    // city cards: rounded tags with name and date, as in the earlier versions
    const fs = small ? 13 : 15, h = small ? 26 : 32; c.textBaseline = 'middle';
    q.forEach((v, i) => {
      const w = WORKSHOPS[i], s = st[i], o = small ? w.small : w.tag, k = small ? 1 : Math.max(.85, px) * .9;
      c.font = `700 ${fs}px "Host Grotesk",system-ui,sans-serif`; const a = c.measureText(w.city).width; c.font = `500 ${fs - 1}px "IBM Plex Mono",monospace`; const lab = s === 'next' ? 'Soon' + (w.label ? ' · ' + w.label : '') : w.label, b = small || !lab ? 0 : c.measureText(lab).width + 10, pad = small ? 9 : 14, T = a + b + pad * 2;
      const x = Math.max(1, Math.min(W - T - 1, v[0] + o[0] * k - T / 2)), y = v[1] + o[1] * k - h / 2;
      c.beginPath(); c.roundRect(x, y, T, h, h / 2); c.fillStyle = s === 'done' ? LIME : s === 'next' ? SAND : BLUE; c.fill(); c.strokeStyle = BLUE; c.lineWidth = 1.5; c.stroke();
      c.fillStyle = s === 'later' ? SAND : BLUE; c.font = `700 ${fs}px "Host Grotesk",system-ui,sans-serif`; c.fillText(w.city, x + pad, y + h / 2 + .5);
      if (b) { c.font = `500 ${fs - 1}px "IBM Plex Mono",monospace`; c.fillText(lab, x + pad + a + 10, y + h / 2 + .5); }
    });
  }
  function mount(cv, day) {
    const c = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion:reduce)').matches; let vis = true, last = 0, time = 1.2, hold = false;
    new IntersectionObserver(e => vis = e[0].isIntersecting).observe(cv);
    const paint = () => { const r = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; if (!W) return; if (cv.width !== Math.round(W * r) || cv.height !== Math.round(H * r)) { cv.width = Math.round(W * r); cv.height = Math.round(H * r); } c.setTransform(r, 0, 0, r, 0, 0); draw(c, W, H, time, day()); };
    const tick = n => { const dt = Math.min(.05, (n - last) / 1000); last = n; if (vis && !hold) { if (!still) time += dt; paint(); } requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    return { at(t) { hold = true; time = t; paint(); } };
  }
  window.CCMap = { mount, WORKSHOPS, states };
})();
