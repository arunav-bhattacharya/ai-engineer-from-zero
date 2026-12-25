/* Steps 9 to 17: what a span keeps, the label of the parcel, the text on request, the viewer, the units, the tree of Ana, the answer step, the driver, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.t, L = t.L, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok, ZO = k.CAST.Zoe, BLUE = '#DCE5F4', SAND = '#F0EDE6', BAD = 'fill:#F4E2DD', P2 = function (h, q) { return k.part(h, t.KP(q)); };

  S[9] = function () {
    var s = '', X = 96, W = 640, R = [['Model', 'gen_ai.request.model', '2@model'], ['Tokens in', 'gen_ai.usage.input_tokens', '2@tokens'], ['Tokens out', 'gen_ai.usage.output_tokens', '2@tokens'], ['Time', 'ms', '2@time'], ['Why it stopped', 'gen_ai.response.finish_reasons', '2@stop']];
    s += t.paper(X, 112, W, 400, 'The span keeps', '0 1@keep', GREEN) + R.map(function (q, i) { var y = 218 + i * 62; return t.row(X, y, W, q[0], '', q[2]) + P2(k.small(X + 230, y, q[1]), q[2] + '~'); }).join('');
    s += t.paper(780, 112, 404, 400, 'It leaves out', '4@leaves', RED) + t.net(982, 300, 1.2, 'm9', '0 1@span >4', 'One call to the model') + t.msg(804, 196, ['Can I schedule a payment', 'for next year?'], '4@question', { fill: BLUE }) + t.msg(804, 300, ['I do not know.'], '4@reply') + t.ltag('Private data', 804, 410, '5@private') + t.ltag('Many readers', 804, 464, '5@many');
    s += t.txt(X, 580, 'Tokens', '3@tokens~', B) + k.words(X + 110, 570, ['Can', 'I', 'schedule', 'a', 'payment', '?'], { gap: 8, pad: 12 }).map(function (q, i) { return k.part(q.s, { on: 3, now: ['3@tokens'], wait: L(3, '@pieces') + i * 100 }); }).join('');
    return { s: s };
  };

  var G = { x: 450, y: 404, f: 1.5 };
  S[10] = function () {
    var s = P2(k.draw('Warehouse', G.x, G.y, G.f, {}), 0), X = 850, W = 334;
    s += t.obj('SortBelt', G.x, G.y + 26, G.f * .82, 0, { n: 0 }) + t.obj('ParcelBox', G.x - 26, G.y - 24, G.f * .95, 0) + t.tag('Parcel hall', 230, 620, '0 1@hall') + t.tag('Scanner', 560, 620, '2@scanner');
    s += t.paper(X, 112, W, 240, 'The label', '0 2@label', '#5E9698') + t.row(X, 218, W, 'Number', '81-204', '2@number') + t.row(X, 268, W, 'Place', 'parcel hall', '2@place') + t.row(X, 318, W, 'Time', '14:32', '2@time');
    s += t.box(X, 384, W, 90, '3@box', 'fill:' + SAND) + t.txt(X + 24, 438, 'The box stays closed', '3@inside~', B) + t.no(X + W - 34, 429, '3@opens~');
    s += t.ltag('A span: numbers only', X, 518, '4@label') + t.ltag('Finds the wrong station', X, 572, '4@station') + t.note(1184, 634, 'Example label', '2@number~', 'end');
    return { s: s };
  };

  S[11] = function () {
    var s = '', X = 96;
    s += t.paper(X, 112, 1088, 92, '', '0 2@run', '#8793AC') + t.mono(X + 26, 168, 'python -m helper.main "When does AutoPay run?"', 0) + t.ltag('HELPER_TRACE_CONTENT=1', 800, 160, '2@turns');
    s += t.paper(X, 236, 520, 166, 'The span, text off', '0 1@words', '#8793AC') + t.txt(X + 26, 342, 'route, ms, sources, cost', 0) + t.txt(X + 26, 378, 'no words', 0, { c: 'k' }) + t.paper(664, 236, 520, 166, 'The span, text on', '2@text', GREEN) + t.txt(690, 342, 'route, ms, sources, cost', '2@text~') + t.txt(690, 378, 'and the question and the reply', '2@text+400~', B);
    s += t.txt(X, 472, 'The mask', '3@mask~', B) + t.box(X + 160, 440, 400, 54, '3@card', BAD) + t.mono(X + 180, 474, 'card 4242 4242 4242 4242', '3@card~') + t.a(X + 572, 467, X + 638, 467, '3@hides~') + t.box(X + 654, 440, 280, 54, '3@hides', 'fill:#E1ECE2') + t.mono(X + 674, 474, 'card [CARD]', '3@hides~');
    s += t.txt(X, 562, 'The ids', '4@ids~', B) + t.box(X + 160, 530, 400, 54, '4@ids', 'fill:' + BLUE) + t.mono(X + 180, 564, 'trace_id 684a982c...', '4@ids~') + t.ltag('Never masked', X + 590, 557, '4@never') + t.ltag('Or the link breaks', X + 794, 557, '5@breaks');
    return { s: s };
  };

  // a small tree of one turn; bad: the turn of Ana
  var tree = function (x, y, bad) { var c = bad ? RED : '#8DA3C4', e = '<path d="M' + x + ',' + (y + 10) + ' V' + (y + 22) + ' M' + (x - 24) + ',' + (y + 34) + ' V' + (y + 22) + ' H' + (x + 24) + ' V' + (y + 34) + ' M' + x + ',' + (y + 22) + ' V' + (y + 34) + '" stroke="' + c + '" stroke-width="2" fill="none"/>'; return e + '<rect x="' + (x - 18) + '" y="' + (y - 6) + '" width="36" height="16" rx="4" fill="' + c + '"/>' + [-24, 0, 24].map(function (d, i) { return '<circle cx="' + (x + d) + '" cy="' + (y + 40) + '" r="7" fill="' + (bad && i === 2 ? RED : bad ? '#E3BBA6' : '#C5D3E8') + '"/>'; }).join(''); };
  S[12] = function () {
    var s = '', i, X = 96;
    s += t.paper(X, 112, 440, 420, 'The file after a day', '0 1@file', '#8793AC');
    for (i = 0; i < 16; i++) s += P2(tree(X + 72 + (i % 4) * 98, 200 + Math.floor(i / 4) * 84, i === 10), i === 10 ? 0 : { on: 0, off: '3@shows' }) + (i === 10 ? '' : P2('<g opacity=".28">' + tree(X + 72 + (i % 4) * 98, 200 + Math.floor(i / 4) * 84) + '</g>', '3@shows~'));
    s += t.a(548, 300, 598, 300, '2@viewer~') + t.code(612, 112, 572, 'The viewer', [['trace 684a982c   4 spans', '2@tree'], ['invoke_agent    952.9 ms', '2@prints~'], ['  chat           74.0 ms', '2@prints~'], ['  retrieval      10.4 ms', '2@prints~'], ['  chat          866.4 ms', '2@prints~']], '2@viewer');
    s += t.ltag('--problems', 612, 424, '3@option') + t.ltag('Only refused or failed', 776, 424, '3@refused');
    s += t.man(t.ANA, 1120, 612, 1.05, '4@reply 5@complaint', { flip: 1, pose: 'phone' }) + t.msg(612, 480, ['I do not know.', 'trace 684a982c'], '4@trace', {}) + t.ltag('The id finds the tree', 812, 580, '5@tree');
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 400, U = 78, R = [['Policy answer', 4, '3@trace'], ['Bill lookup', 5, '3@span'], ['Pay request', 7, '4@pay']];
    s += t.txt(96, 146, 'One turn', 0, B) + t.txt(X, 146, 'Units on the hosted plan', '0', B);
    s += R.map(function (q, i) { var y = 180 + i * 96, j, h = t.txt(96, y + 44, q[0], 0), w = { on: 3, wait: L(3, '@trace') + i * 100 }; h += t.box(X, y, U - 8, 66, w, 'fill:' + NAVY) ; for (j = 0; j < q[1]; j++) h += t.box(X + (j + 1) * U, y, U - 8, 66, { on: 3, wait: L(3, '@span') + i * 100 + j * 90, now: i === 2 ? ['4@seven'] : [] }, 'fill:' + BLUE); return h + t.txt(X + (q[1] + 1) * U + 16, y + 44, (q[1] + 1) + ' units', i === 2 ? '4@eight~' : { on: 3, wait: L(3, '@more') + i * 200 }, B); }).join('');
    s += P2('<rect x="' + X + '" y="474" width="26" height="26" rx="5" fill="' + NAVY + '"/>' + k.text(X + 38, 495, 'the trace') + '<rect x="' + (X + 190) + '" y="474" width="26" height="26" rx="5" fill="' + BLUE + '" stroke="#A9B9D6"/>' + k.text(X + 228, 495, 'a span'), '3@trace~');
    s += t.card(96, 536, 530, ['Free: 50,000 units a month', 'About 6,250 pay requests'], '2@free', NAVY) + t.ltag('Count first, then choose', 660, 584, '5@count');
    return { s: s };
  };

  // the tree of Ana; q: the times of its three steps
  var ANAS = function (y, q) {
    var R = [['Router', 'route: policy', '74.0 ms'], ['Search', 'scheduled-payments.md first', '10.4 ms'], ['Answer step', 'model refused', '866.4 ms']];
    return t.box(96, y, 700, 62, 0, 'fill:' + BLUE) + t.txt(122, y + 40, 'The turn of Ana', 0, B) + t.txt(770, y + 40, '952.9 ms', 0, { a: 'end' }) + P2('<path d="M124,' + (y + 62) + ' V' + (y + 283) + ' M124,' + (y + 115) + ' H156 M124,' + (y + 199) + ' H156 M124,' + (y + 283) + ' H156" stroke="#8793AC" stroke-width="2.2" fill="none"/>', 0)
      + R.map(function (e, i) { var z = y + 82 + i * 84; return t.box(156, z, 640, 66, { on: 0, now: q[i][0] }) + t.txt(180, z + 42, e[0], 0, B) + t.txt(340, z + 42, e[1], q[i][1]) + t.txt(770, z + 42, e[2], 0, { a: 'end' }); }).join('');
  };
  S[14] = function () {
    var s = t.txt(96, 140, 'Trace 684a982c', '0', B) + ANAS(164, [[['2@router']], [['3@search']], [['5@step']]].map(function (e, i) { return [e[0], ['2@policy~', '3@first~', 99][i]]; }));
    s += t.ok(796, 279, '2@right~') + t.ok(796, 363, '3@rule~') + P2('<circle cx="796" cy="447" r="20" fill="#F4E2DD" stroke="' + RED + '" stroke-width="2"/>' + k.text(796, 456, '?', { a: 'middle', s: t.bold }), '5@which~');
    s += t.man(ZO, 1040, 430, 1.6, '0 1@zoe', { flip: 1 }, 'Zoe') + t.a(866, 180, 866, 500, '1@top~') + t.ltag('Top to bottom', 888, 194, '1@top');
    s += t.card(96, 536, 1088, ['The first piece of text', 'You can schedule a one-time payment up to 60 days ahead.'], '4@says', '#5E9698');
    return { s: s };
  };
  S[15] = function () {
    var s = ANAS(112, [[[], 0], [['2@rule'], 0], [['1@answer', '2@refused'], '2@refused~']]);
    s += t.ok(796, 227, 0) + t.ok(796, 311, 0) + t.no(796, 395, '1@one~') + t.card(850, 112, 334, ['In our test', 'refused in 26 of 26 runs'], '3@every', RED) + t.ltag('The rule was there', 850, 300, '2@rule') + t.ltag('Repair this step', 850, 395, '1@step');
    s += t.msg(96, 474, ['Can I schedule a payment 90 days ahead?'], '4@ninety', { fill: BLUE }) + t.msg(620, 474, ['No.'], '4@no', { fill: '#E1ECE2' }) + t.note(710, 508, 'correct in 20 of 20 runs', '4@correctly~');
    s += t.box(96, 548, 420, 66, '5@next', BAD) + t.txt(306, 590, '"next year"', '5@next~', { a: 'middle', s: t.bold }) + P2('<path d="M530,581 H610" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="7 6"/>', '5@turn~') + t.no(640, 581, '5@turn~') + t.box(674, 548, 420, 66, '5@days', 'fill:' + SAND) + t.txt(884, 590, 'a number of days', '5@days~', { a: 'middle', s: t.bold });
    return { s: s };
  };

  S[16] = function () {
    var s = '', H = { x: 300, y: 300, f: 1.02 };
    s += P2(k.draw('Warehouse', H.x, H.y, H.f, {}), 0) + t.obj('SortBelt', H.x, H.y + 14, .82, 0, { n: 0 }) + t.tag('Parcel hall', 170, 470, '0 2@hall') + t.ok(96, 470 - 50, '2@right~');
    s += t.floor(850, 340, 1.4, 150, 48, 0) + t.obj('PostVan', 770, 316, 1.4, 0) + t.man(t.MAN, 930, 420, 1.45, '0 2@driver 5@driver', { pose: 'carry' }) + t.obj('ParcelBox', 964, 382, .8, '2@parcel~') + t.obj('HomeHouse', 1070, 330, 1.1, 0, {}) + t.tag('Driver', 760, 500, '0 2@driver 5@driver');
    s += t.a(520, 250, 600, 250, '2@had~') + t.path('M1000,500 V530 H345 V452', [345, 440], '3@back~', RED, { a: -90 }) + t.ltag('He brought it back', 560, 566, '3@brought');
    s += t.ltag('A new scanner? No help', 96, 566, '4@scanner') + t.card(824, 552, 360, ['Repair the answer step'], '5@repairs', GREEN);
    return { s: s };
  };

  S[17] = function () {
    var s = '', C = [['One tree for each turn', 'One span for each step', '1@tree'], ['Keep the numbers', 'Leave the private words out', '2@numbers'], ['Read from the top', 'Stop at the first wrong step', '3@top'], ['A later step', 'can fail because of an earlier one', '4@later']];
    s += C.map(function (q, i) { var x = 96 + (i % 2) * 552, y = 112 + Math.floor(i / 2) * 150; return t.box(x, y, 536, 126, i ? q[2] : '0 1@tree') + P2(i === 0 ? tree(x + 60, y + 42) : i === 3 ? tree(x + 60, y + 42, 1) : i === 1 ? '<circle cx="' + (x + 60) + '" cy="' + (y + 63) + '" r="26" fill="' + BLUE + '"/>' + k.text(x + 60, y + 71, '123', { a: 'middle', s: t.bold }) : k.arrow('M' + (x + 60) + ',' + (y + 30) + ' V' + (y + 84), [x + 60, y + 96], NAVY, { a: 90 }), i ? q[2] + '~' : 0) + t.txt(x + 124, y + 56, q[0], i ? q[2] + '~' : 0, B) + t.txt(x + 124, y + 92, q[1], i ? q[2] + '~' : 0); }).join('');
    s += t.box(96, 430, 1088, 160, '5@lab') + t.txt(122, 476, 'In the lab', '5@lab~', B) + ['Router', 'Search', 'Tool', 'Model'].map(function (q, i) { return t.bar(122 + i * 160, 502, 146, 50, q, { on: 5, wait: L(5, '@spans') + i * 160 }, i === 3 ? '#A9C3AE' : '#C5D3E8'); }).join('') + t.ltag('Which step is the slowest?', 800, 527, '6@slowest');
    return { s: s };
  };
})();
