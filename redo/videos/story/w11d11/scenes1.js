/* Steps 1 to 7: the rule on page two, each token looks back, the hospital with its pages, the clipboard, the way home, the ward doctor, the map. */
(function () {
  var S = KIT.S, k = KIT, t = k.n1, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, bold = t.bold, at = t.at, RED = t.RED, BLUE = t.BLUE, L = k.when, ln = t.ln;
  var R = t.R, ALL = Array.from({ length: 12 }, function (_, i) { return i; }), upto = function (i) { return ALL.slice(0, i + 1); };
  var nameTag = function (s, x, y, to, o) { return part(label(x, y, s, to), o); };

  // step 1: the contract, the question, the answer, page two, the size
  S[1] = function () {
    var C = k.chatPlace({ name: 'Nina', app: 'Chat app', x: 236, y: 112, w: 430, h: 490, nx: 150, ny: 460 }), X = 720, W = 462, s = '';
    s += C.who({ on: 1, now: ['1@nina', '2@she'], wait: 0 }) + C.win({ on: 2, wait: 0 });
    s += C.q(182, ['Rental contract (43 pages)'], { on: 2, now: ['2@gives'], wait: '@gives' }) + C.q(240, ['Can I keep a dog?'], { on: 2, wait: '@keep' });
    s += C.a(310, ['The contract does not say', 'anything about dogs.'], { on: 3, now: ['3@contract'], wait: '@answers' }) + part(t.badge(C.x + 364, 348, 'bad'), KP({ on: 4, wait: '@rule' })) + t.note(C.x + 14, 416, 'Example answer', { on: 3, wait: '@answers+300' });
    s += t.paper(X, 112, W, 196, 'Rental contract', t.TEAL, { on: 1, now: ['1@contract'], wait: '@contract' }) + part(text(X + W - 24, 155, '43 pages', { a: 'end' }), KP({ on: 1, wait: '@forty' })) + part(ln('M' + (X + 26) + ',200 h' + (W - 60) + ' m-' + (W - 60) + ',24 h' + (W - 110) + ' m-' + (W - 110) + ',24 h' + (W - 60) + ' m-' + (W - 60) + ',24 h' + (W - 180), '#DADFE8', 5), KP({ on: 1, off: '4@page', wait: '@contract' }));
    s += part('<rect class="hl hbad" x="' + (X + 14) + '" y="182" width="' + (W - 28) + '" height="112" rx="8"/>' + text(X + 26, 214, 'Page 2, rule 44', B) + text(X + 26, 246, 'Pets: The tenant must not keep dogs') + text(X + 26, 278, 'in the flat or in the building.'), KP({ on: 4, now: ['4@page'], wait: '@page+450' }));
    s += t.model(X + 54, 396, .56, 'm1', { on: 5, now: ['5@model'], wait: '@model' }) + part(text(X + 124, 390, 'The model takes at most', B) + text(X + 124, 422, '32,000 tokens'), KP({ on: 5, wait: '@take' }));
    s += part('<rect x="' + X + '" y="470" width="' + W + '" height="38" rx="7" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>', KP({ on: 5, wait: '@thirty' })) + part('<rect class="bar" x="' + X + '" y="470" width="' + W * 27966 / 32000 + '" height="38" rx="7"/>', KP({ on: 6, now: ['6@twenty'], wait: '@contract' }));
    s += t.line(X, 542, 'The contract: 28,000 tokens', { on: 6, wait: '@twenty' }) + part(text(X + W, 542, 'It fits', { a: 'end', s: bold }), KP({ on: 6, wait: '@fits' }));
    s += part(label(0, 602, 'Why not page two?', null, { left: X }), { on: 7, now: ['7@why'], wait: 0 });
    return { s: s };
  };

  // the twelve tokens in one row
  var toks = function (o) { return ALL.map(function (i) { return part(t.tok(i), KP(Object.assign({}, o, { wait: (typeof o.wait === 'string' ? L(o.on, o.wait) : o.wait || 0) + i * 40 }))); }).join(''); };

  // step 2: the layers, twelve tokens, the grid, twice the text
  S[2] = function () {
    var s = '', sx = 85, z = 17, x1 = 400, x2 = 742, yb = 560, end = '6@text';
    s += [1, 2, 3, 4].map(function (i) { return part(t.stack(sx, 210 + (i - 1) * 40, 146, [['Layer ' + i]]), KP({ on: 1, off: i === 1 ? '2@layer' : 99, wait: i === 1 ? 0 : L(1, '@layers') + (i - 1) * 220 })); }).join('') + part('<rect x="' + sx + '" y="210" width="146" height="32" rx="7" fill="' + NAVY + '"/><text x="' + (sx + 73) + '" y="233.6" text-anchor="middle" style="fill:#fff">Layer 1</text>', KP({ on: 2, wait: '@layer' }));
    s += part(label(sx + 73, 408, 'Model'), { on: 1, now: ['1@model'], wait: 0 });
    s += part(arrow('M236,226 H308', [322, 226], NAVY), { on: 2, off: end, cls: 'draw keep', wait: '@token' }) + toks({ on: 2, off: end, wait: '@token' });
    s += part(ALL.slice(0, 11).map(function (j) { var a = t.TX + 11 * t.TW + 32, b = t.TX + j * t.TW + 32, d = a - b; return arrow('M' + a + ',202 Q' + (a + b) / 2 + ',' + (202 - 2 * (12 + d * 72 / 704)) + ' ' + b + ',200', j === 0 || j === 5 || j === 10 ? [b, 202] : null, NAVY, { w: 1.5, k: .8, a: 124 }); }).join(''), { on: 2, off: '3@short', cls: 'draw keep', wait: '@looks' });
    s += part(label(t.TX + 6 * t.TW, 150, 'A text with 12 tokens'), { on: 3, off: end, now: ['3@twelve'], wait: '@text+350' });
    ALL.forEach(function (i) {
      var w = i === 0 ? '@first' : i === 1 ? '@second' : L(4, '@last') + (i - 2) * 90, nw = i === 0 ? ['4@first'] : i === 1 ? ['4@second'] : i === 11 ? ['4@twelve'] : [];
      s += part(t.gr(i, upto(i)), KP({ on: 4, off: end, now: nw.concat(['5@seventy']), wait: w })) + part(t.rowName(i), KP({ on: 4, off: end, wait: w })) + part(text(1138, t.GY + i * t.GH + 21, i + 1, { a: 'middle' }), KP({ on: 4, off: end, wait: w }));
    });
    s += t.note(1138, t.GY - 10, 'Reads', { on: 4, off: end, wait: '@first' }, 'middle') + part(label(1116, 622, '78 reads'), { on: 5, off: end, now: ['5@seventy'], wait: '@seventy' });
    s += part(t.sqg(x1, yb - 12 * z, 12, z), KP({ on: 6, now: [], wait: '@text+500' })) + part(label(x1 + 6 * z, 604, '12 tokens: 78 reads'), { on: 6, wait: '@text+500' });
    s += part(t.sqg(x2, yb - 24 * z, 24, z), KP({ on: 6, now: ['6@three'], wait: '@twenty+500' })) + part(label(x2 + 12 * z, 604, '24 tokens: 300 reads'), { on: 6, now: ['6@three'], wait: '@three' });
    s += t.card(x1 - 60, 200, 330, 104, { on: 7, now: ['7@four'], wait: '@twice' }) + t.line(x1 - 36, 242, 'Twice the text,', { on: 7, wait: '@twice' }) + t.line(x1 - 36, 278, '3.8 times the reads', { on: 7, wait: '@four' }, bold);
    return { s: s };
  };

  // the places in the hospital room
  var BED = at(R, -34, 28), NU = at(R, 66, 28), PX = 650, PY = 600;
  var tagNina = function (o) { return nameTag('Nina', 160, 510, [BED[0] - 34, BED[1] - 2], o); }, tagNurse = function (o) { return nameTag('Nurse', 540, 540, [NU[0] + 4, NU[1] + 6], o); };

  // step 3: the file grows, and each nurse reads all of it
  S[3] = function () {
    var s = t.room({ on: 0 }) + t.bed({ on: 0, now: ['1@nina', '2@she'] }, { who: t.N, cast: 1 }), i;
    s += tagNina({ on: 1, now: ['1@nina'], wait: '@nina' }) + part(label(0, 118, 'Broken leg', [BED[0] + 8, BED[1] - 52], { left: 420, from: [452, 138] }), { on: 2, now: ['2@broken'], wait: '@broken' });
    s += t.nurse({ on: 4, now: ['4@nurse', '5@nurse'], wait: '@nurse' }, {}, 66, 28) + tagNurse({ on: 4, now: ['4@nurse', '5@nurse'], wait: '@nurse' });
    s += t.line(PX, 128, "Nina's file", { on: 3, wait: '@first' }, bold);
    for (i = 0; i < 12; i++) s += part('<rect class="hl" x="' + (PX - 3 + i * 45) + '" y="141" width="44" height="60" rx="6"/>' + t.pg(PX + i * 45, 144, 38, 54, i + 1), KP({ on: 3, now: i ? ['4@full'] : ['3@first', '4@full'], wait: i ? L(3, '@shift') + (i - 1) * 170 : '@first' }));
    s += part(t.cols(PX, PY, 1, 1, 99), KP({ on: 5, now: ['5@first', '6@seventy'], wait: '@first' })) + part(t.cols(PX, PY, 2, 11, 99), KP({ on: 5, now: ['6@seventy'], wait: '@twelfth' })) + part(t.cols(PX, PY, 12, 12, 99), KP({ on: 5, now: ['5@twelfth', '6@seventy'], wait: '@twelfth' }));
    s += t.note(PX - 12, PY + 24, 'Nurse', { on: 5, wait: '@first' }, 'end') + t.note(PX + 10, PY + 24, '1', { on: 5, wait: '@first' }, 'middle') + t.note(PX + 257, PY + 24, '12', { on: 5, wait: '@twelfth' }, 'middle') + t.note(PX + 527, PY + 24, '24', { on: 7, wait: '@twice' }, 'middle');
    s += part(label(0, 384, '12 nurses: 78 pages', null, { left: PX }), { on: 6, now: ['6@seventy'], wait: '@seventy' });
    s += part(t.cols(PX, PY, 13, 24, 99), KP({ on: 7, now: ['7@three'], wait: '@twice' })) + part(label(0, 286, '24 nurses: 300 pages', null, { left: PX }), { on: 7, now: ['7@three'], wait: '@three' });
    return { s: s };
  };

  // small beds for the other patients
  var PAT = [{ top: '#6E7F9E', topD: '#5A6A88', hair: '#A9ADB8' }, { top: '#93AB90', topD: '#748D72', hair: '#6B4A35' }, { top: '#A394B8', topD: '#84749B', hair: '#3A2F2B', skin: '#8A5F47', skinD: '#744D38' }, { top: '#C9B08F', topD: '#A89070', hair: '#5A4A42' }, { top: '#8792A8', topD: '#6E7C97', hair: '#8C9099' }, { top: '#B0757C', topD: '#935C64', hair: '#241D1B', skin: '#A97C5F', skinD: '#946A50' }];

  // step 4: the clipboard with four places
  S[4] = function () {
    var s = t.room({ on: 0 }) + t.bed({ on: 0, off: '2@clipboard' }, { who: t.N, cast: 1 }) + t.bed({ on: 2, wait: '@clipboard' }, { who: t.N, cast: 1, clip: 1 }), bx = 640, by = 128, sx = function (i) { return bx + 20 + i * 112; }, i, go = {};
    s += t.nurse({ on: 0, now: ['1@nurse', '6@nurse'] }, {}, 66, 28) + tagNurse({ on: 1, now: ['1@nurse', '4@nurse', '6@nurse'], wait: 0 }) + tagNina({ on: 1, wait: 0 });
    PAT.forEach(function (p, j) { s += part(draw('WardBed', 730 + (j % 3) * 176, 226 + Math.floor(j / 3) * 140, .9, { who: p }), KP({ on: 1, off: 2, now: ['1@patients'], wait: L(1, '@many') + j * 130 })); });
    s += part(label(906, 458, 'Many patients'), { on: 1, off: 2, now: ['1@patients'], wait: '@patients' }) + part('<circle cx="800" cy="556" r="38" fill="#fff" stroke="#5A6884" stroke-width="3"/><path d="M800,556 V524 A32,32 0 0 1 816,528.3 Z" fill="' + BLUE + '"/>' + ln('M800,556 V526 M800,556 L816,528.3', '#36425C', 2.6), KP({ on: 1, off: 2, wait: '@only' })) + part(label(0, 556, 'A few minutes', null, { left: 856 }), { on: 1, off: 2, now: ['1@minutes'], wait: '@minutes' });
    s += part('<rect class="hl" x="' + (bx - 8) + '" y="' + (by - 8) + '" width="496" height="166" rx="16"/>' + t.board(bx, by, 480, 150), KP({ on: 2, now: ['2@clipboard'], wait: '@clipboard' }));
    for (i = 0; i < 5; i++) s += part('<g id="cp' + i + '">' + t.pg(i < 4 ? sx(i) : sx(3), by + 22, 100, 112, i + 8) + '</g>', KP({ on: i < 4 ? 2 : 3, off: i ? 99 : 4, now: [], wait: i < 4 ? L(2, '@last') + i * 140 : 0, cls: 'keep plain' }));
    s += part(label(0, 334, 'Clipboard: the last 4 pages', null, { left: PX }), { on: 2, now: ['2@last'], wait: '@last' });
    s += part(t.cols(PX, PY, 1, 12, 4, 1), KP({ on: 4, wait: '@now' })) + part(t.cols(PX, PY, 1, 12, 4), KP({ on: 4, now: ['4@four', '4@forty'], wait: '@now' })) + part(label(0, 398, '42 pages, not 78', null, { left: PX }), { on: 4, off: '6@longer', now: ['4@forty'], wait: '@forty' });
    s += t.note(PX - 12, PY + 24, 'Nurse', { on: 4, wait: '@now' }, 'end') + t.note(PX + 10, PY + 24, '1', { on: 4, wait: '@now' }, 'middle') + t.note(PX + 257, PY + 24, '12', { on: 4, wait: '@now' }, 'middle') + t.note(PX + 527, PY + 24, '24', { on: 6, wait: '@longer' }, 'middle');
    s += part(label(0, 618, 'Last night', null, { left: 90 }), { on: 5, now: ['5@night'], wait: '@night' }) + part(label(0, 618, 'Pain', null, { left: 240 }), { on: 5, now: ['5@pain'], wait: '@pain' }) + part(label(0, 618, 'Next medicine', null, { left: 334 }), { on: 5, now: ['5@medicine'], wait: '@next' });
    s += part(t.cols(PX, PY, 13, 24, 4, 1), KP({ on: 6, wait: '@longer' })) + part(t.cols(PX, PY, 13, 24, 4), KP({ on: 6, now: ['6@four'], wait: '@longer' })) + part(label(0, 398, '90 pages, not 300', null, { left: PX }), { on: 6, now: ['6@four'], wait: '@longer+450' });
    go[2] = function () { for (var q = 0; q < 5; q++) k.fly('cp' + q, false, [[0, [0, 0], q < 4 ? 1 : 0]]); };
    go[3] = function (mv) {
      var a = L(3, '@comes'), b = L(3, '@oldest');
      k.fly('cp4', mv, [[0, [150, 60], 0], [a, [150, 60], 0, 'ease-out'], [a + 300, [150, 60], 1], [Math.max(a + 310, b + 500), [150, 60], 1, 'cubic-bezier(.4,.1,.3,1)'], [Math.max(a + 320, b + 1200), [0, 0], 1]]);
      k.fly('cp0', mv, [[0, [0, 0], 1], [b, [0, 0], 1, 'ease-in'], [b + 600, [-30, 150], 1], [b + 900, [-30, 170], 0]]);
      [1, 2, 3].forEach(function (q) { k.fly('cp' + q, mv, [[0, [0, 0], 1], [b + 400, [0, 0], 1, 'cubic-bezier(.4,.1,.3,1)'], [b + 1100, [-112, 0], 1]]); });
    };
    [4, 5, 6].forEach(function (n) { go[n] = function () { k.fly('cp4', false, [[0, [0, 0], 1]]); k.fly('cp0', false, [[0, [0, 0], 0]]); [1, 2, 3].forEach(function (q) { k.fly('cp' + q, false, [[0, [-112, 0], 1]]); }); }; });
    return { s: s, go: go };
  };

  // step 5: the way home
  S[5] = function () {
    var a = at(R, 4, -30), b = at(R, 74, 10), s = t.room({ on: 0 }) + t.bed({ on: 0 }, { clip: 1 }), P1 = [630, 300], P2 = [956, 226], y0 = 112;
    s += part(k.halo(a[0], a[1], 40, 19) + draw('OnCrutches', a[0], a[1], R.f, { who: t.N }), KP({ on: 0, now: ['1@nina', '2@she', '5@she'] })) + t.nurse({ on: 1, now: ['3@nurse', '6@nurse'], wait: 0 }, { pose: 'stand' }, 74, 10);
    s += nameTag('Nina', 170, 520, [a[0] - 4, a[1] + 4], { on: 1, off: '5@cannot', now: ['1@nina'], wait: '@nina' }) + nameTag('Stairs: not yet', 182, 520, [a[0] - 4, a[1] + 4], { on: 5, now: ['5@climb'], wait: '@cannot+450' }) + nameTag('Nurse', 540, 556, [b[0] + 4, b[1] + 6], { on: 1, now: ['3@nurse', '6@nurse'], wait: 0 });
    s += t.paper(P1[0], y0, P1[1], 252, 'On the clipboard', '#A38D70', { on: 2, now: ['2@four'], wait: '@last' });
    s += [['9', 'Sleeps well', L(2, '@pages')], ['10', 'Little pain', '@little'], ['11', 'Walks on crutches', '@walks'], ['12', 'No fever', L(2, '@crutches')]].map(function (q, i) { var y = y0 + 98 + i * 42; return part('<rect class="hl" x="' + (P1[0] + 12) + '" y="' + (y - 28) + '" width="' + (P1[1] - 24) + '" height="40" rx="8"/>' + text(P1[0] + 26, y, q[0], { c: 'k' }) + text(P1[0] + 66, y, q[1]), KP({ on: 2, now: i === 1 ? ['2@little'] : i === 2 ? ['2@walks'] : [], wait: q[2] })); }).join('');
    s += t.paper(P2[0], y0, P2[1], 252, 'Ready to go', '#5F9A93', { on: 3, now: ['3@prepares'], wait: '@nurse' });
    s += [['Crutches', '@prepares'], ['Medicine', '@everything'], ['Taxi at 2:00', '@taxi']].map(function (q, i) { var y = y0 + 98 + i * 46; return part(text(P2[0] + 24, y, q[0]) + k.tick(P2[0] + P2[1] - 34, y - 8), KP({ on: 3, wait: q[1] })); }).join('');
    s += t.paper(630, 408, 330, 156, 'Page 2', t.BRICK, { on: 4, now: ['4@page'], wait: '@page' }) + t.row(630, 502, 330, 'Home: third floor', '', { on: 4, now: ['4@third'], wait: '@third' }, 1) + t.row(630, 544, 330, 'No lift in the house', '', { on: 4, now: ['4@lift'], wait: '@house' }, 1);
    s += part(k.halo(1090, 566, 104, 52) + draw('HomeHouse', 1090, 550, 1.2, { flats: 1 }), KP({ on: 4, now: ['4@house'], wait: '@lives' })) + part(arrow('M968,496 H1014', [1026, 496], t.BRICK), { on: 4, cls: 'draw keep', wait: '@third' });
    s += part(label(0, 612, 'Not on the clipboard', null, { left: 630 }), { on: 6, now: ['6@left'], wait: '@left' });
    return { s: s };
  };

  // step 6: the ward doctor reads the full file
  S[6] = function () {
    var d = at(R, 2, 6), s = t.room({ on: 0 }, 'WardOffice'), i, w = 78, h = 84, dk = function (f, o) { return part(k.halo(d[0], d[1], 86, 42) + draw('WardDesk', d[0], d[1], R.f, Object.assign({ who: t.DOC }, f)), KP(o)); };
    s += dk({}, { on: 0, off: '3@page', now: ['1@file', '2@doctor'] }) + dk({ open: 1 }, { on: 3, now: ['3@doctor', '5@person'], wait: '@page' }) + nameTag('Ward doctor', 460, 580, [d[0] + 22, d[1] + 12], { on: 1, now: ['1@doctor', '2@doctor', '5@person'], wait: '@doctor' });
    s += t.line(PX, 130, 'The full file', { on: 1, wait: '@full' }, bold);
    for (i = 0; i < 12; i++) { var x = PX + (i % 6) * 88, y = 146 + Math.floor(i / 6) * 96; s += part('<rect class="hl" x="' + (x - 4) + '" y="' + (y - 4) + '" width="' + (w + 8) + '" height="' + (h + 8) + '" rx="8"/>' + t.pg(x, y, w, h, i + 1, i === 1 ? t.BRICK : BLUE, i === 1 ? '#FBF1ED' : ''), KP({ on: 1, now: i === 1 ? ['2@pages', '3@page', '5@pages'] : ['2@pages', '5@pages'], wait: L(1, '@full') + i * 70 })); }
    s += part(label(0, 372, 'Page 2: third floor, no lift', null, { left: PX }), { on: 3, now: ['3@third'], wait: '@third' });
    s += part(k.halo(770, 556, 92, 46) + draw('StairStep', 770, 556, 1.7), KP({ on: 4, now: ['4@stairs'], wait: '@first' })) + part(k.halo(870, 600, 36, 17) + draw('OnCrutches', 870, 604, 1.3, { who: t.N, flip: 1 }), KP({ on: 4, now: ['4@nina'], wait: '@nina' }));
    s += t.card(950, 440, 232, 118, { on: 4, now: ['4@home'], wait: '@goes' }, '#5F9A93') + t.line(974, 482, 'Taxi at 2:00,', { on: 4, wait: '@goes' }) + t.line(974, 520, 'one day later', { on: 4, wait: '@later' }, bold);
    return { s: s };
  };

  // step 7: each part has its place
  S[7] = function () {
    var X = 85, W = 430, X2 = 660, W2 = 522, y0 = 200, g = 80, s = t.card(X, 108, W, 456, { on: 1, wait: 0 }) + t.card(X2, 108, W2, 456, { on: 1, wait: '@model' }) + t.line(X + 124, 148, 'The hospital', { on: 1, wait: 0 }, bold) + t.line(X2 + 98, 148, 'A model', { on: 1, wait: '@model' }, bold);
    var fig = function (x, y, f) { return '<g transform="translate(' + x + ' ' + (y + 34) + ') scale(.86)">' + P0(f) + '</g>'; }, P0 = function (f) { return PRO.K.Figure(0, 0, f); }, y = function (i) { return y0 + i * g; };
    var tk = function (x, yy, c) { return '<rect x="' + (x - 15) + '" y="' + (yy - 15) + '" width="30" height="30" rx="7" fill="' + (c || '#fff') + '" stroke="' + BLUE + '" stroke-width="1.6"/>'; }, bars = function (x, yy, list) { return list.map(function (c, i) { return '<rect x="' + (x + i * 9) + '" y="' + (yy - 12) + '" width="7" height="24" rx="2" fill="' + c + '"/>'; }).join(''); };
    var D = '#E3E8F1', ic = [t.pg(X + 40, y(0) - 27, 40, 54, ''), fig(X + 44, y(1), t.NURSE) + fig(X + 78, y(1), Object.assign({}, t.NURSE, { hair: '#8A4B2E' })), '<g transform="translate(' + (X + 60) + ' ' + (y(2) - 28) + ') scale(1.7)">' + PRO.clipFace(0, 1, 1) + '</g>', fig(X + 60, y(3), t.DOC), t.pg(X + 50, y(4) - 30, 38, 50, '') + t.pg(X + 42, y(4) - 26, 38, 50, '') + t.pg(X + 34, y(4) - 22, 38, 50, '')];
    var cx = X2 + 50, i2 = [tk(cx, y(0), '#DCE5F4'), bars(cx - 31, y(1), [D, D, D, NAVY, NAVY, NAVY, NAVY]), [0, 1, 2, 3].map(function (i) { return '<rect x="' + (cx - 33 + i * 17) + '" y="' + (y(2) - 12) + '" width="15" height="24" rx="3" fill="#fff" stroke="' + NAVY + '" stroke-width="1.6"/>'; }).join(''), bars(cx - 31, y(3), [NAVY, NAVY, NAVY, NAVY, NAVY, NAVY, NAVY]), [0, 1, 2, 3].map(function (i) { return '<rect x="' + (cx - 34 + i * 12) + '" y="' + (y(4) - 12) + '" width="10" height="24" rx="3" fill="#fff" stroke="' + NAVY + '" stroke-width="1.6"/>'; }).join('') + arrow('M' + (cx + 16) + ',' + y(4) + ' H' + (cx + 20), [cx + 31, y(4)], NAVY, { k: .8 })];
    [['A page', 'Token', '', 2, '@page', '@token', []], ['The nurses', 'Window layer', 'reads the last few', 3, '@nurses', '@window', []], ['The clipboard', 'Its memory', 'a fixed number of places', 4, '@clipboard', '@memory', ['7@memory']], ['The ward doctor', 'Global layer', 'reads all tokens before', 5, '@doctor', '@global', []], ['The full file', 'Its memory', 'grows with each token', 6, '@file', '@memory', ['7@memory']]].forEach(function (q, i) {
      var n = q[3], w = k.tw2(q[1], 24, 650);
      s += part('<rect class="hl" x="' + (X + 108) + '" y="' + (y(i) - 25) + '" width="' + (W - 122) + '" height="50" rx="8"/>' + ic[i] + text(X + 124, y(i) + 8, q[0]), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 + 88) + '" y="' + (y(i) - 25) + '" width="' + (W2 - 100) + '" height="50" rx="8"/>' + i2[i] + text(X2 + 98, y(i) + 8, q[1], B) + (q[2] ? text(X2 + 98 + w + 14, y(i) + 8, q[2]) : ''), KP({ on: n, now: [n + q[5]].concat(q[6]), wait: q[5] }));
      s += part(arrow('M' + (X + W + 12) + ',' + y(i) + ' H' + (X2 - 28), [X2 - 14, y(i)], NAVY), { on: n, cls: 'draw keep', wait: q[5] });
    });
    s += part(label(0, 612, 'The memory of a layer: KV cache', null, { right: X2 + W2 }), { on: 7, now: ['7@kv'], wait: '@called' });
    return { s: s };
  };
})();
