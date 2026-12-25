/* Steps 10 to 17: the map, four answers at the gate, recall, the repairs, the route table, the note, the rules, the lab. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, draw = k.draw, BLUE = '#8DA3C4', TEAL = '#5E9698', VIO = '#84749B', X = 96, W = 1088;

  S[10] = function () {
    var s = '', w = 340, x = function (i) { return X + i * 374; }, m = function (i) { return x(i) + w / 2; }, box = function (i, t, now) { return part('<rect class="hl" x="' + (x(i) - 7) + '" y="105" width="' + (w + 14) + '" height="214" rx="15"/><rect class="sheet" x="' + x(i) + '" y="112" width="' + w + '" height="200" rx="12"/>' + t, KP({ on: 0, now: now })); };
    s += box(0, '', ['1@ticket']) + z.ticket(m(0) - 105, 140, '27', 'ticket', { on: 0, now: [] }) + z.txt(m(0), 284, 'The ticket number', { on: 0 }, { a: 'middle', s: B.s });
    s += box(1, draw('GuestList', m(1), 196, 5.4) + text(m(1), 284, 'The list of the evening', { a: 'middle', s: B.s }), ['2@list']);
    s += box(2, draw('Crew', m(2), 252, 1.55, { job: 'fit' }) + text(m(2), 292, 'The clerk', { a: 'middle', s: B.s }), ['3@clerk']);
    s += [['model', 'The chunk id', 'in the answer', 1, '@chunk', '1@id'], ['data', 'The found chunks', 'for this question', 2, '@result', '2@search'], ['code', 'The second gate', 'a few lines of code', 3, '@second', '3@gate']].map(function (q, i) { return z.ar('M' + m(i) + ',326 V356', [m(i), 368], { on: q[3], wait: q[4] }, NAVY, { a: 90 }) + z.tile(x(i), 380, w, 108, q[0], q[1], [q[2]], { on: q[3], now: [q[5]], wait: q[4] }); }).join('');
    s += z.sheet(X, 522, W, 96, { on: 4, now: ['4@ticket', '6@prove'] }) + z.txt(X + 26, 579, 'It does not say what is in the pockets', { on: 4, wait: '@pockets' }) + z.txt(X + 560, 579, 'Found, but does it support the answer?', { on: 5, wait: '@found' }, { s: NO });
    return { s: s };
  };

  S[11] = function () {
    var s = '', c = X + 640, R = [['AutoPay runs 2 days before.', '[autopay.md#2]', 'ok', 1, '2@passes', 2, '@passes'], ['AutoPay runs 2 days before.', '[autopay.md#4]', 'unknown id', 0, '3@invented', 3, '@stops'], ['AutoPay runs 2 days before.', '', 'no citations', 0, '4@names', 4, '@third'], ['I don&#8217;t know.', '', 'model refused', 0, '5@model', 5, '@itself']];
    s += z.sheet(X, 112, W, 404, { on: 0, now: ['1@gate'] }) + z.txt(X + 26, 158, 'Made-up answer', { on: 0 }, B) + z.txt(c + 60, 158, 'Note of the gate', { on: 0, now: [] }, B) + part('<path class="rule" d="M' + X + ',180 H' + (X + W) + '"/>', KP({ on: 0 }));
    s += R.map(function (q, i) { var y = 230 + i * 80; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 38) + '" width="' + (W - 24) + '" height="62" rx="8"/>' + text(X + 26, y, q[0]), KP({ on: 1, wait: L(1, '@four') + i * 180, now: [q[4]] })) + (q[1] ? part(k.mono(X + 346, y, q[1]), { cls: 'keep', on: 1, wait: L(1, '@four') + i * 180 + 100 }) : '') + z.badge(c + 28, y - 8, q[3], { on: q[5], wait: q[6] }) + z.txt(c + 60, y, q[2], { on: q[5], wait: q[6] }, { s: q[3] ? OK : NO }); }).join('');
    s += z.tags(X, 574, [['No model runs, so the test is free', { on: 1, now: ['1@model'], wait: '@model' }], ['Each note shows the reason', { on: 6, now: ['6@note', '6@reason'], wait: '@note' }]]);
    return { s: s };
  };

  S[12] = function () {
    var s = '', w = 526, Z = 658, card = function (x, y, ww, t, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (ww + 12) + '" height="60" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + ww + '" height="48" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"/>' + text(x + ww / 2, y + 32, t, { a: 'middle' }), KP(o)); }, G = ['#EAF1E8', GREEN], N = ['#F1F3F7', '#C3CAD8'];
    s += z.tile(X, 112, w, 108, 'chat', 'An easy question', ['The helper refuses it'], { on: 0, now: ['1@refuses'] }) + z.tile(Z, 112, 251, 108, 'data', 'The search?', ['wrong chunks'], { on: 0, now: ['2@search', '3@search'] }) + z.tile(Z + 275, 112, 251, 108, 'model', 'The model?', ['wrong answer'], { on: 0, now: ['2@model'] });
    s += z.paper(X, 256, w, 352, 'The first four results', NAVY, { on: 0, now: ['4@measures', '5@results'] }) + [0, 1, 2, 3].map(function (i) { return card(X + 26, 346 + i * 62, 300, 'result ' + (i + 1), N, i === 1 ? { on: 2, off: '5@one', wait: L(2, '@search') + 150 } : { on: 2, wait: L(2, '@search') + i * 150 }) + (i === 1 ? card(X + 26, 408, 300, 'result 2: chunk A', G, { on: 5, now: ['5@one'], wait: L(5, '@one') + 300 }) : ''); }).join('') + z.badge(X + 366, 432, 1, { on: 5, wait: '@one' });
    s += z.paper(Z, 256, w, 352, 'The question needs two chunks', GREEN, { on: 0, now: ['5@needs'] }) + card(Z + 26, 346, 230, 'chunk A', G, { on: 5, wait: '@two' }) + card(Z + 270, 346, 230, 'chunk B', ['#F6E9E4', RED], { on: 5, wait: L(5, '@two') + 200 }) + z.txt(Z + 90, 436, 'found', { on: 5, wait: '@one' }, { s: OK }) + z.txt(Z + 324, 436, 'not there', { on: 5, wait: '@results' }, { s: NO });
    s += part('<text x="' + (Z + 26) + '" y="548" style="font-size:52px;font-weight:650;fill:' + NAVY + '">50%</text>', KP({ on: 6, wait: '@half' })) + z.ltag('recall', Z + 170, 532, { on: 7, now: ['7@recall'], wait: '@recall' }) + z.note(Z + 290, 540, 'in the first four results', { on: 7, wait: '@recall' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', w = 262, H = [130, 190, 250], x = function (i) { return X + i * 286; }, base = 500, T = [['1  Better text', 'page title in front', 2, '@text', '2@text'], ['2  Other limits', 'for the first gate', 3, '@limits', '3@limits'], ['3  A reranker', 'sorts a second time', 5, '@reranker', '5@reranker']];
    s += T.map(function (q, i) { return z.paper(x(i), base - H[i], w, H[i], q[0], [GREEN, TEAL, VIO][i], { on: 0, now: [q[4]] }) + z.txt(x(i) + 24, base - H[i] + 100, q[1], { on: q[2], wait: q[3] }); }).join('');
    s += z.note(x(0), 156, 'From the cheapest repair to the next one', { on: 2, wait: '@starts' });
    s += z.paper(964, 112, 220, 388, 'Recall', NAVY, { on: 0, now: ['1@number', '6@measures'] }) + z.txt(988, 214, 'first number', { on: 1, wait: '@number' }) + part('<text x="988" y="264" style="font-size:38px;font-weight:650;fill:' + NAVY + '">81%</text>', KP({ on: 1, wait: '@number' })) + ['after 1', 'after 2', 'after 3'].map(function (t, i) { return z.txt(988, 336 + i * 52, t, { on: 6, wait: L(6, '@measures') + i * 200 }) + z.txt(1108, 336 + i * 52, '?', { on: 6, wait: L(6, '@measures') + i * 200 }, B); }).join('');
    s += z.sheet(X, 534, W, 84, { on: 0, now: ['4@higher'] }) + z.txt(X + 26, 585, 'A higher limit', { on: 0 }, B) + z.txt(X + 230, 585, 'fewer strange questions', { on: 4, wait: '@strange' }, { s: OK }) + z.txt(X + 600, 585, 'but also fewer right chunks', { on: 4, wait: '@loses' }, { s: NO });
    return { s: s };
  };

  S[14] = function () {
    var s = '', w = 526, Z = 658;
    s += z.tile(X, 112, w, 150, 'code', 'The stub', ['&#8220;Policy answers arrive', 'when you add RAG.&#8221;'], { on: 0, now: ['1@stub', '1@fixed'] }) + z.tile(Z, 112, w, 150, 'code', 'The new path', [], { on: 0, now: ['2@path', '2@shape'] }) + z.chain(Z + 22, 212, [['message', { on: 3, now: ['3@message'], wait: '@message' }], ['text + note', { on: 3, now: ['3@text', '3@note'], wait: '@text' }]]);
    s += z.paper(X, 304, W, 230, 'helper/main.py', '#8793AC', { on: 0, now: ['4@table'] }) + [['PATHS = {', 0], ['', 1], ['  "account": account_stub, "other": handoff}', 2]].map(function (q, i) { return q[0] ? part(k.hi(X + 12, 396 + i * 46, W - 24) + k.mono(X + 24, 404 + i * 46, q[0]), { cls: 'code', on: 0, now: i === 2 ? ['5@paths'] : [] }) : ''; }).join('');
    s += part(k.mono(X + 24, 450, '  "policy": policy_stub,'), { cls: 'keep', on: 0, off: '4@changes' }) + part(k.hi(X + 12, 442, W - 24) + k.mono(X + 24, 450, '  "policy": policy.answer,'), { cls: 'code', on: 4, now: ['4@line'], wait: L(4, '@changes') + 400 }) + z.txt(X + 600, 450, 'one line changes', { on: 4, wait: '@line' }, { s: OK });
    s += z.tags(X, 588, [['The same shape: a message in, a text out', { on: 2, now: ['2@shape'], wait: '@shape' }], ['The other paths stay', { on: 5, now: ['5@stay'], wait: '@stay' }]]);
    return { s: s };
  };

  S[15] = function () {
    var s = '', w = 526, Z = 658;
    s += z.paper(X, 112, W, 240, 'One line in the trace', NAVY, { on: 0, now: ['1@line', '1@trace'] }) + [['retrieved', 'the chunks that the model saw', 2, '@saw', '2@saw'], ['sources', 'the chunks that the answer names', 2, '@names', '2@names'], ['note', 'the reason for a refusal', 3, '@reason', '3@reason']].map(function (q, i) { var y = 210 + i * 50; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 30) + '" width="' + (W - 24) + '" height="44" rx="8"/>' + k.mono(X + 24, y, q[0]), KP({ on: 1, wait: L(1, '@three') + i * 160, now: [q[4]] })) + z.txt(X + 230, y, q[1], { on: q[2], wait: q[3] }); }).join('');
    s += z.paper(X, 390, w, 150, 'Refused at gate 1', RED, { on: 0, now: ['4@gate'] }) + z.txt(X + 24, 494, 'nothing close enough', { on: 4, wait: '@first' }) + z.ar('M' + (X + 278) + ',486 H' + (X + 318), [X + 330, 486], { on: 4, wait: '@points' }) + z.ltag('The search', X + 344, 486, { on: 4, now: ['4@search'], wait: '@search' });
    s += z.paper(Z, 390, w, 150, 'Refused after the search', RED, { on: 0, now: ['5@refusal'] }) + z.txt(Z + 24, 494, 'chunks were there', { on: 5, wait: '@after' }) + z.ar('M' + (Z + 278) + ',486 H' + (Z + 318), [Z + 330, 486], { on: 5, wait: '@points' }) + z.ltag('The model', Z + 344, 486, { on: 5, now: ['5@model'], wait: '@model' });
    s += z.ltag('The note says where to repair', X, 594, { on: 6, now: ['6@where'], wait: '@where' });
    return { s: s };
  };

  S[16] = function () {
    var s = z.path(112, { q: { on: 0 }, g1: { on: 0, now: ['3@chunk'] }, m: { on: 0, now: ['2@names'] }, g2: { on: 0, now: ['2@code', '4@check'] }, a: { on: 0, now: ['1@answer'] } });
    s += z.sheet(X, 306, W, 310, { on: 2, now: [] }) + [['The answer names a chunk that the search found', 2, '@names', 1], ['No chunk fits: the helper does not know', 3, '@helper', 1], ['The check does not prove the support', 4, '@prove', 0], ['A judge, a second model, can grade that', 5, '@judge', 1], ['Measure the search first', 6, '@measures', 1]].map(function (q, i) { var y = 354 + i * 54; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 31) + '" width="' + (W - 24) + '" height="46" rx="8"/>' + text(X + 76, y, q[0]), KP({ on: q[1], now: [q[1]], wait: q[2] })) + z.badge(X + 44, y - 8, q[3], { on: q[1], wait: q[2] }); }).join('');
    return { s: s };
  };

  S[17] = function () {
    var s = z.atDesk('Zoe', 290, 380, 2.5, { on: 0, now: ['1@lab'] }) + z.tag('Your turn', 290, 556, { on: 0, now: ['1@lab'] }), Z = 560, V = 624;
    s += [['How much is the late fee?', 'Look at its source', 'late-fees.md#1', '2@fee', '@fee', '3@source', '@source', OK], ['Can I pay with Bitcoin?', 'Look at the reason', 'gate 1: nothing close enough', '2@bitcoin', '@bitcoin', '3@reason', '@reason', NO]].map(function (q, i) { var y = 112 + i * 258; return z.sheet(Z, y, V, 230, { on: 2, now: [q[3], q[5]], wait: q[4] }) + z.msg(Z + 26, y + 28, [q[0]], { on: 2, wait: q[4] }, { fill: '#DCE5F4' }) + z.txt(Z + 44, y + 128, q[1], { on: 3, wait: q[6] }, B) + z.txt(Z + 44, y + 176, q[2], { on: 3, wait: L(3, q[6]) + 300 }, { s: q[7] }); }).join('');
    return { s: s };
  };
})();
KIT.z.late({"3": ["Found for this question"], "4": ["No chunk is close enough", "No chunk, or a wrong one"], "5": ["Feature 2: a fixed JSON shape"], "12": ["The first four results", "The question needs two chunks"], "13": ["2  Other limits", "3  A reranker"], "14": ["The new path"], "15": ["Refused at gate 1", "Refused after the search"]});
