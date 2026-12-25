/* Steps 1 to 8: the two rows of runs, the used car, the drive, the four papers, the pairs, the table, the letters, one letter. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, G = t.G, BAD = t.BAD, MIA = t.MIA, MID = { a: 'middle' }, MB = { a: 'middle', s: 'font-weight:650' };
  var PB = ['#DCE5F4', '#8DA3C4'], PG = ['#E6EFE6', GREEN], PR = ['#F4E2DD', RED];
  var ghost = function (x, y, w, h, o) { return ''; };
  t.ghost = ghost;
  // 40 cells in two lines of 20
  t.forty = function (x, y, n, st, o) { var a = '', i; for (i = 0; i < 40; i++) { var cx = x + 16 + (i % 20) * 34, cy = y + 16 + Math.floor(i / 20) * 34; a += part(k.cell(cx, cy, 'off', 28), KP({ on: 0 })) + part(k.cell(cx, cy, st(i), 28), KP({ on: o.on, wait: L(o.on, o.wait) + i * 22 })); } return a; };

  S[1] = function () {
    var s = '';
    s += t.txt(96, 146, 'The helper at the start', { on: 0, now: ['2@start'] }, B) + t.forty(96, 162, 8, function (i) { return i < 8 ? 'ok' : 'bad'; }, { on: 2, wait: '@eight' }) + part(text(800, 208, '8 of 40', { s: 'font-size:34px;font-weight:650' }), KP({ on: 2, wait: '@forty' }));
    s += t.txt(96, 296, 'The helper now', { on: 0, now: ['3@now'] }, B) + t.forty(96, 312, 36, function (i) { return i < 36 ? 'ok' : 'bad'; }, { on: 3, wait: '@solves' }) + part(text(800, 358, '36 of 40', { s: 'font-size:34px;font-weight:650' }), KP({ on: 3, wait: '@number' }));
    s += t.who(MIA, 1070, 440, 2.1, { on: 0, now: ['1@mia', '5@mia'] }, {}, 'Mia');
    s += t.paper(96, 430, 680, 130, 'The rules', '#84749B', { on: 4, wait: 0, now: ['4@rules', '4@rules#2'] }) + t.txt(122, 530, 'Fields, dates, amounts', { on: 4, wait: '@comes' }) + t.ok(410, 522, { on: 4, wait: '@comes' }) + t.txt(480, 530, 'A sentence', { on: 4, wait: '@understand' }) + t.no(740, 522, { on: 4, wait: '@sentence' });
    s += t.tag('Can Mia trust this number?', 640, 612, { on: 5, now: ['5@trust', 6], wait: 0 });
    return { s: s };
  };

  var R = { x: 400, y: 380, f: 1.32 }, a = function (u, v) { return t.at(R, u, v, 0); };
  var shop = function (o) { return t.pic('Workshop', R.x, R.y, R.f, o); };
  S[2] = function () {
    var c = a(-14, 6), z = a(76, -44), q = a(-34, -56), s = '', X = 780, W = 404;
    s += shop({ on: 0 }) + t.pic('Car', c[0], c[1], 2, { on: 0, now: ['1@car', '2@car', '5@car'] }, {}, [90, 44]);
    s += part(k.halo(q[0], q[1], 40, 19) + draw('Inspector', q[0], q[1], 1.6, {}), KP({ on: 0, now: ['2@inspector'] })) + t.tag('Inspector', 160, 572, { on: 0, now: ['2@inspector'] });
    s += part(k.halo(z[0], z[1], 40, 19) + draw('Figure', z[0], z[1], 1.6, MIA), KP({ on: 0, now: ['1@mia', '1@she'] })) + t.tag('Mia', z[0] + 90, z[1] - 24, { on: 0, now: ['1@mia', '1@she'] });
    s += t.paper(X, 116, W, 400, 'The list: 40 points', '#84749B', { on: 0, now: ['2@list'] }) + [['Brakes', '@brakes', 3, 1], ['Lights', '@lights', 3, 1], ['Tyres', '@tyres', 3, 1], ['Spare wheel', '@four', 4, 0], ['Mirror', '@open', 4, 0]].map(function (q, i) { return t.txt(X + 26, 222 + i * 54, q[0], { on: 0 }) + (q[3] ? t.ok : t.no)(X + W - 44, 214 + i * 54, { on: q[2], wait: q[1] }); }).join('') + t.txt(X + 26, 492, '36 ticks, 4 open', { on: 4, wait: '@thirty' }, B);
    s += t.tag('It sounds like a good car', X + W / 2, 572, { on: 5, now: ['5@good'], wait: '@good' }) + t.note(1184, 630, 'Example points', { on: 0 }, 'end');
    return { s: s };
  };

  S[3] = function () {
    var s = '', X = 780, W = 404, r = { x: 400, y: 350, f: 1.35 }, c0 = t.at(r, -36, 14, 0), c1 = t.at(r, 26, 14, 0);
    s += t.pic('StopStreet', r.x, r.y, r.f, { on: 0 }) + part(k.halo(c0[0], c0[1], 90, 44) + draw('Car', c0[0], c0[1], 2.1, {}), KP({ on: 0, off: '1@ten', now: ['1@mia'] })) + part(k.halo(c1[0], c1[1], 90, 44) + draw('Car', c1[0], c1[1], 2.1, {}), KP({ on: 1, wait: '@ten', now: ['2@heater', '5@drives'] }));
    s += t.tag('Mia drives', 230, 520, { on: 0, now: ['1@drives', '5@drives'] }) + part([0, 1, 2].map(function (i) { return '<path d="M' + (c1[0] + 26 + i * 24) + ',' + (c1[1] - 92) + ' q-9,-12 0,-24 t0,-24" fill="none" stroke="#6E9BC4" stroke-width="4" stroke-linecap="round"/>'; }).join(''), KP({ on: 2, wait: '@blows' })) + t.tag('Cold air', c1[0] + 50, c1[1] - 176, { on: 2, now: ['2@cold'], wait: '@cold' });
    s += t.paper(X, 116, W, 300, 'The list: 40 points', '#84749B', { on: 0, now: ['3@list', '4@list', '5@list'] }) + ['Brakes', 'Lights', 'Tyres'].map(function (q, i) { return t.txt(X + 26, 216 + i * 46, q, { on: 0 }) + t.ok(X + W - 44, 208 + i * 46, { on: 0 }); }).join('') + t.txt(X + 26, 380, 'Heater?', { on: 3, wait: '@heater' }, BAD) + t.txt(X + W - 26, 380, 'no line', { on: 3, wait: '@no' }, Object.assign({ a: 'end' }, BAD));
    s += t.block(X, 450, W, 62, 'It sees only what is on it', '#F4E2DD', RED, { on: 4, now: ['4@only'], wait: '@only' }) + t.block(X, 534, W, 62, 'Trust the list, and drive', '#E6EFE6', GREEN, { on: 5, now: ['5@trusts'], wait: '@trusts' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', c = a(-14, 6), z = a(70, -44), P = [['1  The list', '36 of 40', 2, '@list', '#84749B'], ['2  The drive', 'the heater is cold', 2, '@drive', RED], ['3  The signature', 'the car of that day', 3, '@signature', GREEN], ['4  The note', 'open, or not looked at', 5, '@note', '#5E9698']];
    s += shop({ on: 0 }) + t.pic('Car', c[0], c[1], 2, { on: 0, now: ['1@car', '4@car'] }, {}, [90, 44]) + part(k.halo(z[0], z[1], 40, 19) + draw('Figure', z[0], z[1], 1.6, MIA), KP({ on: 0, now: ['1@she', '2@she'] })) + t.tag('Mia', z[0] + 90, z[1] - 24, { on: 0, now: ['1@she', '2@she'] });
    s += P.map(function (q, i) { var y = 124 + i * 116; return ghost(800, y, 384, 96, { on: 0, off: q[2], wait: L(q[2], q[3]) }) + t.card(800, y, 384, [q[0], q[1]], { on: q[2], wait: q[3], now: [q[2] + q[3]].concat(i === 2 ? ['4@good'] : []) }, q[4]); }).join('');
    s += t.tag('An accident: the signature is old', 400, 624, { on: 4, now: ['4@accident'], wait: '@accident' });
    return { s: s };
  };

  S[5] = function () {
    var s = t.txt(290, 132, 'The car', { on: 0 }, B) + t.txt(740, 132, 'The helper', { on: 0 }, B), rows = [['The list', 'The rules, with the score', 2, '@rules', '@list', PB], ['The first drive', 'A person reads the letters', 3, '@person', '@drive', PG], ['The signature', 'A pass for one exact report', 4, '@pass', '@signature', PG], ['The note', 'The hand-over and the limits', 5, '@person', '@note', PB]];
    var ic = [function (x, y) { return '<rect x="' + (x - 24) + '" y="' + (y - 32) + '" width="48" height="62" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.8"/>' + [0, 1, 2].map(function (i) { return '<path d="M' + (x - 16) + ',' + (y - 16 + i * 16) + ' l4,4 l7,-8" fill="none" stroke="' + GREEN + '" stroke-width="2.6"/><path d="M' + (x + 2) + ',' + (y - 16 + i * 16) + ' h14" stroke="#8793AC" stroke-width="2.4"/>'; }).join(''); }, function (x, y) { return draw('Car', x, y + 16, 1, {}); }, function (x, y) { return '<rect x="' + (x - 36) + '" y="' + (y - 24) + '" width="72" height="48" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.8"/><path d="M' + (x - 24) + ',' + (y + 4) + ' q7,-20 12,-4 t11,-3 t10,1 t13,-5" fill="none" stroke="' + NAVY + '" stroke-width="2.6" stroke-linecap="round"/><path d="M' + (x - 26) + ',' + (y + 13) + ' h52" stroke="#AEB8CB" stroke-width="1.6"/>'; }, function (x, y) { return '<rect x="' + (x - 24) + '" y="' + (y - 28) + '" width="48" height="56" rx="4" fill="#F1F3F7" stroke="#8793AC" stroke-width="1.8"/>' + [0, 1, 2, 3].map(function (i) { return '<path d="M' + (x - 14) + ',' + (y - 14 + i * 10) + ' h' + [28, 22, 28, 14][i] + '" stroke="#8793AC" stroke-width="2.4"/>'; }).join(''); }];
    rows.forEach(function (q, i) {
      var y = 208 + i * 116;
      s += part(ic[i](176, y), KP({ on: 0 })) + t.block(290, y - 30, 280, 60, q[0], '#fff', '#AEB8CB', { on: 0, now: [q[2] + q[4]] }) + t.ar('M590,' + y + ' H702', [716, y], { on: q[2], wait: Math.max(L(q[2], q[3]), L(q[2], q[4])) + 150 }) + t.block(740, y - 30, 444, 60, q[1], q[5][0], q[5][1], { on: q[2], wait: q[3], now: [q[2] + q[3]] });
    });
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 96, W = 1088, cx = [560, 830, 1130], rows = [['Solved', '8', '36', 4, '@eight', '@thirty', G], ['Wrong, and sent out', '20', '0', 5, '@twenty', '@zero', G], ['Stopped', '12', '4', 5, '@rules', '@rules', B], ['Tokens for one solved case', '40,128', '1,660', 6, '@case', '@fewer', G]];
    s += t.paper(X, 112, W, 370, 'The same 40 runs', '#6E86AB', { on: 0, now: ['2@same'] }) + t.txt(cx[1], 158, 'Before', { on: 0, now: ['2@old'] }, Object.assign({ a: 'end' }, B)) + t.txt(cx[2], 158, 'After', { on: 0, now: ['2@new'] }, Object.assign({ a: 'end' }, B));
    s += rows.map(function (q, i) { var y = 232 + i * 66; return t.row(X, y, W, q[0], '', { on: 0, now: i === 2 ? [] : [q[3] + q[4]] }) + t.txt(cx[1], y, q[1], { on: q[3], wait: q[4] }, Object.assign({ a: 'end' }, B)) + t.txt(cx[2], y, q[2], { on: q[3], wait: q[5] }, Object.assign({ a: 'end' }, q[6])); }).join('');
    s += t.block(96, 514, 330, 66, '20 cases, 2 runs each', '#DCE5F4', '#8DA3C4', { on: 3, now: ['3@twenty'], wait: '@twenty' }) + t.block(456, 514, 330, 66, 'Code does the sums', '#E6EFE6', GREEN, { on: 6, now: ['6@code'], wait: '@code' }) + t.block(816, 514, 368, 66, '8 cases kept back', '#F1F3F7', '#8793AC', { on: 7, now: ['7@eight', '7@kept'], wait: '@eight' });
    s += t.tag('A fair number', 640, 618, { on: 1, now: ['1@fair'], wait: '@fair' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', i, bad = { 9: 1, 28: 1, 29: 1 }, env = function (x, y, c, st) { return '<rect x="' + (x - 34) + '" y="' + (y - 23) + '" width="68" height="46" rx="6" fill="' + c + '" stroke="' + st + '" stroke-width="1.8"/><path d="M' + (x - 24) + ',' + (y - 9) + ' h40 M' + (x - 24) + ',' + y + ' h46 M' + (x - 24) + ',' + (y + 9) + ' h28" stroke="' + st + '" stroke-width="2.2" stroke-linecap="round"/>'; };
    for (i = 0; i < 32; i++) { var x = 134 + (i % 8) * 86, y = 226 + Math.floor(i / 8) * 72; s += part(env(x, y, '#fff', '#8DA3C4'), KP(bad[i] ? { on: 0, off: '6@three' } : { on: 0 })) + (bad[i] ? part(env(x, y, '#F4E2DD', RED), KP({ on: 6, wait: '@three' })) : ''); }
    s = t.paper(84, 118, 712, 400, 'The letters', '#8DA3C4', { on: 0, now: ['1@letter', '3@letter', '2@letters'] }) + s;
    s += t.who(MIA, 1000, 400, 2.1, { on: 0, now: ['2@somebody'] }, {}, 'Mia');
    s += t.tag('32 letters', 260, 566, { on: 3, now: ['3@thirty'], wait: '@thirty' }) + t.tag('How many are wrong?', 560, 566, { on: 4, now: ['4@guess', '5@how'], wait: '@guess', off: '6@three' }) + t.tag('3 are wrong', 560, 566, { on: 6, now: ['6@three'], wait: '@three' }) + t.tag('All rules said yes', 1000, 566, { on: 6, now: ['6@passed'], wait: '@passed' });
    return { s: s };
  };

  S[8] = function () {
    var s = '';
    s += t.paper(96, 118, 700, 200, 'The fields of case C-16', '#5E9698', { on: 0, now: ['2@field'] }) + t.line(108, 214, 676, 'action: add_account', { on: 2, wait: '@add', now: ['2@add'] }) + t.txt(122, 288, 'What the customer needs', { on: 2, wait: '@exactly' }, G) + t.ok(750, 280, { on: 2, wait: '@exactly' });
    s += t.paper(96, 346, 700, 200, 'The letter', RED, { on: 3, wait: 0, now: ['3@letter'] }) + t.txt(122, 450, '... we propose a dispute ...', { on: 3, wait: '@propose' }, B) + part('<path d="M122,462 h278" stroke="' + RED + '" stroke-width="3"/>', KP({ on: 3, wait: '@dispute' })) + t.txt(122, 514, 'Nobody asked for it', { on: 4, wait: '@nobody' }, BAD) + t.no(750, 506, { on: 4, wait: '@nobody' });
    s += t.paper(830, 118, 354, 200, 'The rules', '#84749B', { on: 5, wait: 0, now: ['5@rules'] }) + t.txt(856, 222, 'Fields, dates, amounts', { on: 5, wait: '@fields' }) + t.txt(856, 276, 'No fault', { on: 5, wait: '@no' }, G) + t.ok(1140, 268, { on: 5, wait: '@no' });
    s += t.who(MIA, 1007, 520, 1.75, { on: 0, now: ['6@person'] }, {}, 0) + t.tag('A person sees it', 1007, 574, { on: 6, now: ['6@person'], wait: 0 }) + t.tag('One of the 3', 446, 596, { on: 1, now: ['1@one'], wait: '@one' });
    return { s: s };
  };
})();
