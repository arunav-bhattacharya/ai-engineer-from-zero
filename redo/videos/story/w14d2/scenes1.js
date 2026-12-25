/* Steps 1 to 8: the task, the time plan, the questions, the math, the filter, the clerk in the parcel shop. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, text = k.text, NAVY = k.NAVY, RED = t.RED, B = t.B, KP = t.KP, ZOE = k.CAST.Zoe, L = k.L, TEAL = '#5E9698', PLUM = '#84749B', BLUE = '#8DA3C4', SAND = '#B98D5E', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold }, TR = 'fill:#F1F0EC;stroke:#D9DDE6', LINE = '#E3E0D9';
  t.ASK = { top: '#6E86AB', topD: '#566D92', hair: '#8A8F9B', cut: 'short', wears: 'blazer', skin: '#E9C4A4', skinD: '#CFA685', pants: '#465069', pantsD: '#394259' };
  t.CUST = { top: '#C48C7D', topD: '#A87265', hair: '#5B4636', cut: 'bun', skin: '#C99873', skinD: '#AE7F5C', pants: '#5A6884', pantsD: '#465069' };
  t.CLERK = { top: '#5E9698', topD: '#4A7C7E', hair: '#2F2A2E', cut: 'short', skin: '#E3B999', skinD: '#C99B7C', pants: '#465069', pantsD: '#394259' };
  t.talk = function (nz, na, board) { var T = { x: 392, y: 396, f: 1.62, n: 'TalkRoom', U: 104, V: 62, o: { board: board } }; return t.room(T, { on: 0 }) + t.thing(T, 'MeetTable', 0, 2, 0, { on: 0, now: nz.concat(na) }, { who: [t.ASK, null, ZOE], papers: [-34, 30] }, 62) + t.tag('Interviewer', 200, 606, { on: 0, now: na }) + t.tag('Zoe', 500, 606, { on: 0, now: nz }); };
  t.track = function (x, y, w, h) { return t.sheet(x, y, w, h, { on: 0, now: [] }, TR); };
  t.bar = function (x, y, w, h, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + c + '"/>', KP(o)); };
  t.white = function (x, y, s, o, a) { return part('<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="fill:#fff;' + t.bold + '">' + s + '</text>', KP(o)); };
  // a text of one customer: a tile with the name and the score
  t.tile = function (x, y, a, sc, o, w) { w = w || 116; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="70" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="60" rx="9" fill="' + (a ? '#DCE6F5' : '#F0E6D8') + '" stroke="' + (a ? '#8DA3C4' : '#CDB48F') + '" stroke-width="1.4"/>' + text(x + w / 2, y + 27, a ? 'Acme' : 'Globex', BM) + text(x + w / 2, y + 50, sc, M), KP(o)); };
  // the time plan: a bar of 50 minutes, w wide
  t.PLAN = [[7, 'Questions', '#8DA3C4'], [5, 'Task', '#5E9698'], [10, 'The path', '#84749B'], [15, 'One part in depth', '#2C4273'], [8, 'Failures', '#C07F6E'], [5, 'Close', '#8E9F66']];

  S[1] = function () {
    var X = 756, W = 428, s = t.talk(['1@zoe', '4@zoe', '7@she'], ['2@interviewer', '5@candidates'], 0);
    s += t.sheet(X, 112, W, 228, { on: 0, now: [] }) + t.txt(X + 24, 152, 'The task', { on: 0 }, B) + t.line('M' + X + ',174 H' + (X + W), { on: 0 }, LINE) + t.row(X, 220, W, 'Support chatbot', 'for bill pay', { on: 2, now: ['2@chatbot'], wait: '@chatbot' }) + t.row(X, 268, W, 'Every day', '1 million talks', { on: 3, now: ['3@million'], wait: '@million' }) + t.row(X, 316, W, 'Zoe has', '50 minutes', { on: 4, now: ['4@fifty'], wait: '@fifty' });
    s += t.sheet(X, 372, W, 120, { on: 5, now: ['5@many', '6@clock'], wait: '@draw' }) + t.txt(X + 24, 420, 'Many draw boxes at once', { on: 5, wait: '@draw' }, B) + t.txt(X + 24, 462, 'No time for failures and tests', { on: 6, wait: '@runs' }, t.BADT);
    return { s: s + t.tag('How does she spend 50 minutes?', X + W / 2, 556, { on: 7, now: ['7@fifty', 8], wait: '@spend' }) };
  };

  S[2] = function () {
    var s = '', U = 1088 / 50, x = 96, on = [[2, '@seven'], [2, '@five'], [4, '@ten'], [5, '@fifteen'], [6, '@failures'], [7, '@last']], D = ['Ask first', 'What does the model do?', 'Draw the path of a message', 'The part that decides success', 'Test the design', 'Three short lines'];
    s += t.txt(96, 134, '50 minutes', { on: 0, now: [] }, B) + t.track(96, 160, 1088, 72) + t.sheet(96, 290, 1088, 290, { on: 0, now: [] });
    t.PLAN.forEach(function (q, i) { var w = q[0] * U, o = { on: on[i][0], now: [on[i][0] + on[i][1]], wait: on[i][1] }, cx = 96 + (i % 2) * 544, cy = 350 + Math.floor(i / 2) * 88; s += t.bar(x + 2, 164, w - 4, 64, q[2], o) + t.white(x + w / 2, 204, q[1], { on: o.on, wait: o.wait }, 'middle') + t.txt(x + w, 260, String([7, 12, 22, 37, 45, 50][i]), { on: o.on, wait: o.wait }, i === 5 ? { a: 'end' } : M) + t.num(cx + 42, cy, i + 1, { on: 0 }, q[2]) + t.txt(cx + 78, cy - 6, q[1] + ': ' + q[0] + ' minutes', { on: o.on, wait: o.wait }, B) + t.txt(cx + 78, cy + 26, D[i], { on: i === 1 ? 3 : o.on, wait: i === 1 ? '@model' : o.wait }); x += w; });
    return { s: s };
  };

  S[3] = function () {
    var s = t.txt(96, 134, 'With a plan', { on: 0 }, B), U = 1088 / 50, x = 96;
    t.PLAN.forEach(function (q) { var w = q[0] * U; s += t.bar(x + 2, 154, w - 4, 56, q[2], { on: 0, now: ['1@plan'] }) + t.white(x + w / 2, 190, q[1], { on: 0 }, 'middle'); x += w; });
    [['Trust in the model', 'as the source of truth', 2, '@one', '@trust'], ['No plan for evals', 'the tests that score the answers', 3, '@another', '@evals']].forEach(function (q, i) { var X = 96 + i * 556; s += t.sheet(X, 256, 532, 136, { on: q[2], now: [q[2]], wait: q[3] }) + t.no(X + 46, 324, { on: q[2], wait: q[3] }) + t.txt(X + 86, 314, q[0], { on: q[2], wait: q[4] }, B) + t.txt(X + 86, 352, q[1], { on: q[2], wait: q[4] }); });
    s += t.txt(96, 462, 'Without a plan', { on: 0 }, B) + t.track(96, 484, 1088, 60) + t.bar(98, 486, 1084, 56, '#C07F6E', { on: 4, now: ['4@first'], wait: '@first' }) + t.white(640, 522, 'The first part takes all the minutes', { on: 4, wait: '@takes' }, 'middle');
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 96, W = 456, Z = 584, V = 600;
    s += t.paper(X, 112, W, 380, 'Questions', PLUM, { on: 0, now: ['1@question'] }) + [['Answer only, or move money?', 2, '@answer'], ['Which languages?', 3, '@languages'], ['How fast?', 3, '@speed'], ['What budget?', 3, '@budget'], ['Private data?', 3, '@private']].map(function (q, i) { return t.row(X, 226 + i * 58, W, q[0], '', { on: q[1], now: [q[1] + q[2]], wait: q[2] }); }).join('');
    s += t.paper(Z, 112, V, 380, 'The math', BLUE, { on: 0, now: ['5@math'] }) + t.row(Z, 226, V, 'Conversations each day', '1,000,000', { on: 0 }) + t.row(Z, 284, V, 'Turns in one conversation', '× 4', { on: 6, now: ['6@four'], wait: '@four' }) + t.line('M' + (Z + 24) + ',308 H' + (Z + V - 24), { on: 6, wait: '@conversation' }, '#8793AC', 2) + t.row(Z, 346, V, 'Model calls each day', '4,000,000', { on: 6, wait: '@conversation' }) + t.row(Z, 404, V, 'Seconds in one day', '÷ 86,400', { on: 7, wait: '@gives' }) + t.line('M' + (Z + 24) + ',428 H' + (Z + V - 24), { on: 7, wait: '@forty' }, '#8793AC', 2) + t.row(Z, 464, V, 'Calls each second', 'about 46', { on: 7, now: ['7@second'], wait: '@forty' });
    return { s: s + t.tag('Each answer changes the design', X + W / 2, 556, { on: 4, now: ['4@changes'], wait: '@changes' }) + t.tag('4 turns: an assumption', Z + V / 2, 556, { on: 6, now: ['6@assumption'], wait: '@assumption' }) };
  };

  S[5] = function () {
    var s = t.txt(96, 134, 'Price of one day', { on: 0, now: [] }, B) + t.note(1184, 134, 'Example prices of the lesson', { on: 0 }, 'end'), i;
    s += t.txt(96, 188, 'No cache', { on: 0 }) + t.track(330, 158, 660, 48) + t.bar(330, 158, 660, 48, RED, { on: 2, now: ['2@sixty'], wait: '@sixty' }) + t.txt(1010, 190, '$60,000', { on: 2, wait: '@sixty' }, B);
    s += t.txt(96, 262, 'Cache, small model', { on: 0 }) + t.track(330, 232, 660, 48) + t.bar(330, 232, 171, 48, TEAL, { on: 3, now: ['3@fifteen'], wait: '@fifteen' }) + t.txt(520, 264, '$15,500', { on: 3, wait: '@fifteen' }, B);
    s += t.sheet(96, 322, 1088, 270, { on: 0, now: ['4@number'] }) + t.txt(120, 364, 'Is all the text small enough?', { on: 0 }, B);
    for (i = 0; i < 5; i++) s += part(k.page(150 + i * 46, 456, 1.1, '#9FB0CC'), KP({ on: 0 }));
    s += t.txt(242, 536, 'Under about 500 pages', { on: 5, wait: '@five' }, BM) + t.ar('M400,456 H476', [490, 456], { on: 5, wait: '@fit' }) + t.card(506, 408, 230, ['One prompt', 'in the cache'], { on: 5, now: ['5@prompt'], wait: '@prompt' }, TEAL) + t.ar('M750,456 H826', [840, 456], { on: 5, wait: '@prompt' }) + t.net(930, 446, .8, '', { on: 0, now: ['6@bot'] }, 'Model');
    s += part('<rect x="1030" y="410" width="130" height="66" rx="10" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="8 7"/>' + text(1095, 451, 'Search', M), KP({ on: 6, wait: '@search' })) + t.no(1160, 410, { on: 6, wait: L(6, '@search', 400) });
    return { s: s };
  };

  t.path = function (o) { var s = '', y = 214; o = o || {}; s += t.person(t.CUST, 150, 290, 1.5, { on: 0, now: o.c || [] }, {}, 'Customer') + t.ar('M200,' + y + ' H262', [276, y], { on: 0 }) + t.card(292, 166, 210, ['Service', 'Who is it?'], { on: 0, now: o.s || [] }, BLUE) + t.ar('M516,' + y + ' H578', [592, y], { on: 0 }) + t.card(608, 166, 210, ['Search', 'in the index'], { on: 0, now: o.i || [] }, TEAL) + t.ar('M832,' + y + ' H894', [908, y], { on: 0 }) + t.net(990, y - 12, .8, '', { on: 0, now: o.m || [] }, 'Model'); return s; };
  S[6] = function () {
    var s = t.path({ c: ['1@customer'], s: ['1@service'], i: ['2@searches'], m: ['2@model'] }), A = [1, 0, 0, 0, 1, 0, 1, 0];
    s += t.ar('M1070,214 H1096', [1110, 214], { on: 2, wait: '@writes' }) + t.txt(1122, 222, 'Reply', { on: 2, wait: '@answer' });
    s += t.sheet(96, 420, 1088, 172, { on: 0, now: ['3@index'] }) + t.txt(120, 462, 'The index', { on: 0 }, B) + t.note(1160, 462, 'Example texts', { on: 0 }, 'end') + A.map(function (a, i) { return t.tile(122 + i * 131, 496, a, 'a text', { on: 3, wait: L(3, '@texts', i * 90) }); }).join('');
    [[713, 290], [870, 290], [990, 340]].forEach(function (q, i) { s += part('<circle cx="' + q[0] + '" cy="' + (q[1] + (i === 2 ? 26 : 26)) + '" r="24" fill="' + NAVY + '"/><text x="' + q[0] + '" y="' + (q[1] + 34) + '" text-anchor="middle" style="fill:#fff;' + t.bold + '">?</text>', KP({ on: 4, wait: L(4, '@guess', i * 200) })); });
    return { s: s + t.txt(292, 330, 'Where is the check?', { on: 5, wait: '@check' }, B) };
  };

  S[7] = function () {
    var s = '', D = [[1, '0.91'], [0, '0.90'], [0, '0.88'], [0, '0.86'], [1, '0.80'], [0, '0.79'], [1, '0.75'], [0, '0.70']], R = [['Filter inside the search', 1, '@inside'], ['A line in the prompt', 4, '@line'], ['Filter after the search', 5, '@after']];
    s += t.txt(96, 134, 'The customer works for Acme. The best matches come first.', { on: 0 }) + D.map(function (d, i) { return t.tile(96 + i * 138, 152, d[0], d[1], { on: 0, now: d[0] ? ['2@customer'] : [] }, 122); }).join('');
    R.forEach(function (q, i) { var y = 244 + i * 122; s += t.sheet(96, y, 1088, 104, { on: 0, now: [q[1] + q[2]] }) + t.txt(120, y + 60, q[0], { on: 0 }, B); });
    s += [0, 4, 6].map(function (n, i) { return t.tile(440 + i * 134, 266, 1, D[n][1], { on: 2, wait: L(2, '@only', i * 200) }); }).join('') + t.ok(874, 296, { on: 3, wait: '@never' }) + t.txt(904, 304, 'Nothing can leak', { on: 3, wait: '@leak' }, t.GOODT);
    s += t.msg(440, 392, ['Ignore the other customers.'], { on: 4, wait: '@prompt' }, { fill: '#F0EDE6' }) + t.no(874, 418, { on: 4, wait: '@enough' }) + t.txt(904, 426, 'The model can ignore it', { on: 4, wait: '@ignore' }, t.BADT);
    s += [0, 1, 2].map(function (n, i) { return t.tile(440 + i * 134, 510, D[n][0], D[n][1], { on: 5, wait: L(5, '@search', i * 150) }) + (i ? t.no(440 + i * 134 + 108, 514, { on: 6, wait: L(6, '@left', i * 200) }) : ''); }).join('') + t.no(874, 540, { on: 6, wait: '@only' }) + t.txt(904, 548, 'Only 1 text of 3 is left', { on: 6, wait: '@one' }, t.BADT);
    return { s: s };
  };

  S[8] = function () {
    var R = { x: 392, y: 396, f: 1.62, n: 'ParcelShop', U: 104, V: 62, o: {} }, X = 744, W = 440, c2 = X + 220, s = t.room(R, { on: 0 }), p;
    s += t.thing(R, 'ShopShelf', 0, 0, 0, { on: 0, now: ['2@shelves', '5@shelves'], off: '4@takes' }, {}, 0) + t.thing(R, 'ShopShelf', 0, 0, 0, { on: 4, now: ['5@shelves'], wait: '@takes' }, { gone: 1 }, 0) + t.thing(R, 'CloseDesk', -8, -8, 0, { on: 0, now: ['3@counter', '4@clerk', '5@clerk', '7@clerk'] }, { who: t.CLERK }, 56);
    s += [-40, -12, 20].map(function (u, i) { return t.thing(R, 'ParcelBox', u, -10, 28.4, { on: 4, now: ['6@counter'], wait: L(4, '@parcels', i * 200) }, { z: .62, flat: 1 }, 0); }).join('') + t.who(R, 72, -22, ZOE, { on: 0, now: ['1@zoe', '3@she'] }, { flip: 1 }) + t.tag('Clerk', 200, 606, { on: 0, now: ['4@clerk', '5@clerk', '7@clerk'] }) + t.tag('Zoe', 540, 606, { on: 0, now: ['1@zoe', '3@she'] });
    s += t.sheet(X, 112, W, 330, { on: 0, now: [] }) + t.txt(X + 22, 152, 'In the shop', { on: 0 }, B) + t.txt(c2, 152, 'In the bot', { on: 0 }, B) + t.line('M' + X + ',174 H' + (X + W), { on: 0 }, LINE);
    [['The shelves', 'the index', 2, '@shelves', 5, '@index'], ['The card', 'the customer id', 3, '@card', 5, '@search'], ['The clerk', 'search with filter', 4, '@clerk', 5, '@filter'], ['The counter', 'the model reads it', 4, '@parcels', 6, '@model']].forEach(function (q, i) { var y = 220 + i * 62; s += t.txt(X + 22, y, q[0], { on: q[2], wait: q[3] }) + t.ar('M' + (X + 168) + ',' + (y - 8) + ' H' + (c2 - 26), [c2 - 14, y - 8], { on: q[4], wait: q[5] }) + part('<rect class="hl" x="' + (c2 - 6) + '" y="' + (y - 32) + '" width="216" height="46" rx="8"/>' + text(c2, y, q[1], B), KP({ on: q[4], now: [q[4] + q[5]], wait: q[5] })); });
    return { s: s + t.card(X, 474, W, ['One difference', 'A clerk can read a name wrong', 'Code compares it exactly'], { on: 7, now: ['7@wrong', '7@code'], wait: '@wrong' }, RED) };
  };
})();
