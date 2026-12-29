/* Steps 7 to 11: attention, the share of the right line by hand (5 tokens, 401 tokens, two lines with the same score), what a small share does. Step 16: why the question goes last */
(function () {
  var k = KIT, S = k.S, t = k.c4, w = k.work, n = k.nums, KP = w.KP, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, C = t.C, IO = 'cubic-bezier(.4,0,.3,1)', PALE = '#DCE5F4', GREY = '#C9D3E6', CLAY = '#C07F6E', GRN = '#6F9A6B', PX = 820, PW = 364;
  function m(on, wait, off, now) { return { on: on, wait: wait || 0, off: off || 99, now: now || [] }; }
  // the table of the shares: the same place and form in steps 8, 9 and 11 (and in the lesson "Attention")
  function tab(rows, rh, first) { return n.table({ rh: rh, x: 96, y: 112, w: 700, cols: [{ t: first || 'Token', x: 24, a: 'start' }, { t: 'Score', x: 224, w: 74 }, { t: 'Above zero', x: 352, w: 84 }, { t: 'Share', x: 586, w: 84 }], rows: rows }); }
  function dot(T, r, c) { return '<rect x="' + (T.X(0) - 2) + '" y="' + (T.Y(r) - 10) + '" width="20" height="20" rx="5" fill="' + c + '"/>'; }
  // the names of the rows with the colour of their token
  function names(T, R, o, hl) { return R.map(function (q, r) { return part('<rect class="hl" x="108" y="' + (T.Y(r) - 24) + '" width="676" height="48" rx="8"/>' + dot(T, r, q[1]) + text(T.X(0) + 30, T.Y(r) + 8.2, q[0], r ? {} : B), KP(Object.assign({}, o, { now: (hl || [])[r] || [] }))); }).join(''); }
  // the number above zero: blue for the right line, clay for the old one, pale for a token that does not match
  function big(T, r, v, c, o) { return part(n.chip(T.X(2), T.Y(r), 84, v, c), KP(o)); }
  function num(T, r, c, v, o) { return part(text(T.mid(c), T.Y(r) + 9.4, v, { a: 'middle', s: bold + ';font-size:26px' }), KP(o)); }
  function open(T, r, c, o) { return T.ask(r, c, o); }
  function sum(T, v, o, ring) { return T.sum(2, v, o) + (ring ? part('<rect class="own" x="' + (T.X(2) - 7) + '" y="' + (T.bottom - 1) + '" width="98" height="50" rx="13" fill="none" stroke="#4680DB" stroke-width="4"/>', KP(ring)) : ''); }
  function div(T, r, s, o) { return part(text(T.X(3) - 14, T.Y(r) + 8.2, s, { a: 'end' }), KP(o)); }
  // one bar for all the attention of one step. P = [[share, colour, text, options, colour of the text]]
  function all(y, name, P, o) { var x = 290, W = 894, p = 0; return part(text(96, y + 8.2, name, B) + '<rect x="' + x + '" y="' + (y - 20) + '" width="' + W + '" height="40" rx="8" fill="#EEF0F4"/>', KP(o)) + P.map(function (q) { var a = x + W * p, b = W * q[0]; p += q[0]; return part('<rect x="' + a + '" y="' + (y - 20) + '" width="' + (b - 2) + '" height="40" rx="8" fill="' + q[1] + '"/>' + (q[5] ? text(a + 14, y + 8.2, q[5], { s: bold }) : '') + (q[2] ? b > k.tw(q[2]) + 20 ? text(a + b / 2, y + 8.2, q[2], { a: 'middle', s: bold + ';fill:' + (q[4] || '#fff') }) : text(a + b + 14, y + 8.2, q[2], { s: bold }) : ''), KP(q[3] || o)); }).join(''); }
  function field(x, y, W, H, tag, o) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + W / 2, y + H / 2 + 8.2, tag, { a: 'middle', s: bold }), KP(o)); }

  // step 7: the attention is divided over the tokens
  S[7] = function () {
    var s = '', X = 96, W = 1088, seg = function (y, n, hot) { var i, g = '', q = W / n; for (i = 0; i < n; i++) g += '<rect x="' + (X + i * q + 1.5) + '" y="' + y + '" width="' + (q - 3) + '" height="44" rx="' + Math.min(6, q / 5) + '" fill="' + (i === hot ? NAVY : GREY) + '"/>'; return g; }, T = [], x = X;
    ['The', 'late', 'fee', 'is', '$25'].forEach(function (q) { var z = k.tw(q) + 30; T.push('<rect x="' + x + '" y="112" width="' + z + '" height="44" rx="8" fill="#fff" stroke="' + (q === '$25' ? NAVY : '#8793AC') + '" stroke-width="' + (q === '$25' ? 2 : 1.3) + '"/>' + text(x + z / 2, 142.2, q, { a: 'middle', s: q === '$25' ? bold : '' })); x += z + 10; });
    s += part(t.lines(X, 112, W, 4, 21, GREY), KP({ on: 0, off: '2@tokens' })) + part(t.lines(X, 196, W, 9, 21, GREY) + t.lines(X, 420, W, 9, 21, GREY), KP({ on: 1, off: '2@tokens', wait: '@long' })) + part(label(640, 402, 'One right line, in a long text'), { on: 1, off: '2@tokens', now: ['1@second'], wait: '@second' }) + T.map(function (q, i) { return part(q, KP({ on: 2, wait: L(2, '@tokens', 0) + i * 160 })); }).join('') + part(label(0, 134, 'Tokens: small pieces of text', null, { left: x + 24 }), { on: 2, now: ['2@tokens'], wait: '@tokens' });
    s += part((function () { var g = '', x0 = X, y0 = 316, i = 0, z; while (y0 < 620) { z = 34 + (i * 37) % 58; i++; if (x0 + z > X + W) { x0 = X; y0 += 44; continue; } g += '<rect x="' + x0 + '" y="' + y0 + '" width="' + z + '" height="34" rx="7" fill="#E3EAF5"/>'; x0 += z + 8; } return g; })(), KP({ on: 2, off: '4@fixed', now: ['3@all'], wait: L(2, '@tokens', 0) + 300 }));
    s += part(['Auto', 'Pay'].map(function (q, i) { return '<rect x="' + (96 + i * 84) + '" y="196" width="78" height="44" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.3"/>' + text(135 + i * 84, 226.2, q, { a: 'middle' }); }).join('') + label(0, 218, 'One word, two tokens', null, { left: 284 }), { on: 2, off: 3, now: ['2@part'], wait: '@part' });
    s += part('<rect x="' + (X + 1.5) + '" y="236" width="' + (W - 3) + '" height="44" rx="6" fill="' + GREY + '"/>', KP({ on: 3, off: '4@fixed', wait: '@attention' })) + part(text(X, 220, 'The attention for one word of the answer', B), KP({ on: 3, wait: '@attention' })) + part(label(0, 320, 'Always the same total', null, { left: X }), { on: 4, now: ['4@fixed'], wait: '@fixed' });
    s += part(text(X + W, 220, '5 tokens', { a: 'end' }) + seg(236, 5, 4), KP({ on: 4, wait: '@fixed' })) + part(text(X + W, 396, '60 tokens', { a: 'end' }) + seg(412, 60, 44), KP({ on: 4, wait: '@more' })) + part(label(0, 496, 'A smaller part for each one', null, { left: 790 }), { on: 4, now: ['4@smaller'], wait: '@smaller' });
    // the small text of the next step
    s += w.ltag('How much smaller?', X, 496, { on: 5, now: ['5@much'], wait: '@much' }) + part('<rect class="sheet" x="96" y="542" width="1088" height="84" rx="12"/>' + text(120, 592.2, 'A very small text', B) + [0, 1, 2, 3, 4].map(function (i) { return '<rect x="' + (370 + i * 56) + '" y="562" width="48" height="44" rx="8" fill="' + (i ? GREY : NAVY) + '"/>'; }).join('') + text(1056, 592.2, 'The share of the right line', { a: 'end' }), KP({ on: 5, wait: '@calculate' })) + field(1076, 562, 88, 44, '?', { on: 5, wait: L(5, '@calculate', 0) + 200 });
    return { s: s };
  };

  // the panel of step 8: a score becomes a number above zero. w02d5, step 16, has the same bars
  function rule(y, a, W, v, o) { return part('<rect class="hl" x="' + (PX + 12) + '" y="' + (y - 28) + '" width="' + (PW - 24) + '" height="56" rx="10"/><rect class="sheet" x="' + (PX + 24) + '" y="' + (y - 21) + '" width="60" height="42" rx="10"/>' + text(PX + 54, y + 9, a, { a: 'middle', s: bold + ';font-size:26px' }), KP(o[0])) + w.ar('M' + (PX + 94) + ',' + y + ' H' + (PX + 116), [PX + 128, y], o[1]) + part('<rect x="' + (PX + 142) + '" y="' + (y - 18) + '" width="' + W + '" height="36" rx="7" fill="#5B7FC0"/>' + text(PX + 156 + W, y + 9, v, { s: bold + ';font-size:26px' }), KP(o[1])); }
  // step 8: five tokens
  S[8] = function () {
    var s = '', R = [['The right line', NAVY]], T; for (var i = 0; i < 4; i++) R.push(['Other token', GREY]);
    T = tab(R.map(function (q) { return q[0]; }));
    s += T.sheet({ on: 0 }, 54) + T.head(0, { on: 0 }) + names(T, R, { on: 0 }, [['3@right', '6@right'], ['4@four'], ['4@four'], ['4@four'], ['4@four']]) + T.head(1, m(1, '@score')) + T.head(2, m(2, '@becomes')) + T.head(3, m(6, '@gets'));
    R.forEach(function (q, r) { var b = r ? 4 : 3, at = r ? L(4, '@score', 0) + r * 110 : L(3, '@score', 0); s += open(T, r, 1, { on: 1, off: b, wait: L(1, '@score', 0) + 100 + r * 60 }) + num(T, r, 1, r ? '0' : '3', { on: b, wait: at + (r ? 0 : 160) }) + open(T, r, 2, { on: 2, off: b, wait: L(2, '@becomes', 0) + 60 + r * 60 }) + big(T, r, r ? 1 : 20, r ? 0 : NAVY, { on: b, wait: r ? L(4, '@gets', 0) + r * 110 : '@twenty' }); });
    s += w.paper(PX, 112, PW, 394, 'From a score to a number', '#8DA3C4', { on: 1, wait: '@lesson' }) + w.ltag('Better match, higher score', PX + 20, 214, { on: 1, now: ['1@better'], wait: '@better' });
    s += rule(284, '3', 124, '20', [{ on: 2, now: ['2@three', '3@three'], wait: '@three' }, m(2, '@twenty')]) + rule(346, '0', 6.2, '1', [{ on: 2, now: ['2@zero#2', '4@zero'], wait: '@zero#2' }, m(2, '@one')]);
    s += w.txt(PX + 24, 416, 'Add all numbers', { on: 5, wait: '@add' }, B) + n.eq(PX + 24, 460, [{ v: '20', w: 60, c: NAVY, o: { on: 5, now: ['5@twenty'], wait: '@twenty' } }, '+', { v: '4 × 1', w: 88, o: { on: 5, now: ['5@four'], wait: '@four' } }, '=', { v: '24', w: 66, big: 1, o: { on: 5, now: ['5@is'], wait: '@is' } }]);
    s += sum(T, 24, m(5, '@is'), { on: 5, off: 6, wait: '@is' }) + T.ring(0, 2, { on: 5, off: '5@four', wait: '@twenty' }) + part('<rect class="own" x="' + (T.X(2) - 7) + '" y="' + (T.Y(1) - 26) + '" width="98" height="' + (3 * 54 + 52) + '" rx="13" fill="none" stroke="#4680DB" stroke-width="4"/>', KP({ on: 5, off: '5@is', wait: '@four' }));
    s += open(T, 0, 3, { on: 6, off: '6@eighty', wait: '@gets' }) + div(T, 0, '20 ÷ 24 =', { on: 6, wait: '@twenty' }) + part(n.chip(T.X(3), T.Y(0), 84, '83%', NAVY), KP({ on: 6, wait: '@eighty' })) + T.ring(0, 2, { on: 6, off: '6@eighty', wait: '@twenty' }) + part('<rect class="own" x="' + (T.X(2) - 7) + '" y="' + (T.bottom - 1) + '" width="98" height="50" rx="13" fill="none" stroke="#4680DB" stroke-width="4"/>', KP({ on: 6, off: '6@eighty', wait: '@twenty#2' }));
    s += all(560, 'All the attention', [[.83, NAVY, '83%', { on: 6, now: ['6@eighty'], wait: '@eighty' }], [.17, GREY, '', { on: 6, wait: '@eighty' }]], { on: 0 }) + w.note(1184, 618, 'Our example, rounded numbers', { on: 6, wait: '@eighty' }, 'end');
    return { s: s };
  };

  // step 9: four hundred other tokens
  S[9] = function () {
    var s = '', T = tab(['', '', '', '', '']), i, g = '', X = T.X(0), Y0 = T.Y(1) - 20, new1 = '1@become', o1 = { on: 0, off: new1 }, one = { on: 1, wait: '@become' };
    s += T.sheet({ on: 0 }, 54) + T.heads({ on: 0 }) + names(T, [['The right line', NAVY]], { on: 0 }, [['2@right', '6@line']]) + num(T, 0, 1, '3', { on: 0 }) + big(T, 0, 20, NAVY, { on: 0 });
    for (i = 1; i < 5; i++) s += part(dot(T, i, GREY) + text(X + 30, T.Y(i) + 8.2, 'Other token') + text(T.mid(1), T.Y(i) + 9.4, '0', { a: 'middle', s: bold + ';font-size:26px' }) + n.chip(T.X(2), T.Y(i), 84, 1), KP(o1));
    s += div(T, 0, '20 ÷ 24 =', o1) + part(n.chip(T.X(3), T.Y(0), 84, '83%', NAVY), KP(o1)) + T.sum(2, 24, o1);
    // the field: 40 columns, 10 rows
    for (i = 0; i < 400; i++) g += '<rect x="' + (X + i % 25 * 7.5).toFixed(1) + '" y="' + (Y0 + Math.floor(i / 25) * 9.6).toFixed(1) + '" width="5.7" height="7.4" rx="1.6" fill="#A9B8D3"/>';
    s += part('<rect class="hl" x="108" y="' + (Y0 - 12) + '" width="676" height="212" rx="10"/>' + g + text(X, Y0 + 184, '400 other tokens', B), KP(Object.assign({}, one, { now: ['1@four#2', '4@four', '7@each'] })));
    s += part(text(T.mid(1), Y0 + 80, '0', { a: 'middle', s: bold + ';font-size:26px' }) + text(T.mid(1), Y0 + 110, 'each', { a: 'middle', c: 'k' }) + n.chip(T.X(2), Y0 + 71, 84, 1) + text(T.mid(2), Y0 + 114, 'each', { a: 'middle', c: 'k' }), KP(one));
    s += T.ring(0, 1, { on: 2, off: '2@gets', wait: '@three' }) + T.ring(0, 2, { on: 2, off: 3, wait: '@twenty' }) + w.ltag('No change', T.X(3) - 106, T.Y(0), { on: 2, off: 3, now: ['2@change'], wait: '@change' });
    s += open(T, 0, 3, { on: 3, off: '5@five', wait: '@share' }) + div(T, 0, '20 ÷ 420 =', { on: 5, wait: '@twenty' }) + part(n.chip(T.X(3), T.Y(0), 84, '5%', CLAY), KP({ on: 5, now: ['5@five'], wait: '@five' })) + part(k.xmark(T.X(3) + 86, T.Y(0) - 18), KP({ on: 5, wait: L(5, '@five', 0) + 250 }));
    s += part('<rect class="own" x="' + T.X(2) + '" y="' + (T.bottom + 5) + '" width="84" height="38" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(T.mid(2), T.bottom + 32.2, '?', { a: 'middle', s: bold }) + text(T.X(2) - 22, T.bottom + 32.2, 'Sum', { a: 'end', s: bold }), KP({ on: 1, off: '4@sum', wait: '@become' })) + sum(T, 420, { on: 4, now: ['6@sum'], wait: '@sum' }, { on: 4, off: 5, wait: '@sum' });
    // the calculation at the right
    s += w.paper(PX, 112, PW, 394, 'Calculate it again', '#8DA3C4', { on: 0 }) + part(text(PX + 24, 212, 'The right line', B) + n.chip(PX + 276, 204, 64, 20, NAVY), KP({ on: 1, now: ['2@twenty'], wait: '@code' })) + w.txt(PX + 24, 262, 'The 400 other tokens', { on: 1, wait: '@become' }, B) + field(PX + 276, 234, 64, 40, '?', { on: 1, off: '4@is', wait: '@become' }) + part(n.chip(PX + 276, 254, 64, '400', '#7D8FB3'), KP({ on: 4, wait: '@is' }));
    s += n.eq(PX + 24, 320, [{ v: '400 × 1', w: 116, o: { on: 4, now: ['4@four'], wait: '@four' } }, '=', { v: '400', w: 74, c: '#7D8FB3', o: { on: 4, now: ['4@is'], wait: '@is' } }]) + n.eq(PX + 24, 386, [{ v: '400', w: 74, c: '#7D8FB3', o: { on: 4, now: [], wait: '@add' } }, '+', { v: '20', w: 62, c: NAVY, o: { on: 4, now: ['4@twenty'], wait: '@twenty' } }, '=', { v: '420', w: 78, big: 1, o: { on: 4, now: ['4@sum'], wait: '@sum' } }]);
    s += n.eq(PX + 24, 456, [{ v: '20', w: 62, c: NAVY, o: { on: 5, now: ['5@twenty'], wait: '@twenty' } }, '÷', { v: '420', w: 74, o: { on: 5, now: ['5@four'], wait: '@four' } }, '=', { v: '5%', w: 74, c: CLAY, o: { on: 5, now: ['5@five'], wait: '@five' } }]);
    s += all(552, '5 tokens', [[.83, NAVY, '83%'], [.17, GREY, '']], { on: 0 }) + all(606, '401 tokens', [[.048, CLAY, '', { on: 5, wait: '@five' }], [.952, GREY, '', { on: 5, wait: '@five' }, 0, '5%']], { on: 1, wait: '@become' }) + w.ltag('Each token takes a small share', 372, Y0 + 178, { on: 7, now: ['7@each'], wait: '@each' });
    return { s: s };
  };

  // step 10: what a small share does
  S[10] = function () {
    var s = '', V = [[.62, .05], [.30, .30], [.12, .45], [.74, .08], [.05, .60], [.40, .2]], X = 520, W = 664, y = function (i) { return 170 + i * 48; };
    s += k.llm(190, 210, 1.05, 'm10', { on: 0, now: ['1@model'] }) + w.txt(X, 134, 'Many times for each token', { on: 1, wait: '@many' }, B) + w.ar('M270,210 H488', [500, 210], { on: 1, wait: '@does' });
    s += V.map(function (q, i) { var thin = q[0] < .2; return part('<rect class="hl" x="' + (X - 8) + '" y="' + (y(i) - 21) + '" width="' + (W + 16) + '" height="42" rx="9"/><rect x="' + X + '" y="' + (y(i) - 16) + '" width="' + W + '" height="32" rx="7" fill="' + GREY + '"/><rect x="' + (X + W * q[1]) + '" y="' + (y(i) - 16) + '" width="' + W * q[0] + '" height="32" rx="7" fill="' + NAVY + '"/>', KP({ on: i ? 1 : 0, now: thin ? ['2@small'] : [], wait: i ? L(1, '@many', 0) + i * 150 : 0 })); }).join('');
    s += w.ltag('Other scores each time', 96, 356, { on: 1, now: ['1@scores'], wait: '@scores' }) + w.txt(X, 456, 'Blue: the share of the right line', { on: 1, wait: '@each' }, { c: 'k' });
    s += w.ltag('Not hidden each time', 96, 420, { on: 2, now: ['2@not'], wait: '@not' }) + w.ltag('The risk grows', 990, 448, { on: 2, now: ['2@risk'], wait: '@risk' });
    s += part('<path d="M96,486 H1184" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 3 })) + w.ltag('It misses the right line more often', 96, 520, { on: 3, now: ['3@misses'], wait: '@misses' });
    s += part(text(96, 580.2, 'Full manual, old page out'), KP({ on: 4, wait: '@old' })) + [1, 1, 1, '$75', 1, 1, 1, 1, 1, 1].map(function (v, i) { return part(t.res(410 + i * 78, 572, 68, v, v === 1 ? GREEN : BAD), KP({ on: 4, wait: v === 1 ? L(4, '@full', 0) + i * 110 : '@wrong' })); }).join('') + part(k.note(1184, 632, 'Real run of a small model on our computer', 'end'), KP({ on: 4, wait: '@full' }));
    s += w.ltag('You pay for each token', 96, 624, { on: 5, now: ['5@pay'], wait: '@pay' });
    return { s: s };
  };

  // step 11: two lines with the same score
  S[11] = function () {
    var s = '', T = tab(['', ''], 84, 'Line'), R = [['New line: $25', NAVY], ['Old line: $35', CLAY]], Y2 = T.bottom;
    s += T.sheet({ on: 0 }, 54) + T.heads({ on: 0 }) + part('<rect class="hl" x="108" y="' + (T.Y(0) - 24) + '" width="676" height="48" rx="8"/>' + dot(T, 0, NAVY) + text(T.X(0) + 30, T.Y(0) + 8.2, R[0][0], B), KP({ on: 0, now: ['1@two', '2@both'] })) + part('<rect class="hl" x="108" y="' + (T.Y(1) - 24) + '" width="676" height="48" rx="8"/>' + dot(T, 1, CLAY) + text(T.X(0) + 30, T.Y(1) + 8.2, R[1][0], B), KP({ on: 0, off: '8@out', now: ['1@two', '2@both', '5@old'] }));
    R.forEach(function (q, r) { var e = { on: 0, off: '3@three', wait: 0 }; s += open(T, r, 1, e) + num(T, r, 1, '3', { on: 3, off: r ? '8@out' : 99, wait: L(3, '@three', 0) + r * 140 }) + open(T, r, 2, { on: 0, off: '3@twenty' }) + big(T, r, 20, q[1], { on: 3, off: r ? '8@out' : 99, wait: L(3, '@twenty', 0) + r * 140 }) + open(T, r, 3, { on: 4, off: r ? '5@gets' : '5@half', wait: L(4, '@share', 0) + r * 160 }) + div(T, r, '20 ÷ 40 =', { on: 5, off: 8, wait: r ? L(5, '@gets', 0) - 100 : '@twenty' }) + part(n.chip(T.X(3), T.Y(r), 84, '50%', q[1]), KP({ on: 5, off: 8, now: [r ? '5@gets' : '5@half'], wait: r ? '@gets' : '@half' })); });
    s += T.sum(2, 40, { on: 3, off: 8, now: ['3@forty', '5@forty'], wait: '@forty' });
    // the old line goes out
    s += part('<rect x="108" y="' + (T.Y(1) - 23) + '" width="676" height="46" rx="9" fill="none" stroke="' + BAD + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(T.X(0) + 30, T.Y(1) + 8.2, R[1][0], { s: 'text-decoration:line-through;fill:' + BAD }), KP({ on: 8, wait: '@out' })) + w.ltag('Out of the text', T.X(1) + 30, T.Y(1), { on: 8, now: ['8@out'], wait: '@out' });
    // the question asks for both lines
    s += w.paper(PX, 112, PW, 292, 'The question', NAVY, { on: 1, wait: '@explains' }) + part(k.msg(0, 180, ['How much is my late fee?'], { right: PX + PW - 20 }).s, KP({ on: 1, wait: '@explains' }));
    s += part(k.tick(PX + 38, 272) + text(PX + 64, 280.2, 'Both lines match', B), KP({ on: 2, now: [], wait: '@match' })) + w.txt(PX + 64, 314, 'equally well', { on: 2, wait: '@equally' }, { c: 'k' }) + part(k.xmark(PX + 38, 354) + text(PX + 64, 362.2, 'No sign: is it still true?', B), KP({ on: 6, wait: '@not' }));
    s += all(464, 'All the attention', [[.5, NAVY, 'New line: 50%', { on: 5, off: '8@out', wait: '@half' }], [.5, CLAY, 'Old line: 50%', { on: 5, off: '8@out', now: ['5@much'], wait: '@gets' }]], { on: 0 }) + part('<rect x="290" y="444" width="892" height="40" rx="8" fill="' + NAVY + '"/>' + text(736, 472.2, 'Only the new line', { a: 'middle', s: bold + ';fill:#fff' }), KP({ on: 8, wait: '@out' }));
    s += part(text(96, 544, 'Our test, 10 tries', B), KP({ on: 7, wait: '@test' })) + [35, 35, 35, 35, 35, 35, 25, 25, 25, 25].map(function (v, i) { return part(t.res(290 + i * 90.4, 536, 80, '$' + v, v === 35 ? BAD : GREEN), KP({ on: 7, wait: v === 35 ? L(7, '@six', 0) + i * 90 : L(7, '@four', 0) + (i - 6) * 90 })); }).join('');
    s += w.ltag('6 with the old fee', 290, 592, { on: 7, now: ['7@six'], wait: '@six' }) + w.ltag('4 with the new fee', 832, 592, { on: 7, now: ['7@four'], wait: '@four' }) + part(k.note(1184, 640, 'Real run of a small model on our computer', 'end'), KP({ on: 7, wait: '@test' }));
    return { s: s };
  };

  // step 16: 500 tokens, and what the server can use again
  S[16] = function () {
    var s = '', X = 288, W = 602, ins = W * .96, CU = 984, CN = 1118, y = [352, 432, 526], sq = function (i) { return 270 + i * 88; }, Q = { on: 0 }, i, arc = function (a, b, o, c, da) { var x0 = sq(a) + 24, x1 = sq(b) + 24, H = 14 + Math.abs(a - b) * 9; return w.ar('M' + x0 + ',172 C' + x0 + ',' + (172 - H) + ' ' + x1 + ',' + (172 - H) + ' ' + x1 + ',160', [x1, 172], o, c || NAVY, { a: 90, dash: da }); };
    // seven tokens: each one looks back
    s += w.txt(96, 206, 'Each token', { on: 0 }, B);
    for (i = 0; i < 7; i++) s += part('<rect class="hl" x="' + (sq(i) - 6) + '" y="170" width="60" height="56" rx="12"/><rect x="' + sq(i) + '" y="176" width="48" height="44" rx="8" fill="' + (i === 4 ? NAVY : GREY) + '"/>', KP({ on: 0, off: i === 4 ? 5 : i ? 99 : '7@first', now: i === 4 ? ['1@each'] : [] }));
    s += part('<rect x="' + sq(4) + '" y="176" width="48" height="44" rx="8" fill="' + GREY + '"/>', KP({ on: 5, off: '7@all' })) + [3, 2, 1, 0].map(function (j, q) { return arc(4, j, { on: 1, off: 5, wait: L(1, '@before', 0) + q * 120 }); }).join('') + part([5, 6].map(function (j) { return '<rect x="' + sq(j) + '" y="176" width="48" height="44" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.8" stroke-dasharray="6 5"/>'; }).join(''), KP({ on: 1, off: 5, wait: '@later' })) + w.ltag('Looks only back', sq(7) + 8, 198, { on: 1, off: 5, now: ['1@only#2'], wait: '@only#2' });
    // the rows: one call in each row
    s += w.txt(CU, 290, 'Used again', { on: 4, wait: '@uses' }, { a: 'middle', s: bold }) + w.txt(CN, 290, 'New work', { on: 4, wait: '@calculates' }, { a: 'middle', s: bold });
    var row = function (r, name, a, b, q) { return part(text(96, y[r] + 8.2, name, B), KP(a)) + part('<rect class="hl" x="' + (X - 6) + '" y="' + (y[r] - 26) + '" width="' + (ins + 8) + '" height="52" rx="11"/><rect x="' + X + '" y="' + (y[r] - 20) + '" width="' + (ins - 2) + '" height="40" rx="7" fill="' + C.ins + '"/>' + text(X + ins / 2, y[r] + 8.2, r === 2 ? 'Time and instructions' : 'Instructions: 480 tokens', { a: 'middle', s: bold + ';fill:#fff' }), KP(a)) + part('<rect class="hl" x="' + (X + ins - 4) + '" y="' + (y[r] - 26) + '" width="' + (W - ins + 8) + '" height="52" rx="9"/><rect x="' + (X + ins) + '" y="' + (y[r] - 20) + '" width="' + (W - ins) + '" height="40" rx="7" fill="' + q + '"/>', KP(b)); };
    s += row(0, 'First call', { on: 1, wait: '@start', now: ['2@four'] }, { on: 2, wait: '@twenty', now: ['2@twenty'] }, NAVY) + w.txt(X + W, 318, 'Question: 20', { on: 2, wait: '@twenty' }, { a: 'end', s: bold });
    s += row(1, 'Next call', { on: 3, wait: '@next', now: ['3@before'] }, { on: 3, wait: '@another', now: ['3@another'] }, '#5E9698') + w.txt(X + W, 484, 'Another question: 20', { on: 3, off: 5, wait: '@another' }, { a: 'end', s: bold }) + w.ltag('No change', X, 476, { on: 3, off: 5, now: ['3@nothing'], wait: '@nothing' });
    var cell = function (cx, r, v, c, o) { return part(n.chip(cx - 42, y[r], 84, v, c), KP(o)); };
    s += cell(CU, 1, '480', GREEN, { on: 4, now: ['4@four'], wait: '@four' }) + cell(CN, 1, '20', '#5E9698', { on: 4, now: ['4@twenty'], wait: '@twenty' });
    // the time at the top: the first token is new in each call
    s += row(2, 'Time at the top', { on: 5, wait: '@put' }, { on: 5, wait: '@put' }, '#5E9698') + part('<rect x="' + X + '" y="' + (y[2] - 20) + '" width="12" height="40" rx="4" fill="' + CLAY + '"/>', KP({ on: 5, wait: '@time' })) + w.ltag('Time: 9:02, not 9:01', X, 572, { on: 5, off: 9, now: ['5@different'], wait: '@different' });
    s += [CU, CN].map(function (cx, j) { return field(cx - 42, y[2] - 20, 84, 40, '?', { on: 6, off: j ? '8@five' : '7@not', wait: '@many' }); }).join('') + cell(CU, 2, '0 ', CLAY, { on: 7, wait: '@not' }) + cell(CN, 2, '500', CLAY, { on: 8, now: ['8@five'], wait: '@five' });
    s += part('<rect x="' + sq(0) + '" y="176" width="48" height="44" rx="8" fill="' + CLAY + '"/>', KP({ on: 7, wait: '@first' })) + w.txt(sq(7) + 8, 206, 'All look at the first one', { on: 7, wait: '@all' }, B) + [1, 2, 3, 4, 5, 6].map(function (j) { return arc(j, 0, { on: 7, wait: L(7, '@all', 0) + j * 110 }, BAD); }).join('') + part([1, 2, 3, 4, 5, 6].map(function (j) { return '<rect x="' + sq(j) + '" y="176" width="48" height="44" rx="8" fill="#E3B7AC"/>'; }).join(''), KP({ on: 7, wait: L(7, '@looked', 0) }));
    s += part('<clipPath id="cp16"><rect x="' + X + '" y="' + (y[2] - 20) + '" width="' + W + '" height="40" rx="7"/></clipPath><g clip-path="url(#cp16)"><g id="run16"><rect x="' + (X - W) + '" y="' + (y[2] - 20) + '" width="' + W + '" height="40" fill="' + CLAY + '"/></g></g>', { on: 7, cls: 'keep plain', wait: 0 }) + part(text(X + W / 2, y[2] + 8.2, 'All 500 are new', { a: 'middle', s: bold + ';fill:#fff' }), KP({ on: 8, wait: '@all' }));
    s += w.ltag('Change at the end: 20 new', 96, 624, { on: 9, now: ['9@end'], wait: '@end' }) + w.ltag('Change at the top: 500 new', 470, 624, { on: 9, now: ['9@top'], wait: '@top' }) + w.note(1184, 632, 'Our example', { on: 2, wait: '@example' }, 'end');
    var full = function () { k.fly('run16', false, [[0, [W, 0], 1]]); };
    return { s: s, go: { 0: function () { k.fly('run16', false, [[0, [0, 0], 1]]); }, 7: function (mv) { var a = L(7, '@all', 0); k.fly('run16', mv, [[0, [0, 0], 1], [a, [0, 0], 1, IO], [a + 1300, [W, 0], 1]]); }, 8: full, 9: full } };
  };
})();
