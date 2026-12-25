/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.t3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold;
  function bubble(x, y, w, m, right) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (m * 18 + 18) + '" rx="10" fill="' + (right ? '#DCE6F6' : '#F0EDE6') + '"/>' + t.lines(x + 14, y + 14, w - 28, m, 18, right ? '#A9BCDD' : '#CFC8BA'); }

  // step 1: the invoice
  S[1] = function () {
    var C = k.chatPlace({ name: 'Kate', app: 'Tea shop: support', x: 232, y: 106, w: 370, h: 500, nx: 150, ny: 470 }), s = '', x = C.x, r = C.x + C.w;
    s += C.who({ on: 1, now: ['1@kate', '2@kate', 6] }) + C.win({ on: 1, now: ['1@web'], wait: '@web' });
    s += part(bubble(r - 214, 176, 196, 1, 1) + bubble(x + 18, 226, 240, 2), { on: 1, cls: 'keep', wait: '@support' });
    s += t.model(880, 176, .8, 'm1', { on: 2, now: ['2@model', '4@model'], wait: '@model' }) + part(arrow('M612,154 H784', [796, 154], NAVY) + arrow('M796,200 H624', [612, 200], GREEN, { a: 180 }), { on: 2, cls: 'draw keep', wait: '@writes' });
    s += part(k.paper(700, 330, 490, 210, 'Invoice of the first month', '#5B7195'), { on: 3, cls: 'keep', wait: '@invoice' }) + part(text(724, 432, 'Estimate') + t.bar(840, 424, 80, 1, '#C3CBD9', 26, 0), { on: 3, cls: 'keep', wait: '@invoice+300' }) + part('<rect class="hl" x="712" y="462" width="466" height="52" rx="8"/>' + text(724, 496, 'Invoice', B) + t.bar(840, 488, 320, 1, NAVY, 26, 0), { on: 3, now: ['3@four'], cls: 'keep', wait: '@four' }) + part(label(0, 594, '4 times more', null, { left: 700 }), { on: 3, now: ['3@four'], wait: '@four' });
    s += part(label(0, 154, 'Same model', null, { left: 984 }), { on: 4, now: ['4@model'], wait: '@model' }) + part(label(0, 206, 'Same customers', null, { left: 984 }), { on: 4, now: ['4@customers'], wait: '@customers' });
    s += part(bubble(r - 174, 294, 156, 1, 1) + bubble(x + 18, 340, 220, 1) + bubble(r - 224, 386, 206, 1, 1) + bubble(x + 18, 432, 250, 1), { on: 5, now: ['5@longer'], cls: 'keep', wait: '@longer' }) + part(label(0, 512, 'Longer chats', null, { left: 340 }), { on: 5, now: ['5@longer', '6@longer'], wait: '@longer' });
    return { s: s };
  };

  // step 2: tokens and their prices
  S[2] = function () {
    var s = '', q = t.row2(96, ['Where', 'is', 'my', 'tea', '?'], 8), a = t.row2(836, ['It', 'comes', 'on', 'Friday', '.'], 8), y = 190, end = q[4].x + q[4].w / 2;
    s += q.map(function (p, i) { return part(t.tile(p.x, y, p.t), { on: 1, now: ['2@input'], cls: 'keep', wait: L(1, '@tokens', 0) + i * 160 }); }).join('') + t.model(640, y, .8, 'm2', { on: 2, now: ['2@model', '3@model'], wait: '@model' });
    s += part(arrow('M' + (end + 14) + ',190 H536', [548, 190], NAVY), { on: 2, cls: 'draw keep', wait: '@reads' }) + part(label((96 + end) / 2, 262, 'Input'), { on: 2, now: ['2@input'], wait: '@input' });
    s += part(arrow('M732,190 H812', [824, 190], GREEN), { on: 3, cls: 'draw keep', wait: '@output' }) + a.map(function (p, i) { return part(t.tile(p.x, y, p.t, { c: '#93AB90' }), { on: 3, now: ['3@output'], cls: 'keep', wait: L(3, '@writes', 0) + i * 220 }); }).join('') + part(label((836 + a[4].x + a[4].w / 2) / 2, 262, 'Output'), { on: 3, now: ['3@output'], wait: '@output' });
    s += part(k.paper(96, 330, 1094, 210, 'Price of one million tokens: Claude Sonnet 5.5', '#5B7195'), { on: 4, cls: 'keep', wait: '@million' }) + part(k.hi(108, 430, 1070) + text(122, 438.2, 'Input') + t.bar(260, 430, 144, 1, t.IN, 26, 0) + text(1160, 438.2, '$2', { a: 'end', s: bold }), { on: 4, now: ['4@two'], cls: 'keep', wait: '@two' }) + part(k.hi(108, 490, 1070) + text(122, 498.2, 'Output') + t.bar(260, 490, 720, 1, t.AC, 26, 0) + text(1160, 498.2, '$10', { a: 'end', s: bold }), { on: 4, now: ['4@ten'], cls: 'keep', wait: '@ten' });
    s += part(label(0, 590, '1 token written = 5 tokens read', null, { left: 96 }), { on: 5, now: ['5@five'], wait: '@five' }) + part(text(1190, 598.2, 'Example prices, 2026', { a: 'end', c: 'k' }), { on: 6, cls: 'keep', wait: '@example' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m2', mv, [L(3, '@model', 0)]); } } };
  };

  // the text of question n, as blocks. z: size of one token
  function chat(x, y, m, z, h) { var s = '', p = x, i, b = function (n, c) { s += '<rect x="' + p + '" y="' + (y - h / 2) + '" width="' + (n * z - 1.6) + '" height="' + h + '" rx="3" fill="' + c + '"/>'; p += n * z; }; b(1000, t.SYS); for (i = 1; i < m; i++) { b(300, t.IN); b(300, t.AC); } b(300, t.QC); return { s: s, end: p }; }

  // step 3: the stairs
  S[3] = function () {
    var s = t.model(1080, 250, .8, 'm3', { on: 1, now: ['1@model', '6@model'], wait: 0 }) + part(label(0, 250, 'No memory of the chat', null, { left: 722 }), { on: 1, now: ['1@not'], wait: '@not' }), X = 270, z = .063, R = [[1, '1,300', 3, '@first', '@thousand', 210], [2, '1,900', 4, '@second', '@nine', 274], [3, '2,500', 5, 0, 0, 338], [20, '12,700', 5, '@twenty', '@twelve', 470]];
    s += part([['Instructions', t.SYS], ['Old questions', t.IN], ['Old answers', t.AC], ['New question', t.QC]].map(function (q, i) { var x = 96 + [0, 196, 408, 602][i]; return '<rect x="' + x + '" y="122" width="24" height="24" rx="5" fill="' + q[1] + '"/>' + text(x + 34, 142.2, q[0]); }).join(''), { on: 2, cls: 'keep', wait: '@program' });
    s += R.map(function (r) { var c = chat(X, r[5], r[0], z, 36); return part('<rect class="hl" x="90" y="' + (r[5] - 28) + '" width="' + (r[0] > 9 ? 1106 : 560) + '" height="56" rx="10"/>' + text(96, r[5] + 8.2, 'Question ' + r[0]) + c.s, { on: r[2], now: r[3] ? [r[2] + r[3]] : [], cls: 'keep', wait: r[3] }) + part(text(c.end + 14, r[5] + 8.2, r[1], { s: bold }), { on: r[2], cls: 'keep', wait: r[4] }); }).join('');
    s += part([0, 1, 2].map(function (i) { return '<circle cx="' + (150 + i * 20) + '" cy="404" r="4.5" fill="#8793AC"/>'; }).join(''), { on: 5, cls: 'keep', wait: 0 });
    s += part(label(0, 570, 'All 20 questions: 140,000 input tokens', null, { left: 96 }), { on: 6, now: ['6@hundred'], wait: '@hundred' });
    return { s: s };
  };

  // step 4: the money
  S[4] = function () {
    var s = '', X = 330;
    s += part(k.paper(96, 106, 1094, 240, 'One chat with 20 questions', '#5B7195'), { on: 1, cls: 'keep', wait: '@price' });
    s += part(k.hi(108, 208, 1070) + text(122, 216.2, 'Input: 140,000') + t.bar(X, 208, 616, 1, t.IN, 28, 0) + text(1160, 216.2, '28 cents', { a: 'end', s: bold }), { on: 2, now: ['2@reads', '6@most'], cls: 'keep', wait: '@reads' }) + part(k.hi(108, 260, 1070) + text(122, 268.2, 'Output: 6,000') + t.bar(X, 260, 132, 1, t.AC, 28, 0) + text(1160, 268.2, '6 cents', { a: 'end', s: bold }), { on: 2, now: ['2@writes'], cls: 'keep', wait: '@writes' });
    s += part('<path class="rule" d="M' + 122 + ',290 H1160"/>' + text(122, 324, 'Together', B) + text(1160, 324, '34 cents', { a: 'end', s: bold }), { on: 3, cls: 'keep', wait: '@thirty' });
    s += part('<rect class="hl" x="90" y="386" width="1106" height="60" rx="10"/>' + text(96, 424, '1 question', B) + '<rect x="' + X + '" y="406" width="11" height="22" rx="3" fill="' + NAVY + '"/>' + text(X + 24, 424, 'about half a cent'), { on: 4, now: ['4@one'], cls: 'keep', wait: '@one' });
    s += part('<rect class="hl" x="90" y="446" width="1106" height="60" rx="10"/>' + text(96, 484, '20 questions', B) + '<rect x="' + X + '" y="466" width="660" height="22" rx="5" fill="' + NAVY + '"/>' + text(X + 674, 484, '34 cents'), { on: 5, now: ['5@twenty'], cls: 'keep', wait: '@twenty' });
    s += part(label(0, 562, '20 times more questions', null, { left: 96 }), { on: 5, now: ['5@more'], wait: '@more' }) + part(label(0, 562, '60 times more money', null, { left: 424 }), { on: 5, now: ['5@sixty'], wait: '@sixty' }) + part(label(0, 562, 'It read this text before', null, { left: 716 }), { on: 6, now: ['6@before'], wait: '@before' });
    return { s: s };
  };

  // step 5: the cash book
  S[5] = function () {
    var s = t.shop({ on: 1, wait: 0 }), y6 = t.RY(6);
    s += t.kate({ on: 1, now: ['1@kate'], wait: 0 }) + t.keeper({ on: 2, now: ['2@bookkeeper', '5@he'], wait: '@bookkeeper' }) + t.tagKate({ on: 1, now: ['1@kate'], wait: 0 }) + t.tagKeeper({ on: 2, now: ['2@bookkeeper', '5@he'], wait: '@bookkeeper' });
    s += t.page({ on: 1, wait: '@cash' }) + [0, 1, 2, 3, 4, 5].map(function (i) { return t.row(i, { on: 3, now: i === 5 ? ['5@takes'] : [], wait: L(3, '@line', 0) + i * 150 }); }).join('');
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
    s += part('<path d="M' + u0 + ',204 v-10 H' + u1 + ' v10" fill="none" stroke="#5E9698" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' + arrow('M' + um + ',194 V168 H' + T[5].x + ' V196', [T[5].x, 209], '#5E9698', { a: 90 }), { on: 3, off: 4, cls: 'draw keep', wait: '@depend' }) + part(label(0, 460, 'Only from the tokens before', null, { left: 96 }), { on: 3, now: ['3@only'], wait: '@only' }) + part(text(456, 468.2, 'like a balance, only from the lines above'), { on: 3, cls: 'keep', wait: '@balance' });
    s += T.slice(m).map(function (p, i) { return part(t.tile(p.x, y, p.t, { c: NAVY }), { on: 4, now: ['4@new'], cls: 'keep', wait: L(4, '@new', 0) + i * 160 }) + part(t.strip(p.x, 330, p.w, i + 12), { on: 4, cls: 'keep', wait: L(4, '@end', 0) + 300 + i * 160 }); }).join('') + part(label((T[7].x + T[10].x) / 2, 400, 'New text'), { on: 4, now: ['4@new'], wait: '@new' });
    s += part(k.tick(108, 520) + text(132, 528.2, 'All these numbers are still right', { s: 'fill:' + GREEN }), { on: 4, cls: 'keep', wait: '@right' }) + part(label(0, 588, 'Nobody keeps them? Then all the work starts again', null, { left: 96 }), { on: 5, now: ['5@again'], wait: '@nobody' });
    return { s: s };
  };

  // step 8: the cache
  S[8] = function () {
    var s = '', by = [172, 244, 316], N = ['Instructions', 'The chat until now', 'New question'], CC = [t.SYS, t.IN, t.QC];
    s += part('<rect class="sheet" x="560" y="112" width="630" height="300" rx="14"/>' + text(584, 150, 'Server', B), { on: 1, cls: 'keep', wait: '@server' }) + t.model(690, 252, .8, 'm8', { on: 1, now: ['6@model'], wait: '@server' });
    s += part('<rect class="hl" x="834" y="156" width="340" height="236" rx="14"/><rect x="840" y="162" width="328" height="224" rx="10" fill="#EEF3FA" stroke="#8DA3C4" stroke-width="1.5"/>', { on: 1, now: ['2@prompt', '4@cache'], cls: 'keep', wait: '@keep' }) + [0, 1, 2].map(function (i) { return part(t.strip(1004, 218 + i * 60, 280, i + 4), { on: 1, cls: 'keep', wait: L(1, '@numbers', 0) + i * 260 }); }).join('') + part(arrow('M766,274 H822', [834, 274], NAVY), { on: 1, cls: 'draw keep', wait: '@numbers' });
    s += part(label(1004, 448, 'Prompt cache'), { on: 2, now: ['2@prompt', '4@cache'], wait: '@prompt' });
    s += part(text(96, 142, 'Prompt', B), { on: 3, cls: 'keep', wait: '@prompt' }) + N.map(function (q, i) { return t.block(96, by[i] - 14, 330, 52, q, CC[i], { on: 3, now: ['3@text'], wait: L(3, '@text', 0) + i * 220 }); }).join('') + part(arrow('M438,256 H594', [606, 256], NAVY), { on: 3, cls: 'draw keep', wait: '@sends' });
    s += part(label(0, 516, 'cache = keeps finished work', null, { left: 96 }), { on: 4, now: ['4@keeps'], wait: '@keeps' }) + part(label(0, 516, 'Like the column with the balances', null, { left: 454 }), { on: 5, now: ['5@column'], wait: '@column' });
    s += part(k.cross(108, 584) + text(134, 592.2, 'The cache does not keep answers', { s: 'fill:' + BAD }), { on: 6, cls: 'keep', wait: '@answers' });
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('m8', mv, [L(1, '@numbers', 0)]); }, 6: function (mv) { if (mv) k.pulse('m8', mv, [L(6, '@model', 0)]); } } };
  };
})();
