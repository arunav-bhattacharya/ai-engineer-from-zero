/* Steps 2 to 9 */
(function () {
  var k = KIT, S = k.S, t = k.t3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, w = k.work, d = k.d3, KP = w.KP, C = k.tokd, v = k.studio, GONE = { x: 0, y: 0, o: 0 };
  function bubble(x, y, w, m, right) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (m * 18 + 18) + '" rx="10" fill="' + (right ? '#DCE6F6' : '#F0EDE6') + '"/>' + t.lines(x + 14, y + 14, w - 28, m, 18, right ? '#A9BCDD' : '#CFC8BA'); }

  // step 2: the usage page
  S[2] = function () {
    var s = '', X = 372, W = 812, bar = function (y, n, v, m, c, o) { return part('<rect class="hl" x="' + (X + 14) + '" y="' + (y - 27) + '" width="' + (W - 28) + '" height="54" rx="10"/>' + text(X + 32, y + 8, n) + t.bar(X + 200, y, v, 1, c, 30, 0) + text(X + W - 32, y + 8, m, { a: 'end', s: bold }), KP(o)); };
    s += k.person('Kate', 214, 420, 2.3, { on: 0, now: ['1@kate', '2@she'] });
    s += d.duo(X, 190, 560, 'Support chat of the tea shop', 'An AI model writes the answers', { on: 1, off: 2, now: ['1@support'], wait: '@support' }, NAVY, 0, { on: 1, off: 2, wait: '@tea' });
    s += w.win(X, 110, W, 482, 'Usage of this month', 'data', { on: 2, now: ['2@usage'], wait: '@opens' });
    s += bar(206, 'Plan', 110, '$100', '#A9B5CD', { on: 2, now: ['3@plan'], wait: '@company' }) + bar(262, 'This month', 440, '$400', '#C07F6E', { on: 3, now: ['3@four'], wait: '@shows' });
    s += part('<path d="M' + (X + 32) + ',306 H' + (X + W - 32) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 4 })) + w.ok(X + 46, 344, { on: 4, wait: '@customers' }) + w.txt(X + 72, 352, 'Customers: the same', { on: 4, wait: '@customers' }) + w.ok(X + 336, 344, { on: 4, wait: '@model' }) + w.txt(X + 362, 352, 'Model: the same', { on: 4, wait: '@model' }) + w.tag('Chats: longer', X + 680, 344, { on: 4, now: ['4@longer'], wait: '@chats' });
    s += w.txt(X + 32, 422, 'Tokens', { on: 5, wait: '@table' }, B) + w.txt(X + W - 32, 422, 'Price', { on: 5, wait: '@table' }, { a: 'end', s: bold }) + bar(464, 'Input', 356, '165 million: $329', t.IN, { on: 5, now: ['5@input'], wait: '@table' }) + bar(520, 'Output', 77, '7 million: $71', t.AC, { on: 5, now: [], wait: '@table+200' });
    s += w.note(X + W, 626, 'Example numbers', { on: 2, wait: '@company' }, 'end');
    return { s: s };
  };

  // step 3: tokens and prices
  S[3] = function () {
    var s = '', q = t.row2(96, ['Where', 'is', 'my', 'tea', '?'], 8), a = t.row2(836, ['It', 'comes', 'on', 'Friday', '.'], 8), y = 190, end = q[4].x + q[4].w / 2;
    s += q.map(function (p, i) { return part(t.tile(p.x, y, p.t), { on: 1, now: ['2@input'], cls: 'keep', wait: L(1, '@tokens', 0) + i * 160 }); }).join('') + t.model(640, y, .8, 'm2', { on: 2, now: ['2@model', '3@model'], wait: '@model' });
    s += part(arrow('M' + (end + 14) + ',190 H536', [548, 190], NAVY), { on: 2, cls: 'draw keep', wait: '@reads' }) + part(label((96 + end) / 2, 262, 'Input'), { on: 2, now: ['2@input'], wait: '@input' });
    s += part(arrow('M732,190 H812', [824, 190], GREEN), { on: 3, cls: 'draw keep', wait: '@output' }) + a.map(function (p, i) { return part(t.tile(p.x, y, p.t, { c: '#93AB90' }), { on: 3, now: ['3@output'], cls: 'keep', wait: L(3, '@writes', 0) + i * 150 }); }).join('') + part(label((836 + a[4].x + a[4].w / 2) / 2, 262, 'Output'), { on: 3, now: ['3@output'], wait: '@output' });
    s += part(k.paper(96, 330, 1094, 210, 'Price of one million tokens: Claude Sonnet 5.5', '#5B7195'), { on: 4, cls: 'keep', wait: '@million' }) + part(k.hi(108, 430, 1070) + text(122, 438.2, 'Input') + t.bar(260, 430, 144, 1, t.IN, 26, 0) + text(1160, 438.2, '$2', { a: 'end', s: bold }), { on: 4, now: ['4@two'], cls: 'keep', wait: '@two' }) + part(k.hi(108, 490, 1070) + text(122, 498.2, 'Output') + t.bar(260, 490, 720, 1, t.AC, 26, 0) + text(1160, 498.2, '$10', { a: 'end', s: bold }), { on: 4, now: ['4@ten'], cls: 'keep', wait: '@ten' });
    s += part(label(0, 590, '1 token written = 5 tokens read', null, { left: 96 }), { on: 5, now: ['5@five'], wait: '@five' }) + part(text(1190, 598.2, 'Example prices, 2026', { a: 'end', c: 'k' }), { on: 6, cls: 'keep', wait: '@example' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m2', mv, [L(3, '@model', 0)]); } } };
  };


  // step 5: the cash book
  S[5] = function () {
    var s = t.shop({ on: 1, wait: 0 }), y6 = t.RY(6);
    s += t.kate({ on: 1, now: ['1@kate'], wait: 0 }) + t.keeper({ on: 2, now: ['2@bookkeeper', '5@he'], wait: '@bookkeeper' }) + t.tagKate({ on: 1, now: ['1@kate'], wait: 0 }) + t.tagKeeper({ on: 2, now: ['2@bookkeeper', '5@he'], wait: '@bookkeeper' });
    s += t.page({ on: 1, wait: '@cash' }) + [0, 1, 2, 3, 4, 5].map(function (i) { return t.row(i, { on: 2, now: i === 5 ? ['5@takes'] : [], wait: L(2, '@writes', 0) + i * 240 }, { balance: 0 }) + t.cell(t.BX, i, String(t.BOOK[i][2]), '', { on: 3, wait: L(3, '@balance', 0) + i * 200 }); }).join('');
    s += t.row(6, { on: 4, now: ['4@sale'], wait: '@sale' }, { balance: 0 }) + t.cell(t.BX, 6, '242', GREEN, { on: 5, wait: '@adds+500' });
    s += part(label(0, 612, '230 + 12: one sum', null, { left: 650 }), { on: 5, now: ['5@adds', '6@one'], wait: '@adds' }) + part(label(0, 612, 'By the hour', null, { left: 434 }), { on: 2, now: ['2@hour'], wait: '@hour' });
    s += part('<rect x="' + (t.BX - 82) + '" y="' + (t.RY(0) - 24) + '" width="96" height="' + (5 * 45 + 48) + '" rx="9" fill="none" stroke="' + NAVY + '" stroke-width="2.2"/>', { on: 6, cls: 'keep', wait: '@balance' });
    return { s: s };
  };

  // step 6: the change in line one
  S[6] = function () {
    var a4 = L(4, '@all', 0), s = t.shop({ on: 1, wait: 0 }, { hour: 180, min: 0 }) + t.shop({ on: 4, wait: a4 + 900 }, { hour: 195, min: 180 }) + t.shop({ on: 4, wait: a4 + 1900 }, { hour: 210, min: 0 }) + t.shop({ on: 5, wait: '@hours' }, { hour: 240, min: 0 });
    s += t.kate({ on: 1, now: ['1@kate', '5@kate'], wait: 0 }) + t.keeper({ on: 1, now: ['4@bookkeeper', '5@hours'], wait: 0 }) + t.tagKate({ on: 1, now: ['1@kate', '5@kate'], wait: 0 }) + t.tagKeeper({ on: 1, now: ['4@bookkeeper', '5@hours'], wait: 0 });
    s += t.page({ on: 0 }) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return t.row(i, { on: 0, now: i ? (i === 6 ? ['6@last'] : []) : ['1@mistake', '2@ninety'] }, { balance: 0, amount: i ? 1 : 0 }); }).join('');
    s += t.cell(t.AX, 0, '100', '', { on: 0, off: '2@ninety' }) + t.cell(t.AX, 0, '90', BAD, { on: 2, wait: '@ninety' }) + t.cell(t.BX, 0, '100', '', { on: 0, off: '2@ninety' }) + t.cell(t.BX, 0, '90', BAD, { on: 2, wait: '@ninety+300' });
    s += [1, 2, 3, 4, 5, 6].map(function (i) { var y = t.RY(i), b = t.BOOK[i]; return t.cell(t.BX, i, String(b[2]), '', { on: 0, off: '3@wrong' }) + t.cell(t.BX, i, String(b[2]), BAD, { on: 3, off: '4@all+' + (300 + i * 420), wait: '@wrong' }) + part('<path d="M' + (t.BX - 54) + ',' + y + ' h58" stroke="' + BAD + '" stroke-width="2.4" stroke-linecap="round"/>', { on: 3, off: '4@all+' + (300 + i * 420), cls: 'keep', wait: '@wrong+300' }) + part(text(t.BX, y + 8.2, String(b[3]), { a: 'end', s: bold + ';fill:' + GREEN }), Object.assign({ on: 4, cls: 'keep', wait: a4 + 300 + i * 420 }, i === 6 ? { off: '6@last' } : {})); }).join('');
    s += part('<rect class="hl" x="' + (t.BX - 66) + '" y="' + (t.RY(6) - 21) + '" width="80" height="42"/>' + text(t.BX, t.RY(6) + 8.2, String(t.BOOK[6][3]), { a: 'end', s: bold + ';fill:' + GREEN }), { on: 6, now: ['6@last'], cls: 'keep', wait: '@last' });
    s += part(arrow('M630,' + t.RY(0) + ' V' + (t.RY(6) - 12), [630, t.RY(6)], NAVY, { a: 90 }), { on: 4, cls: 'draw keep', wait: '@all' }) + part(label(0, 612, 'By the hour', null, { left: 434 }), { on: 5, now: ['5@hours'], wait: '@hours' });
    s += part(label(0, 612, 'Change at the top: all', null, { left: 650 }), { on: 5, now: ['5@pays'], wait: '@small' }) + part(label(0, 612, 'Last line: one sum', null, { left: 946 }), { on: 6, now: ['6@last'], wait: '@last' });
    return { s: s };
  };

  // step 7: the numbers of the tokens
  S[7] = function () {
    var s = '', T = t.row2(96, ['You', 'help', 'in', 'a', 'tea', 'shop', '.', 'Is', 'it', 'open', '?'], 12), y = 236, m = 7, a = L(1, '@first', 0);
    s += T.slice(0, m).map(function (p, i) { return part(t.tile(p.x, y, p.t), { on: 1, now: ['1@order'], cls: 'keep', wait: a + i * 200 }); }).join('') + part(arrow('M96,136 H' + (T[6].x - 4) + '', [T[6].x + 8, 136], NAVY), { on: 1, cls: 'draw keep', wait: '@first' });
    s += T.slice(0, m).map(function (p, i) { return part(t.strip(p.x, 330, p.w, i + 3), { on: 2, now: i < 6 ? ['4@before'] : [], cls: 'keep', wait: L(2, '@numbers', 0) - 500 + i * 220 }); }).join('') + part(label(0, 400, 'A set of numbers for each token', null, { left: 96 }), { on: 2, now: ['2@numbers'], wait: '@numbers' });
    var u0 = T[0].x - T[0].w / 2, u1 = T[4].x + T[4].w / 2, um = (u0 + u1) / 2;
    s += part('<path d="M' + u0 + ',204 v-10 H' + u1 + ' v10" fill="none" stroke="#5E9698" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' + arrow('M' + um + ',194 C' + um + ',150 ' + T[5].x + ',150 ' + T[5].x + ',196', [T[5].x, 209], '#5E9698', { a: 90 }), { on: 3, off: 4, cls: 'draw keep', wait: '@depend' }) + part(label(0, 460, 'Only from the tokens before', null, { left: 96 }), { on: 3, now: ['3@only'], wait: '@only' }) + part(text(456, 468.2, 'like a balance, only from the lines above'), { on: 3, cls: 'keep', wait: '@balance' });
    s += T.slice(m).map(function (p, i) { return part(t.tile(p.x, y, p.t, { c: NAVY }), { on: 4, now: ['4@new'], cls: 'keep', wait: L(4, '@new', 0) + i * 160 }) + part(t.strip(p.x, 330, p.w, i + 12), { on: 4, cls: 'keep', wait: L(4, '@end', 0) + 300 + i * 160 }); }).join('') + part(label((T[7].x + T[10].x) / 2, 400, 'New text'), { on: 4, now: ['4@new'], wait: '@new' });
    s += part(k.tick(108, 520) + text(132, 528.2, 'All these numbers are still right', { s: 'fill:' + GREEN }), { on: 4, cls: 'keep', wait: '@right' }) + part(label(0, 588, 'Nobody keeps them? Then all the work starts again', null, { left: 96 }), { on: 5, now: ['5@again'], wait: '@nobody' });
    return { s: s };
  };

  // step 9: the real run
  S[9] = function () {
    var s = '', R = [[3928, '3,928', 0], [3931, '3,931', 0], [21, '21', '3,912'], [17, '17', '3,912'], [20, '20', '3,912']], y = function (i) { return 246 + i * 56; }, X = 250, W = 560, on = [3, 3, 4, 4, 4], at = ['@first', '@two', '@three', '@rest', '@rest'];
    s += part(k.paper(96, 106, 1094, 414, '5 calls, the same 200 rules, a new question each time', '#5B7195'), { on: 3, cls: 'keep', wait: 0 });
    s += part([['Read new', NAVY], ['From the cache', '#A9CAC6']].map(function (q, i) { var x = 250 + i * 176; return '<rect x="' + x + '" y="186" width="22" height="22" rx="5" fill="' + q[1] + '"/>' + text(x + 32, 205.2, q[0], { c: 'k' }); }).join('') + text(1166, 205.2, 'Time', { a: 'end', c: 'k' }), { on: 3, cls: 'keep', wait: 0 });
    s += R.map(function (r, i) { var v = r[0] / 3940, w = Math.max(8, W * v); return part('<rect class="hl" x="108" y="' + (y(i) - 26) + '" width="1070" height="52" rx="8"/>' + text(122, y(i) + 8.2, 'Call ' + (i + 1)) + '<rect x="' + X + '" y="' + (y(i) - 14) + '" width="' + w + '" height="28" rx="5" fill="' + NAVY + '"/>' + (r[2] ? '<rect x="' + (X + w + 2) + '" y="' + (y(i) - 14) + '" width="' + (W - w - 2) + '" height="28" rx="5" fill="#A9CAC6"/>' : '') + text(X + W + 18, y(i) + 8.2, r[1] + (r[2] ? ' new' : ''), { s: bold }), { on: on[i], now: i < 3 ? [on[i] + at[i], '5@second'].slice(0, i === 2 ? 2 : 1) : [], cls: 'keep', wait: i > 2 ? L(4, '@rest', 0) + 500 + (i - 3) * 260 : at[i] }) + part(text(1166, y(i) + 8.2, r[2] ? 'under 1 s' : 'over 4 s', { a: 'end', s: r[2] ? 'fill:' + GREEN : 'fill:' + BAD }), { on: i > 1 ? 5 : on[i], cls: 'keep', wait: i > 1 ? '@less' : '@seconds' }); }).join('');
    s += part(label(0, 570, 'The same start: most of the work is saved', null, { left: 96 }), { on: 6, now: ['6@cache'], wait: '@saves' }) + part(t.small(96, 626, 'Real run of a small model on our computer'), { on: 3, cls: 'keep', wait: '@seconds' });
    // sentences 1 and 2: what one call sends: the rules, and a new question at the end
    var P = function (x) { return { x: x, y: 250, rx: -14, ry: -8 }; }, B9 = [['c9r', 400, 1, '@list'], ['c9q', 790, 2, '@new'], ['c9m', 1040, 1, '@small']], rest = function (n) { B9.forEach(function (q) { v.move(q[0], false, [[0, n >= q[2] ? P(q[1]) : GONE]]); }); };
    s += v.scene(v.solid('c9r', '200 rules', 580, 110, 'violet', { d: 70, fs: 36, r: 16 }) + v.solid('c9q', 'Question', 180, 110, 'blue', { d: 70, fs: 30, r: 16 }) + v.solid('c9m', 'Small model', 220, 150, 'slate', { d: 90, fs: 30, r: 16 }), { on: 1, off: 3, wait: 0 }, 'c9c', [2600, '45% 48%']);
    s += part(label(400, 360, 'The same each time: almost 4,000 tokens'), { on: 2, off: 3, now: ['2@same'], wait: '@same' }) + part(label(790, 360, 'New each time'), { on: 2, off: 3, now: ['2@new'], wait: '@new' });
    var into = function (q, mv) { if (mv) v.move(q[0], true, v.slide(P(q[1]), L(q[2], q[3], -100), 620, 160)); };
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); into(B9[0], mv); into(B9[2], mv); }, 2: function (mv) { rest(2); into(B9[1], mv); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };
})();
