/* Steps 10 and 11: the two counts by hand. The field has 64 rounds. A round has three tries, and each try is right three times out of four:
   try 1 is wrong in the last two columns, try 2 in the last two rows, try 3 in each second place of each second row. So both counts are exact: 27 rounds with three right tries, 1 round with three wrong tries. */
(function () {
  var k = KIT, S = k.S, g = k.gym, w = k.work, n = k.nums, C = n.C, part = k.part, text = k.text, L = k.when, KP = w.KP, B = w.B, X = 88, Y0 = 112, P = 48, Z = 44, RX = 540;
  var ok = function (i, t) { var c = i % 8, r = Math.floor(i / 8); return t === 0 ? c < 6 : t === 1 ? r < 6 : !(r % 2 && c % 2); };
  // one round: its field and its three tries. kind: '' open, 'g' green, 'x' red now, 'p' was red, 'w' white; m = the number of tries that are shown
  var cell = function (i, kind, m) {
    var x = X + i % 8 * P, y = Y0 + Math.floor(i / 8) * P, F = { '': ['#F6F8FC', '#C3CDDF'], w: ['#FFFFFF', '#C3CDDF'], g: ['#CFE8D8', '#3F8F5F'], x: ['#EFB9AA', '#B5452C'], p: ['#FAF2EF', '#E0BDB2'] }[kind], s = '<rect class="own" x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (Z - 2) + '" height="' + (Z - 2) + '" rx="8" fill="' + F[0] + '" stroke="' + F[1] + '" stroke-width="' + (kind === 'g' || kind === 'x' ? 2.2 : 1.4) + '"/>', t;
    for (t = 0; t < 3; t++) s += '<circle class="own" cx="' + (x + 10 + t * 12) + '" cy="' + (y + 22) + '" r="4.6" fill="' + (t >= m ? '#fff' : kind === 'p' ? '#D9A595' : ok(i, t) ? '#2F7D55' : '#B5452C') + '" stroke="' + (t >= m ? '#C3CDDF' : 'none') + '" stroke-width="1.4"/>';
    return s;
  };
  var field = function (test, kind, m, o) { for (var i = 0, s = ''; i < 64; i++) if (test(i)) s += cell(i, kind, m); return part(s, KP(o)); };
  var frame = function (cols, rows, c0, r0, o) { return part('<rect class="own" x="' + (X + c0 * P - 4) + '" y="' + (Y0 + r0 * P - 4) + '" width="' + (cols * P + 4) + '" height="' + (rows * P + 4) + '" rx="12" fill="none" stroke="#4680DB" stroke-width="4"/>', KP(o)); };
  var open = function (x, y, o) { return part('<rect class="own" x="' + x + '" y="' + (y - 22) + '" width="74" height="44" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + 37, y + 8.2, '?', { a: 'middle', s: 'font-weight:650' }) + text(x - 22, y + 9, '=', { a: 'middle', s: 'font-weight:650;font-size:26px;fill:#4A5876' }), KP(o)); };
  // one line: name, rounds x share = rounds. o: the times of the four parts; ask: the times of the open result
  var line = function (y, name, a, q, b, ca, cb, o, ask, say, os) { return w.txt(RX, y + 8, name, o[0], B) + n.eq(RX + 84, y, [{ v: a, w: 74, c: ca, o: o[0] }, '×', { v: q, w: 74, c: C.ochre, o: o[1] }, '=', { v: b, w: 74, c: cb, o: o[2] }]) + (ask ? open(RX + 84 + 240, y, ask) : '') + w.txt(RX + 424, y + 8, say, os || o[2], { c: 'k' }); };
  var boxes = function (x, y, list) { return list.map(function (v, i) { return g.box(x + i * 40, y, v); }).join(''); };
  var card = function (y, h, o) { return part('<rect class="sheet" x="' + RX + '" y="' + y + '" width="644" height="' + h + '" rx="12"/>', KP(o)); };
  var Y = [246, 324, 402], all = function () { return true; }, r1 = function (i) { return ok(i, 0); }, r2 = function (i) { return ok(i, 0) && ok(i, 1); }, r3 = function (i) { return r2(i) && ok(i, 2); };
  var w1 = function (i) { return !ok(i, 0); }, w2 = function (i) { return w1(i) && !ok(i, 1); }, w3 = function (i) { return w2(i) && !ok(i, 2); }, but = function (a, b) { return function (i) { return a(i) && !b(i); }; };

  S[10] = function () {
    var s = '', T = '3/4';
    s += card(Y0, 76, { on: 0 }) + w.txt(RX + 24, 158, 'One try is right', { on: 0, now: ['1@right'] }, B) + part(boxes(RX + 236, 150, [1, 1, 1, 0]), KP({ on: 1, wait: '@three' })) + w.txt(RX + 396, 158, '3 of 4', { on: 1, wait: '@four' }) + w.txt(RX + 484, 158, '= 75%', { on: 1, wait: '@seventy' }, B);
    s += field(all, '', 0, { on: 2, wait: 0 }) + w.txt(X, 532, '64 rounds, three tries in each', { on: 2, wait: '@sixty' }, B) + w.note(1184, 640, 'Example: each try is right at 75%', { on: 2 }, 'end');
    // which rounds have only right tries so far
    s += field(r1, 'g', 1, { on: 3, wait: '@right' }) + field(w1, 'x', 1, { on: 3, wait: L(3, '@right', 0) + 500 }) + field(w1, 'p', 1, { on: 4, wait: '@only' });
    s += frame(6, 8, 0, 0, { on: 4, off: '6@thirty', wait: '@forty' });
    s += field(r2, 'g', 2, { on: 6, wait: '@thirty' }) + field(but(r1, r2), 'x', 2, { on: 6, wait: L(6, '@thirty', 0) + 300 }) + field(but(r1, r2), 'p', 2, { on: 7, wait: '@third' }) + frame(6, 6, 0, 0, { on: 7, off: '8@twenty', wait: '@thirty' });
    s += field(r3, 'g', 3, { on: 8, wait: '@twenty' }) + field(but(r2, r3), 'x', 3, { on: 8, wait: L(8, '@twenty', 0) + 300 }) + field(but(r2, r3), 'p', 3, { on: 9, wait: 0 });
    s += line(Y[0], 'Try 1', 64, T, 48, C.blue, C.green, [{ on: 3, now: [], wait: 0 }, { on: 3, now: ['3@quarters', '10@three'], wait: '@quarters' }, { on: 3, now: ['3@forty', '4@forty'], wait: '@forty' }], 0, 'right in try 1');
    s += line(Y[1], 'Try 2', 48, T, 36, C.green, C.green, [{ on: 5, now: ['6@forty'], wait: '@second' }, { on: 5, now: ['5@quarters', '6@quarters', '10@three'], wait: '@quarters' }, { on: 6, now: ['6@thirty'], wait: '@thirty' }], { on: 5, off: '6@thirty', wait: '@quarters' }, 'right in tries 1 and 2');
    s += line(Y[2], 'Try 3', 36, T, 27, C.green, C.green, [{ on: 7, now: ['7@thirty'], wait: '@third' }, { on: 7, now: ['7@quarters', '10@three'], wait: '@quarters' }, { on: 8, now: ['8@twenty'], wait: '@twenty' }], { on: 7, off: '8@twenty', wait: '@quarters' }, 'all three are right');
    s += n.eq(RX + 84, 492, [{ v: 27, w: 74, c: C.green, o: { on: 8, now: [], wait: '@twenty#2' } }]) + w.txt(RX + 174, 500, 'of', { on: 8, wait: '@of' }) + n.eq(RX + 210, 492, [{ v: 64, w: 74, c: C.blue, o: { on: 8, now: [], wait: '@sixty' } }, '=', { v: '42%', w: 90, big: 1, o: { on: 9, now: ['9@forty'], wait: '@forty' } }]);
    s += n.eq(X, 592, [{ v: T, w: 74, c: C.ochre, o: { on: 10, wait: '@three' } }, '×', { v: T, w: 74, c: C.ochre, o: { on: 10, wait: L(10, '@three', 0) + 250 } }, '×', { v: T, w: 74, c: C.ochre, o: { on: 10, wait: L(10, '@three', 0) + 500 } }]) + w.ltag('pass^3: pass to the power of three', X + 340, 592, { on: 10, now: ['10@pass'], wait: '@name' });
    return { s: s, dy: 0 };
  };

  S[11] = function () {
    var s = '', T = '1/4';
    s += card(Y0, 98, { on: 0 }) + w.txt(RX + 24, 152, 'At least one try is right', { on: 0, now: ['1@least'] }, B) + part(boxes(RX + 344, 144, [0, 1, 0]), KP({ on: 1, wait: '@least' })) + w.txt(RX + 484, 152, 'pass@3', { on: 1, now: ['1@pass'], wait: '@pass' }, B);
    s += w.txt(RX + 24, 194, 'Opposite: all three wrong', { on: 2, now: ['2@wrong'], wait: '@opposite' }, B) + part(boxes(RX + 344, 186, [0, 0, 0]), KP({ on: 2, wait: '@three' })) + w.txt(RX + 484, 194, 'count these', { on: 2, wait: '@wrong' }, { c: 'k' });
    s += field(all, '', 0, { on: 0 }) + w.txt(X, 532, '64 rounds, three tries in each', { on: 0 }, B) + w.note(1184, 640, 'Example: each try is right at 75%', { on: 0 }, 'end');
    // which rounds have only wrong tries so far; the others wait in white
    s += field(r1, 'w', 1, { on: 3, wait: L(3, '@wrong', 0) + 200 }) + field(w1, 'x', 1, { on: 3, wait: '@wrong' }) + frame(2, 8, 6, 0, { on: 4, off: '4@four', wait: '@sixteen' });
    s += field(but(w1, w2), 'w', 2, { on: 4, wait: '@four' }) + field(w2, 'x', 2, { on: 4, wait: '@four' }) + frame(2, 2, 6, 6, { on: 5, off: '5@one#2', wait: '@four' });
    s += field(but(w2, w3), 'w', 3, { on: 5, wait: '@one#2' }) + field(w3, 'x', 3, { on: 5, wait: '@one#2' }) + field(but(all, w3), 'g', 3, { on: 6, wait: '@sixty' });
    s += line(Y[0] + 14, 'Try 1', 64, T, 16, C.blue, C.clay, [{ on: 3, now: [], wait: 0 }, { on: 3, now: ['3@quarter'], wait: '@quarter' }, { on: 3, now: ['3@sixteen', '4@sixteen'], wait: '@sixteen' }], 0, 'wrong in try 1');
    s += line(Y[1] + 14, 'Try 2', 16, T, 4, C.clay, C.clay, [{ on: 4, now: ['4@sixteen'], wait: 0 }, { on: 4, now: ['4@quarter'], wait: '@quarter' }, { on: 4, now: ['4@four', '5@four'], wait: '@four' }], 0, 'wrong in tries 1 and 2');
    s += line(Y[2] + 14, 'Try 3', 4, T, 1, C.clay, C.clay, [{ on: 5, now: ['5@four'], wait: 0 }, { on: 5, now: ['5@quarter'], wait: '@quarter' }, { on: 5, now: ['5@one#2', '6@one'], wait: '@one#2' }], 0, 'all three are wrong');
    s += n.eq(RX + 84, 498, [{ v: 64, w: 74, c: C.blue, o: { on: 6, now: [], wait: '@only' } }, '−', { v: 1, w: 74, c: C.clay, o: { on: 6, now: ['6@one'], wait: '@one' } }, '=', { v: 63, w: 74, c: C.green, o: { on: 6, now: ['6@sixty'], wait: '@sixty' } }]) + w.txt(RX + 424, 506, 'at least one is right', { on: 6, wait: '@least' }, { c: 'k' });
    s += n.eq(RX + 84, 580, [{ v: 63, w: 74, c: C.green, o: { on: 7, now: [], wait: 0 } }]) + w.txt(RX + 174, 588, 'of', { on: 7, wait: '@of' }) + n.eq(RX + 210, 580, [{ v: 64, w: 74, c: C.blue, o: { on: 7, now: [], wait: '@sixty#2' } }, '=', { v: '98%', w: 90, big: 1, o: { on: 7, now: ['7@ninety'], wait: '@ninety' } }]);
    s += w.ltag('pass@3 = 98%', X, 588, { on: 7, now: ['7@ninety'], wait: '@ninety' });
    return { s: s, dy: 0 };
  };
})();
