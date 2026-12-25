/* Steps 1 to 10: the fault, the hook, the four programs, the laboratory, the map, the signature, the id, the lost work. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, draw = k.draw, BLUE = '#8DA3C4', TEAL = '#5E9698', X = 96, W = 1088;
  z.gate = function (x, y, w, h, title, sub, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="15"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/><path d="M' + (x + w / 2 - 34) + ',' + (y + 20) + ' v42 M' + (x + w / 2 + 34) + ',' + (y + 20) + ' v42" stroke="' + NAVY + '" stroke-width="5" stroke-linecap="round"/><path d="M' + (x + w / 2 - 28) + ',' + (y + 33) + ' h56 M' + (x + w / 2 - 28) + ',' + (y + 49) + ' h56" stroke="#8DA3C4" stroke-width="4"/>' + text(x + w / 2, y + 98, title, { a: 'middle', s: B.s }) + (sub ? text(x + w / 2, y + 130, sub, { a: 'middle' }) : ''), KP(o)); };
  // a small card with a text in the middle. c: [fill, line, dashed]
  z.card = function (x, y, w, h, t, c, o, mono) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"' + (c[2] ? ' stroke-dasharray="8 7"' : '') + '/>' + (mono ? k.mono(x + 16, y + h / 2 + 7, t) : text(x + w / 2, y + h / 2 + 7, t, { a: 'middle' })), KP(o)); };
  var CB = ['#DCE5F4', BLUE], CG = ['#EAF1E8', GREEN], CR = ['#F6E9E4', RED], CN = ['#F1F3F7', '#C3CAD8'], CX = ['#fff', RED, 1]; z.C = { b: CB, g: CG, r: CR, n: CN, x: CX };
  z.flow = function (Y, h, list) { var c = X, s = ''; list.forEach(function (q, i) { s += (q.gate ? z.gate(c, Y, q.w, h, q.t, q.sub, q.o) : z.tile(c, Y, q.w, h, q.ic, q.t, q.sub, q.o)); if (i < list.length - 1) s += z.ar('M' + (c + q.w + 7) + ',' + (Y + h / 2) + ' H' + (c + q.w + q.g - 19), [c + q.w + q.g - 7, Y + h / 2], q.a || { on: 0 }); c += q.w + (q.g || 0); }); return s; };

  S[1] = function () {
    var s = '', Z = 760, V = 424;
    s += z.code(X, 112, 624, 'The code change', [['def total(bills):', 0], ['    s = 0', 0], ['    for i in range(1, len(bills)):', 0, ['1@code', '1@skipped']], ['        s += bills[i].cents', 0]], { on: 0, now: ['1@change'] }, 43);
    s += ['bill 1', 'bill 2', 'bill 3', 'bill 4'].map(function (t, i) { return z.card(X + i * 160, 390, 144, 64, t, i ? CB : CX, { on: 0, now: i ? [] : ['1@first', '1@bill'] }); }).join('') + z.txt(X, 496, 'Not in the total', { on: 1, wait: '@skipped' }, { s: NO }) + z.txt(X + 200, 496, 'and nobody saw it', { on: 2, wait: '@nobody' });
    s += z.atDesk('Olivia', Z + V / 2, 262, 1.5, { on: 0, now: ['3@olivia'] }) + z.tag('Olivia', Z + V / 2, 368, { on: 0, now: ['3@olivia'] });
    s += z.tile(Z, 404, V, 104, 'model', 'A second reader', ['It starts with no person'], { on: 3, now: ['3@reader', '4@agent'], wait: '@second' });
    s += z.sheet(X, 540, W, 78, { on: 5, now: [5] }) + z.txt(X + 26, 587, 'One event, one good review.', { on: 5, wait: '@event' }, B) + z.txt(X + 380, 587, 'Can the team trust it?', { on: 5, wait: '@trust' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', c = X + 280;
    s += z.flow(112, 132, [{ t: 'GitHub', ic: 'serve', sub: ['A change is proposed'], w: 300, g: 94, o: { on: 0, now: ['1@github'] }, a: { on: 1, wait: '@sends' } }, { t: 'The hook', ic: 'code', sub: ['A small program'], w: 300, g: 94, o: { on: 0, now: ['2@program', '2@hook', '5@hook'] }, a: { on: 6, wait: '@starts' } }, { t: 'The slow work', ic: 'model', sub: ['The review'], w: 300, o: { on: 0, now: ['4@model', '6@work'] } }]);
    s += z.sheet(X, 286, W, 214, { on: 0, now: [] }) + z.txt(X + 26, 332, 'How long it takes', { on: 0 }, B) + [['GitHub waits', 90, '10 seconds', 3, '@ten'], ['A large review', 560, 'much longer', 4, '@longer']].map(function (q, i) { var y = 366 + i * 62; return z.txt(X + 26, y + 26, q[0], { on: 0 }) + part('<rect x="' + c + '" y="' + y + '" width="560" height="38" rx="7" fill="#F1F3F7"/>', KP({ on: 0 })) + part('<rect x="' + c + '" y="' + y + '" width="' + q[1] + '" height="38" rx="7" fill="' + (i ? RED : NAVY) + '" fill-opacity=".85"/>', KP({ on: q[3], wait: q[4] })) + z.txt(c + 580, y + 26, q[2], { on: q[3], wait: q[4] }, B); }).join('');
    s += z.chain(X, 574, [['Check the event', { on: 6, now: ['6@checks'], wait: '@checks' }], ['Start the work', { on: 6, now: ['6@starts'], wait: '@starts' }], ['Reply at once', { on: 6, now: ['6@replies'], wait: '@replies' }]]) + z.txt(1184, 582, 'The hook does not call the model', { on: 5, wait: '@not' }, { s: NO, a: 'end' });
    return { s: s };
  };

  S[3] = function () {
    var s = z.flow(112, 148, [{ t: 'GitHub', ic: 'serve', sub: ['the sender'], w: 230, g: 56, o: { on: 0, now: ['2@github', '2@sender'] } }, { t: 'The hook', ic: 'code', sub: ['small and fast'], w: 230, g: 56, o: { on: 0, now: ['7@hook'] } }, { t: 'Temporal', ic: 'data', sub: ['remembers', 'each step'], w: 230, g: 56, o: { on: 0, now: ['3@temporal'] } }, { t: 'The worker', ic: 'code', sub: ['reads the change'], w: 230, o: { on: 0, now: ['4@worker', '7@slow'] } }]);
    s += z.ar('M' + (X + 973) + ',268 V304', [X + 973, 316], { on: 4, wait: '@asks' }, NAVY, { a: 90 }) + z.win(X + 858, 328, 230, 190, 'The model', 'model', { on: 0, now: ['4@model'] }) + z.net(X + 973, 446, .74, 'n3', { on: 0 }, 0);
    s += z.ar('M' + (X + 844) + ',424 H' + (X + 818), [X + 806, 424], { on: 5, wait: '@writes' }, NAVY, { a: 180 }) + z.paper(X + 500, 328, 292, 190, 'A file with findings', GREEN, { on: 0, now: ['5@file', '5@findings'] }) + [0, 1, 2].map(function (i) { return part('<rect x="' + (X + 524) + '" y="' + (420 + i * 28) + '" width="' + (240 - i * 46) + '" height="12" rx="6" fill="#C9D3E4"/>', KP({ on: 5, wait: L(5, '@findings') + i * 160 })); }).join('');
    s += z.sheet(X, 328, 460, 190, { on: 0, now: ['6@approve', '6@costs'] }) + z.txt(X + 26, 374, 'The limits of the agent', { on: 0 }, B) + z.badge(X + 42, 416, 0, { on: 6, wait: '@approve' }) + z.txt(X + 72, 424, 'It cannot approve a change', { on: 6, wait: '@approve' }) + z.badge(X + 42, 470, 1, { on: 6, wait: '@costs' }) + z.txt(X + 72, 478, 'A mistake costs some minutes', { on: 6, wait: '@costs' });
    s += z.ltag('A small hook', X, 584, { on: 7, now: ['7@small'], wait: '@small' }) + z.ltag('The slow work somewhere else', X + 210, 584, { on: 7, now: ['7@slow'], wait: '@slow' });
    return { s: s };
  };

  // the laboratory: the front room on the left, the test room at the top right
  var R = { x: 342, y: 392, f: 1.4 }, H = 33 * R.f, M = { x: 1010, y: 254, f: 1 };
  z.slip = function (x, y, w, a, b, o, c) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="112" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="98" rx="9" fill="' + (c || CB)[0] + '" stroke="' + (c || CB)[1] + '" stroke-width="1.8"/><text x="' + (x + w / 2) + '" y="' + (y + 46) + '" text-anchor="middle" style="font-size:30px;font-weight:650;fill:#1F2A44">' + a + '</text>' + text(x + w / 2, y + 78, b, { a: 'middle' }), KP(o)); };
  var lab = function (now, test) {
    var c = z.at(R, 6, -8), q = z.at(R, 14, -8), d = z.at(R, 2, 18);
    return part(k.under(R.x, R.y, 104, 66, R.f) + draw('LabFront', R.x, R.y, R.f), KP({ on: 0, now: now.room })) + part(k.halo(d[0], d[1], 44, 22) + draw('Figure', d[0], d[1], R.f, { top: '#36425C', topD: '#2A3550', hair: '#8C9099', pants: '#2F3A52', pantsD: '#262F45', glasses: 1, coat: 1 }), { on: 0, now: now.leo }) + part(k.halo(c[0], c[1], 74, 38) + draw('ShopCounter', c[0], c[1], R.f), KP({ on: 0 })) + part(draw('LabBook', q[0], q[1] - H, R.f), KP({ on: 0 })) +
      part(k.under(M.x, M.y, 72, 48, M.f) + draw('Lab', M.x, M.y, M.f), KP({ on: 0, now: test })) + z.tag('Leo', d[0] - 66, d[1] - 118, { on: 0, now: now.leo });
  };
  var book = function (rows, o) { return z.paper(640, 392, 250, 226, 'The book', NAVY, o) + rows.map(function (q, i) { return z.txt(664, 488 + i * 42, q[0], { on: q[1], wait: q[2] || 0 }, i === 2 ? B : 0) + z.txt(784, 488 + i * 42, q[3], { on: q[1], wait: q[2] || 0 }); }).join(''); };

  S[4] = function () {
    var s = lab({ room: ['1@laboratory'], leo: ['2@leo', '3@he', '4@he'] }, ['5@room', '5@test']), g = z.at(R, 70, -12), t = z.at(R, -14, -8);
    s += z.person('Olivia', g[0], g[1], R.f, { on: 0, now: ['2@olivia', '2@she', '4@she'] }, { flip: 1 }, 0) + z.tag('Olivia', g[0], g[1] + 36, { on: 0, now: ['2@olivia'] }) + part(draw('SampleTube', t[0], t[1] - H, R.f * 1.2), KP({ on: 2, wait: '@sample' }));
    s += book([['56', 0, 0, 'done'], ['57', 0, 0, 'done'], ['58', 3, '@writes', 'new']], { on: 0, now: ['3@book', '3@number'] });
    s += z.slip(926, 392, 258, 'Label', 'on the sample', { on: 2, now: ['3@label'], wait: '@sample' }, CN) + z.slip(926, 520, 258, '58', 'receipt for Olivia', { on: 4, now: ['4@receipt'], wait: '@receipt' }, CG);
    s += z.tag('The front desk', 300, 612, { on: 0, now: ['1@desk'] }) + z.tag('The test room', 780, 190, { on: 0, now: ['5@room'] });
    return { s: s };
  };

  S[5] = function () {
    var s = lab({ room: [], leo: ['3@leo', '4@he'] }, ['4@test']), g = z.at(R, 70, -12), t = z.at(R, -14, -8);
    s += part(k.halo(g[0], g[1], 44, 21) + draw('Figure', g[0], g[1], R.f, { flip: 1, top: '#8C5A4A', topD: '#74483A', hair: '#2F2624', beard: 1 }), { on: 0, now: ['1@tube'] }) + z.tag('A driver', g[0], g[1] + 36, { on: 0, now: ['1@second'] }) + part(draw('SampleTube', t[0], t[1] - H, R.f * 1.2), KP({ on: 1, wait: '@tube' }));
    s += book([['56', 0, 0, 'done'], ['57', 0, 0, 'done'], ['58', 0, 0, 'in test']], { on: 0, now: ['3@book', '3@number'] }) + part('<rect x="652" y="546" width="226" height="42" rx="8" fill="none" stroke="' + NAVY + '" stroke-width="2.4"/>', KP({ on: 3, wait: '@finds' }));
    s += z.slip(926, 392, 258, 'Same label', 'on the second tube', { on: 1, now: ['1@label', '2@label'], wait: '@same' }, CN) + z.slip(926, 520, 258, '58', 'the same number', { on: 2, now: ['2@number'], wait: '@number' }, CB);
    s += z.tag('No second test', 300, 612, { on: 3, now: ['3@nobody'], wait: '@nobody' }) + z.tag('The test runs', 780, 190, { on: 0, now: ['4@runs'] });
    return { s: s };
  };

  S[6] = function () {
    var s = '', w = 254, x = function (i) { return X + i * 278; }, m = function (i) { return x(i) + w / 2; }, P4 = [['The front desk', 'code', 'The hook', 'a small program', 1, '@hook'], ['The number', 'chat', 'The id', 'of the review', 2, '@id'], ['The book', 'data', 'Temporal', 'keeps the work', 3, '@temporal'], ['The test room', 'model', 'The worker', 'asks the model', 3, '@worker']];
    var pic = [function (a) { return draw('ShopCounter', a, 206, 1.25); }, function (a) { return '<text x="' + a + '" y="212" text-anchor="middle" style="font-size:52px;font-weight:650;fill:' + NAVY + '">58</text>'; }, function (a) { return draw('LabBook', a, 196, 4.4); }, function (a) { return draw('LabDesk', a, 222, 1.15); }];
    var trig = ['1@desk', '2@number', '3@book', '3@room'];
    s += P4.map(function (q, i) { return part('<rect class="hl" x="' + (x(i) - 7) + '" y="105" width="' + (w + 14) + '" height="194" rx="15"/><rect class="sheet" x="' + x(i) + '" y="112" width="' + w + '" height="180" rx="12"/>' + pic[i](m(i)) + text(m(i), 276, q[0], { a: 'middle', s: B.s }), KP({ on: 0, now: [trig[i]] })) + z.ar('M' + m(i) + ',306 V338', [m(i), 350], { on: q[4], wait: q[5] }, NAVY, { a: 90 }) + z.tile(x(i), 362, w, 108, q[1], q[2], [q[3]], { on: q[4], now: [q[4] + q[5]], wait: q[5] }); }).join('');
    s += z.sheet(X, 510, W, 108, { on: 4, now: ['4@comparison'] }) + z.txt(X + 26, 573, 'A laboratory test: known quality', { on: 5, wait: '@known' }, { s: OK }) + z.txt(X + 480, 573, 'Our reviewer: only after somebody measures it', { on: 6, wait: '@measures' }, { s: NO });
    return { s: s };
  };

  S[7] = function () {
    var s = '', c = [X + 26, X + 330, X + 600, X + 860], key = function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')" fill="none" stroke="' + TEAL + '" stroke-width="5" stroke-linecap="round"><circle cx="0" cy="0" r="12"/><path d="M12,0 H44 M34,0 v10 M43,0 v8"/></g>'; };
    s += z.tile(X, 112, 330, 150, 'serve', 'GitHub', ['sends the event'], { on: 0, now: ['3@github', '4@github'] }) + z.tile(X + 758, 112, 330, 150, 'code', 'The hook', ['gets the event'], { on: 0, now: ['2@hook', '5@hook'] }) + z.ar('M' + (X + 340) + ',160 H' + (X + 734), [X + 746, 160], { on: 0 }) + z.tag('event', X + 544, 160, { on: 0, now: ['1@event'] });
    s += [X + 44, X + 802].map(function (x, i) { return part(key(x, 234), KP({ on: 3, wait: L(3, '@share') + i * 200 })) + z.txt(x + 66, 242, 'the same secret', { on: 3, wait: L(3, '@share') + i * 200, now: ['3@secret'] }); }).join('') + z.txt(X + 544, 228, 'Also a stranger can send one', { on: 1, wait: '@stranger' }, { a: 'middle', s: NO });
    s += z.sheet(X, 304, W, 224, { on: 0, now: [] }) + part('<path class="rule" d="M' + X + ',366 H' + (X + W) + '"/>', KP({ on: 0 })) + ['Text of the event', 'GitHub made', 'The hook makes', 'Result'].map(function (t, i) { return z.txt(c[i], 344, t, { on: 0, now: [['4@text'], ['4@signature'], ['5@signature'], ['5@compares']][i] }, B); }).join('');
    s += [['Hello, World!', '757107ea', 1], ['Hello, World?', '319468fd', 0]].map(function (q, i) { var y = 418 + i * 68; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="' + (W - 24) + '" height="56" rx="8"/>' + text(c[0], y, q[0]), KP({ on: i ? 6 : 4, wait: i ? '@character' : '@text', now: i ? ['6@character'] : [] })) + part(k.mono(c[1], y, '757107ea'), { cls: 'keep', on: i ? 6 : 4, wait: i ? L(6, '@character') + 200 : '@signature' }) + part(k.mono(c[2], y, q[1]), { cls: 'keep', on: i ? 6 : 5, wait: i ? '@different' : '@same' }) + z.badge(c[3] + 14, y - 8, q[2], { on: i ? 6 : 5, wait: i ? '@refuses' : '@compares' }) + z.txt(c[3] + 44, y, i ? 'refused' : 'the same', { on: i ? 6 : 5, wait: i ? '@refuses' : '@compares' }, { s: i ? NO : OK }); }).join('');
    s += z.ltag('Same secret, same text: same signature', X, 586, { on: 5, now: ['5@again'], wait: '@again' }) + z.note(X + 640, 594, 'The first 8 characters of each signature', { on: 4, wait: '@signature' });
    return { s: s };
  };

  S[8] = function () {
    var s = z.flow(112, 152, [{ t: 'Event', ic: 'serve', sub: ['from outside'], w: 190, g: 58, o: { on: 0, now: ['3@event'] } }, { t: 'Signature', gate: 1, sub: 'real sender?', w: 230, g: 58, o: { on: 0, now: ['1@this', '3@signature'] } }, { t: 'Content', gate: 1, sub: 'right form?', w: 230, g: 58, o: { on: 0, now: ['4@content', '5@hook'] } }, { t: 'Start', ic: 'code', sub: ['the review'], w: 264, o: { on: 0 } }]);
    s += z.paper(X, 312, 526, 216, '1  Who sent it', NAVY, { on: 0, now: ['6@who'] }) + z.badge(X + 40, 412, 0, { on: 2, wait: '@nobody' }) + z.txt(X + 70, 420, 'No secret: the hook does not start', { on: 2, wait: '@nobody' }) + z.badge(X + 40, 470, 1, { on: 3, wait: '@proves' }) + z.txt(X + 70, 478, 'It proves only the sender', { on: 3, wait: '@proves' });
    s += z.paper(658, 312, 526, 216, '2  What it says', TEAL, { on: 0, now: ['7@what'] }) + z.badge(698, 412, 1, { on: 5, wait: '@projects' }) + z.txt(728, 420, 'The project is in a fixed list', { on: 5, wait: '@projects' }) + z.badge(698, 470, 1, { on: 5, wait: '@commit' }) + z.txt(728, 478, 'The commit has 40 characters', { on: 5, wait: '@commit' });
    s += z.ltag('First the sender', X, 586, { on: 6, now: ['6@who'], wait: '@first' }) + z.ltag('Then the content', 658, 586, { on: 7, now: ['7@says'], wait: '@then' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', ev = function (y, t, o, b) { return z.paper(X, y, 330, 172, t, NAVY, o) + z.txt(X + 24, y + 96, 'acme-billpay, number 7', b) + part(k.mono(X + 24, y + 136, '4f6d6c220d51'), { cls: 'keep', on: b.on, wait: b.wait || 0 }); };
    s += ev(112, 'The first event', { on: 0, now: [] }, { on: 0 }) + ev(312, 'The same event again', { on: 1, now: ['1@again', '2@delivery'], wait: '@event' }, { on: 1, wait: '@again' });
    s += z.sheet(466, 112, 718, 172, { on: 0, now: ['5@id'] }) + z.txt(492, 158, 'The id of the review', { on: 0 }, B) + [['acme-billpay', 492, 210, '@project', 'project'], ['7', 722, 150, '@number', 'number'], ['4f6d6c220d51', 892, 250, '@commit', 'commit']].map(function (q) { return z.card(q[1], 178, q[2], 48, q[0], CB, { on: 6, now: ['6' + q[3]], wait: q[3] }) + z.txt(q[1] + q[2] / 2, 262, q[4], { on: 6, wait: q[3] }, { a: 'middle' }); }).join('');
    s += z.win(466, 312, 718, 172, 'Temporal', 'data', { on: 0, now: ['8@temporal'] }) + z.txt(492, 412, 'First event', { on: 0 }) + z.badge(690, 404, 1, { on: 0 }) + z.txt(720, 412, 'one review runs', { on: 0 }, { s: OK }) + z.txt(492, 458, 'Second event', { on: 1, wait: '@again' }) + z.txt(690, 458, '?', { on: 3, off: '8@temporal', wait: '@guess' }, B) + z.badge(690, 450, 0, { on: 8, wait: '@knows' }) + z.txt(720, 458, 'already known: nothing starts', { on: 8, wait: '@knows' }, { s: NO });
    s += z.ltag('What stops a second review?', X, 566, { on: 4, now: ['4@stops'], wait: '@stops' }) + z.ltag('The same commit gives the same id', X + 370, 566, { on: 7, now: ['7@id'], wait: '@same' });
    return { s: s };
  };

  S[10] = function () {
    var s = z.flow(112, 132, [{ t: 'GitHub', ic: 'serve', sub: ['waits for a reply'], w: 300, g: 94, o: { on: 0 } }, { t: 'The hook', ic: 'code', sub: ['must start the work'], w: 300, g: 94, o: { on: 0, now: ['2@hook', '3@reply'] } }, { t: 'Temporal', ic: 'data', sub: ['keeps the work'], w: 300, o: { on: 0, now: ['2@temporal'] } }]) + z.txt(X + W - 26, 196, 'down', { on: 2, wait: '@down' }, { a: 'end', s: NO }) + z.badge(X + W - 40, 142, 0, { on: 2, wait: '@down' });
    s += [['Reply: error', GREEN, 3, '@error', ['The sender sees the fault.', 'The team can send it again.'], '3@error', 1], ['Reply: success', RED, 4, '@success', ['Everybody thinks: it runs.', 'Nobody looks again.'], '4@success', 0]].map(function (q, i) { var x = i ? 658 : X; return z.paper(x, 292, 526, 232, q[0], q[1], { on: 0, now: [q[5]] }) + z.badge(x + 486, 324, q[6], { on: q[2], wait: q[3] }) + z.txt(x + 24, 408, q[4][0], { on: q[2], wait: i ? '@everybody' : '@error' }) + z.txt(x + 24, 460, q[4][1], { on: q[2], wait: i ? '@nobody' : L(3, '@error') + 500 }, { s: i ? NO : OK }); }).join('');
    return { s: s + z.ltag('Never report success for an event that you lost', X, 586, { on: 5, now: ['5@success'], wait: '@never' }) };
  };
})();
