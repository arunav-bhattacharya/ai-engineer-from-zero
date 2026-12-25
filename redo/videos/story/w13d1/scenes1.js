/* Steps 1 to 8: the one line, the three steps, the parcel, the names, the time, the block, the parent, the error. */
(function () {
  var k = KIT, S = k.S, t = k.t, L = t.L, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok, ZO = k.CAST.Zoe, BLUE = '#DCE5F4', SAND = '#F0EDE6', P2 = function (h, q) { return k.part(h, t.KP(q)); };

  S[1] = function () {
    var s = '', X = 250, W = 420;
    s += t.man(t.ANA, 150, 400, 1.5, '0 1@ana', { pose: 'phone' }, 'Ana') + t.win(X, 108, W, 400, 'Bill-pay helper', 'chat', '0 1@helper');
    s += t.msg(0, 186, ['Can I schedule a payment', 'for next year?'], '1@schedule', { fill: BLUE, right: X + W - 18 }) + t.msg(X + 18, 300, ['I do not know.'], '2@know') + t.note(X + 18, 474, 'Its real words are longer.', '2@know~');
    s += t.man(ZO, 1090, 400, 1.5, '0 3@zoe', { flip: 1 }, 'Zoe') + t.ltag('She built it', 760, 300, '3@built');
    s += t.paper(96, 536, 1088, 92, '', '4@log', NAVY) + t.txt(122, 592, 'Her log', '4@log~', B) + t.box(260, 556, 200, 54, '5@policy', 'fill:' + SAND) + t.txt(360, 592, 'policy', '5@policy~', { a: 'middle' }) + t.box(480, 556, 200, 54, '5@second', 'fill:' + SAND) + t.txt(580, 592, 'about 1 s', '5@second~', { a: 'middle' }) + t.box(700, 556, 200, 54, '5@answer', 'fill:#F4E2DD') + t.txt(800, 592, 'no answer', '5@answer~', { a: 'middle' }) + t.ltag('One line', 940, 582, '4@one');
    return { s: s };
  };

  S[2] = function () {
    var s = '', R = [['Router', 'Picks the path', '2@router', 'model'], ['Search', 'Looks in the documents', '3@search', 'data'], ['Answer step', 'Writes the reply', '4@answer', 'model']];
    s += t.box(96, 116, 1088, 330, '0 1@turn', 'fill:#F6F8FC') + t.txt(124, 156, 'One turn of the helper', 0, B);
    s += R.map(function (q, i) { var x = 262 + i * 378; return t.box(x - 142, 200, 284, 200, q[2]) + P2(k.icon(q[3], x, 246, 1.7), q[2] + '~') + t.txt(x, 312, q[0], q[2] + '~', { a: 'middle', s: t.bold }) + t.txt(x, 350, q[1], q[2] + '~', { a: 'middle' }) + (i ? t.a(x - 228, 300, x - 152, 300, q[2] + '~') : '') + P2('<circle cx="' + (x + 142) + '" cy="200" r="20" fill="#F4E2DD" stroke="' + RED + '" stroke-width="2"/>' + k.text(x + 142, 209, '?', { a: 'middle', s: t.bold }), { on: 5, wait: L(5, '@each') + i * 300 }); }).join('');
    s += t.paper(96, 490, 700, 100, '', 0, NAVY) + t.txt(122, 550, 'policy, about 1 s, no answer', '0 6@line') + t.ltag('One line', 640, 542, '6@one') + t.man(ZO, 1080, 600, 1.2, '0 6@zoe', {}) + t.ltag('Repair what?', 850, 542, '6@repair');
    return { s: s };
  };

  // the trip of the parcel: the shop, the hall, the van; below them the tracking page
  var HALL = { x: 606, y: 322, f: 1.02 };
  S[3] = function () {
    var s = '', C = [['Shop', 'Sent', '09:10', 286, '5@shop'], ['Parcel hall', 'Passed', '14:32', 616, '5@hall'], ['Van', 'Had it', '07:45', 960, '5@van']];
    s += t.man(ZO, 130, 400, 1.35, '0 1@zoe 6@she', { pose: 'phone' }, 'Zoe');
    s += t.floor(290, 330, 1.35, 46, 34, 0) + t.obj('PackTable', 290, 330, 1.35, 0) + t.obj('ParcelBox', 290, 290, 1.35, '2@lamp >5@hall') + t.ltag('A lamp', 226, 190, '2@lamp >5');
    s += P2(k.draw('Warehouse', HALL.x, HALL.y, HALL.f, {}), 0) + t.obj('SortBelt', HALL.x, HALL.y + 14, .82, 0, { n: 0 }) + t.obj('ParcelBox', HALL.x - 6, HALL.y - 8, .95, '5@hall >5@van');
    s += t.floor(960, 330, 1.25, 66, 34, 0) + t.obj('PostVan', 960, 326, 1.35, 0) + t.obj('ParcelBox', 1064, 352, 1.05, '5@van~');
    s += t.a(370, 262, 420, 262, '5@passed~') + t.a(800, 262, 850, 262, '5@van~');
    s += t.paper(96, 466, 1088, 160, 'The page of the parcel (example)', '3@only', NAVY) + t.txt(1158, 508, 'not delivered', '3@delivered', { a: 'end', s: t.bold + ';fill:#8E4636' });
    s += C.map(function (q, i) { var x = 122 + i * 354; return t.box(x, 538, 328, 70, { on: 4, wait: L(4, '@line') + i * 200, now: [q[4]] }, 'fill:#F6F8FC') + t.txt(x + 18, 582, q[0], { on: 4, wait: L(4, '@line') + i * 200 }, B) + t.txt(x + 310, 582, q[1] + ' ' + q[2], q[4] + '~', { a: 'end' }); }).join('');
    return { s: s };
  };

  // the tree of one turn; q: the times of the root and of its children
  S[4] = function () {
    var s = '', R = [['Router', 'chat', '4@router', 'model'], ['Search', 'retrieval', '4@search', 'data'], ['Answer step', 'chat', '4@answer', 'model']];
    s += t.box(420, 120, 440, 100, '0 3@turn 5@tree', 'fill:' + BLUE) + t.txt(640, 160, 'The whole turn', 0, { a: 'middle', s: t.bold }) + t.mono(558, 196, 'invoke_agent', 0);
    s += P2('<path d="M640,220 V262 M236,262 H1044 M236,262 V300 M640,262 V300 M1044,262 V300" stroke="#8793AC" stroke-width="2.2" fill="none"/>', '4@under~');
    s += R.map(function (q, i) { var x = 236 + i * 404; return t.box(x - 140, 300, 280, 104, { on: 0, now: ['2@span', q[2]] }) + P2(k.icon(q[3], x - 104, 352, 1.3), 0) + t.txt(x - 68, 344, q[0], 0, B) + t.mono(x - 68, 380, q[1], 0); }).join('');
    s += t.ltag('Start', 116, 436, '2@start') + t.ltag('End', 290, 436, '2@end') + t.ltag('Span', 390, 266, '2@span') + t.ltag('The top', 884, 170, '3@top');
    s += t.card(96, 492, 530, ['Trace', 'Like the page of the parcel: the whole trip'], '1@trace 5@trace', NAVY) + t.card(654, 492, 530, ['Span', 'Like one station of the trip'], '2@span', '#5E9698');
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 440, u = 590 / 9087, R = [['Router', 81, '81 ms', '#A9B9D6', '2@request'], ['Agent model, call 1', 716, '716 ms', '#A9C3AE', '3@three'], ['Tool: find bills', .7, '0.7 ms', '#C07F6E', '4@two'], ['Agent model, call 2', 4725, '4,725 ms', '#A9C3AE', '3@three'], ['Tool: request payment', 2.9, '2.9 ms', '#C07F6E', '4@two'], ['Agent model, call 3', 3558, '3,558 ms', '#A9C3AE', '3@three']], x = 0;
    s += t.txt(96, 148, 'One pay request', 0, B) + t.bar(X, 122, 590, 38, '9.09 s', '0 2@nine', BLUE);
    s += R.map(function (q, i) { var y = 180 + i * 58, w = Math.max(4, q[1] * u), h = P2('<rect class="hl" x="88" y="' + (y - 8) + '" width="1104" height="54" rx="9"/>', { on: 0, now: [q[4]] }) + t.txt(96, y + 27, q[0], 0) + P2('<rect x="' + (X + x) + '" y="' + y + '" width="' + w + '" height="38" rx="' + Math.min(8, w / 2) + '" fill="' + q[3] + '"/>', { on: 2, wait: L(2, '@request') + i * 140 }) + t.txt(1184, y + 27, q[2], { on: 2, wait: L(2, '@request') + i * 140 }, { a: 'end', s: t.bold }); x += w; return h; }).join('');
    s += t.ltag('Three calls: almost all of it', 96, 566, '3@almost') + t.ltag('Two tools: less than 4 ms', 440, 566, '4@less') + t.ltag('A faster tool saves nothing', 780, 566, '5@nothing') + t.note(1184, 630, 'One run on our test Mac', '2@mac~', 'end');
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 96, W = 640, Z = 780, V = 404;
    s += t.code(X, 116, W, 'Python', [[tok.k('with') + ' trace.span(' + tok.s('"chat qwen3.5:4b"') + ',', '0 1@block 2@opens'], ['                step=' + tok.s('"router"') + ') ' + tok.k('as') + ' a:', '0 2@opens'], ['    route = pick_route(message)', '3@code'], ['    a[' + tok.s('"route"') + '] = route', '3@facts'], ['# the end of the block', '4@closes']], 0);
    s += t.paper(Z, 116, V, 376, 'The span', '2@span', NAVY) + t.row(Z, 222, V, 'trace id', '684a982c', '2@id') + t.row(Z, 276, V, 'clock', 'runs', '2@clock >4@time') + t.row(Z, 276, V, 'clock', '74.0 ms', { on: 4, wait: L(4, '@time') + 300, now: ['4@time'] }) + t.row(Z, 330, V, 'step', 'router', '3@runs') + t.row(Z, 384, V, 'route', 'policy', '3@route') + t.row(Z, 438, V, 'status', 'ok', '4@notes');
    s += ['1 It opens', '2 It works', '3 It closes'].map(function (q, i) { return t.ltag(q, X + i * 170, 432, ['2@opens', '3@runs', '4@closes'][i]); }).join('');
    s += t.paper(X, 520, 1088, 92, '', '4@file', '#8793AC') + t.txt(X + 26, 576, 'The file', '4@file~', B) + t.mono(X + 180, 576, '{"name": "chat qwen3.5:4b", "ms": 74.0, "status": "ok", ...}', '4@line~') + t.path('M982,496 V506', [982, 517], '4@writes~', NAVY, { a: 90 });
    return { s: s };
  };

  S[7] = function () {
    var s = '', chip = function (x, y, n, q, c) { return t.box(x - 120, y - 32, 240, 64, q, 'fill:' + c) + t.txt(x, y + 8, n, String(q).split(' ')[0].replace(/~?$/, '~') + (String(q).indexOf('>') > 0 ? ' ' + String(q).split(' ').pop() : ''), { a: 'middle', s: t.bold }); };
    s += t.box(96, 120, 470, 330, '0 1@turn', 'fill:#F6F8FC') + t.txt(122, 160, 'The turn', 0, B) + t.mono(300, 160, 'id: 249d', '1@belongs~') + t.box(150, 220, 362, 190, '3@router 5@closes') + t.txt(176, 262, 'Router span', '3@router~', B) + t.mono(176, 312, 'id: 7c1e', '3@opens~') + t.mono(176, 358, 'parent: 249d', '3@parent~');
    s += t.dash(730, 120, 454, 250, '2@variable', NAVY) + t.txt(957, 160, 'The span that you are in now', '2@variable~', { a: 'middle', s: t.bold }) + t.mono(888, 344, 'ContextVar', '2@variable~');
    s += chip(957, 246, 'The turn: 249d', '2@holds >4@puts', BLUE) + chip(957, 246, 'Router: 7c1e', '4@puts >5@parent', '#EAF1E8') + chip(957, 246, 'The turn: 249d', '5@parent', BLUE);
    s += t.a(716, 246, 526, 340, '3@reads~') + t.tag('Reads it', 648, 230, '3@reads >4') + t.a(526, 300, 716, 270, '4@puts~ >5', GREEN) + t.tag('Goes in', 648, 230, '4@itself >5') + t.tag('The parent is back', 957, 406, '5@back');
    s += t.card(96, 500, 700, ['No id goes through your functions by hand', 'Each child finds its parent by itself'], '6@pass 6@hand', NAVY) + t.note(1184, 600, 'Example ids', '1@belongs~', 'end');
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 96, W = 660, R = [['The turn', '178.8 ms', 'ok', '2@demo'], ['   Router', '57.5 ms', 'ok', '2@three'], ['   Tool', '120.3 ms', 'ok', '2@three'], ['   Answer', '0.0 ms', 'error', '2@last']], Z = 800, V = 384, f = ['Router', 'Tool', 'Answer', 'The turn'];
    s += t.table(X, 116, W, [26, 290, 480], ['Span', 'Time', 'Status'], R.map(function (q, i) { return [[q[0].trim(), q[1], q[2] === 'error' ? '' : q[2]], q[3]]; }), 0, 66);
    s += t.txt(X + 480, 116 + 50 + 3 * 66 + 42, 'error', '2@stops', { s: t.bold + ';fill:#8E4636' });
    s += t.ltag('TimeoutError', X + 26, 484, '3@kind') + t.a(X + 230, 484, X + 330, 484, '4@goes~', RED) + t.mod(X + 480, 484, 270, 'Your code', '4@code', 0, 'code') + t.note(X, 560, 'Our demo runs with no model', '2@demo~');
    s += t.paper(Z, 116, V, 480, 'Lines in the file', '0 5@file', '#8793AC') + f.map(function (q, i) { return t.box(Z + 24, 200 + i * 92, V - 48, 72, i < 3 ? { on: i < 2 ? 2 : 3, wait: i < 2 ? L(2, '@three') + 500 + i * 300 : L(3, '@closes'), now: i === 2 ? ['3@closes'] : [] } : '5@line 5@last', 'fill:' + (i === 3 ? BLUE : i === 2 ? '#F4E2DD' : SAND)) + t.txt(Z + 50, 245 + i * 92, (i + 1) + '  ' + q, i < 3 ? { on: i < 2 ? 2 : 3, wait: i < 2 ? L(2, '@three') + 500 + i * 300 : L(3, '@closes') } : '5@line~', B); }).join('');
    return { s: s };
  };
})();
