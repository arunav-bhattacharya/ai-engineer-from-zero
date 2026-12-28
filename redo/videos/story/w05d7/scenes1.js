/* Steps 2 to 8: the first half of the bot, the hotel, what each part means, one function, the prompt, the real answer, the refusal in code */
(function () {
  var k = KIT, S = k.S, t = k.so, h = k.h, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4';

  // step 2: the search in the terminal, and the model that sees nothing of it
  S[2] = function () {
    k.dir = 'bot';
    var s = '', X = 262, W = 922, H4 = [['0.779', 'payment-methods.md > Not accepted'], ['0.692', 'payment-methods.md > Bank account'], ['0.674', 'payment-methods.md > Debit card'], ['0.650', 'security.md > Suspicious payments']];
    s += w.who('Nina', 158, 440, 1.6, { on: 0, now: ['1@nina', '1@she'] });
    s += w.term(X, 104, W, 262, 'Terminal: the first half, the search', { on: 0, now: ['2@search'] }) + w.cmd(X + 12, 174, W - 24, '$ uv run python -m rag.retrieve "Can I pay with a credit card?"', { on: 1, now: ['2@question'], wait: '@builds' }) + H4.map(function (q, i) { return w.cmd(X + 12, 218 + i * 36, W - 24, nb(q[0] + '  ' + q[1]), { on: 2, now: i ? ['3@chunk'] : ['3@chunk', '4@best'], wait: L(2, '@finds') + i * 220 }); }).join('');
    s += part(label(0, 218, 'Its score', null, { right: 1160 }), { on: 3, now: ['3@score'], wait: '@score' });
    s += w.win(X, 392, 530, 118, 'Chunk 1: the rule', 'chrome', { on: 4, now: ['4@rule'], wait: 0 }) + w.txt(X + 24, 484, 'You cannot pay with another credit card …', { on: 4, wait: '@cannot' });
    s += k.llm(886, 424, .78, 'n2', { on: 5, now: ['5@model'], wait: 0 }, 'Model') + w.txt(964, 432, 'It does not', { on: 5, wait: '@see' }, w.BAD) + w.txt(964, 464, 'see the chunk', { on: 5, wait: '@see' }, w.BAD);
    s += w.txt(X, 580, 'The model with no chunks:', { on: 6, now: ['6@model'], wait: '@asked' }, B) + [0, 1, 2, 3].map(function (i) { return w.block(X + 312 + i * 152, 548, 136, 50, '“Yes …”', '#F6E9E3', '#C79C8C', { on: 6, now: ['6@yes'], wait: L(6, '@four') + i * 260 }); }).join('') + w.note(X, 632, 'Real runs on our computer (qwen3.5:4b, nomic-embed-text)', { on: 2, wait: '@finds' });
    return { s: s, dy: 4 };
  };

  // step 3: the hotel, one time
  S[3] = function () {
    var s = '', X = 806, V = 378, G = { top: '#8CA6CF', topD: '#7690BC', hair: '#7A4A32', cut: 'long', skin: '#D3A688' };
    s += h.lobby({ on: 0 }) + h.counter(0, { on: 0, off: '3@binder', now: ['2@receptionist'] }) + h.counter('binder', { on: 3, off: '3@page', now: ['3@binder'], wait: '@binder' }) + h.counter('open', { on: 3, now: ['3@page', '4@page'], wait: '@page' });
    s += h.dog({ on: 0, now: ['1@dog'] }) + h.who(h.R, -44, -34, G, { on: 0, now: ['1@guest', '5@guest'] }) + part(label(210, 624, 'Guest'), { on: 0, now: ['1@guest', '5@guest'] }) + t.duo(X, 232, V, 'The new receptionist', 'Does not know the house rules', { on: 2, off: '3@binder', now: ['2@know'], wait: '@receptionist' }, BAD, 0, { on: 2, off: '3@binder', wait: '@know' }) + part(label(420, 624, 'New receptionist'), { on: 2, now: ['2@receptionist', '6@he'], wait: '@receptionist' });
    s += t.duo(X, 118, V, 'The guest asks', 'Can I bring my dog?', { on: 1, now: ['1@can'], wait: '@guest' }, EDGE, 0, { on: 1, wait: '@can' }) + t.duo(X, 232, V, ' ', '“Small dogs can stay.”', { on: 3, now: ['4@shows'], wait: '@reads' }, GREEN, 0, { on: 4, wait: '@says' }) + w.txt(X + 24, 271, 'He reads page 12', { on: 3, off: '4@shows', wait: '@reads' }, B) + w.txt(X + 24, 271, 'He shows page 12', { on: 4, wait: '@shows' }, B);
    s += w.ar('M392,326 C372,280 330,272 306,288', [296, 295], { on: 4, off: 5, wait: '@shows' }, GREEN);
    s += t.duo(X, 374, V, 'The guest asks', 'And my cat?', { on: 5, now: ['5@cat'], wait: 0 }, EDGE, 0, { on: 5, wait: '@cat' }) + t.duo(X, 488, V, 'No page about cats', '“I do not know.”', { on: 5, now: ['6@guess'], wait: '@no' }, BAD, 0, { on: 6, wait: '@says' });
    return { s: s };
  };

  // step 4: a table that fills row by row
  S[4] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 112, C1 = 130, C2 = 640, y = function (i) { return Y + HD + 3 + i * H + H / 2; };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C1, Y + 36, 'In the hotel', B) + text(C2, Y + 36, 'In the bot', B), KP({ on: 0 }));
    [['The binder, open at one page', 'The chunks from the search', 'Pieces of the help pages', 1, '@binder', '@pages', '@search'], ['The receptionist', 'The model', 'It reads first, then it writes', 2, '@receptionist', '@model', '@reads'], ['The page that he shows', 'The source', 'The customer can open it', 3, '@page', '@source', '@source'], ['“I do not know”', 'The refusal', 'One exact sentence', 4, '@answer', '@refusal', '@bot']].forEach(function (r, i) {
      var py = y(i); if (i) s += part('<path d="M' + (X + 24) + ',' + (py - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (C1 - 14) + '" y="' + (py - 30) + '" width="390" height="60" rx="8"/>' + text(C1, py + 8, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + w.ar('M540,' + py + ' H604', [616, py], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (py - 42) + '" width="520" height="84" rx="8"/>' + text(C2, py - 6, r[1], B), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(C2, py + 27, r[2], { on: r[3], wait: L(r[3], r[6]) + 500 }, { c: 'k' });
    });
    return { s: s };
  };

  // step 5: the track gets its middle piece, and the real function under it
  S[5] = function () {
    var s = '', X = 96, W = 1088, Y = 396, P = { x: 470, y: 226, rx: -14, ry: -6, s: .84 }, at = function (x, y, z) { return t.trackAt(P, x, y, z); }, CH = [0, 1, 2, 3], c0 = function (i) { return at(-296, 8, -46); }, c1 = function (i) { return at(-184 + i * 30, 26, 4 - i * 14); }, c2 = function (i) { return at(-66 + i * 30, 26, 4 - i * 14); }, c3 = at(296, 10, -40), AN = at(296, 10, -40), AO = { x: 856, y: 214, z: 40, rx: -10, s: .9 };
    var a2 = L(5 - 3, '@search', 300), a3 = L(3, '@puts', 0), a4 = L(4, '@reads', 0), w4 = L(4, '@writes', 200);
    s += v.scene(v.shade('g5g', 860, 70, .12) + t.track('g5', { mid: '' }) + CH.map(function (i) { return v.solid('g5c' + i, i + 1, 74, 78, 'sand', { d: 12, fs: 30, r: 12 }); }).join('') + v.solid('g5q', t.over('question', '', 40), 60, 78, 'sky', { d: 12, fs: 34, r: 12 }) + v.solid('g5n', k.signed('answer', 'Answer', 30), 168, 74, 'mint', { d: 18, fs: 29, r: 16 }), { on: 0 }, 'g5', [2200, '40% 25%']);
    s += part(text(P.x, 346, 'The prompt', { a: 'middle', s: w.bold }), KP({ on: 3, now: ['3@prompt'], wait: '@prompt' }));
    s += w.txt(960, 126, 'It returns two things', { on: 5, wait: '@returns' }, B) + t.duo(960, 146, 224, 'text', 'The answer', { on: 5, now: ['5@text', '6@two'], wait: '@text' }, GREEN) + t.duo(960, 256, 224, 'hits', 'The sent chunks', { on: 5, now: ['5@list', '6@list'], wait: '@list' }, NAVY);
    s += w.ide(X, Y, W, 222, 'ask.py', { on: 1, now: ['1@function'], wait: '@writes' }) + [C.k('def') + ' ' + C.f('answer') + '(question):', '    hits = ' + C.f('retrieve') + '(question)', '    messages = [{' + C.s('"role"') + ': ' + C.s('"user"') + ', ' + C.s('"content"') + ': ' + C.f('build_prompt') + '(question, hits)}]', '    ' + C.k('return') + ' ' + C.f('chat') + '(messages, system=SYSTEM, temperature=' + C.n('0') + '), hits'].map(function (q, i) { return w.src(X + 12, Y + 80 + i * 38, W - 24, i + 1, q, { on: [1, 2, 3, 4][i], now: [['1@name'], ['2@calls'], ['3@puts'], ['4@model', '5@returns']][i], wait: [L(1, '@name'), L(2, '@calls'), L(3, '@puts'), L(4, '@model')][i] }); }).join('');
    var list = t.trackList('g5', P, function (n) { return n > 0; }, function (M) { return { 1: function () { return v.drop(M, L(1, '@joins', 0), 700, 170); } }; });
    list.push({ id: 'g5g', at: function () { return { x: P.x, y: 330, z: -220 }; } });
    CH.forEach(function (i) { list.push({ id: 'g5c' + i, at: function (n) { return n === 2 ? c1(i) : n === 3 && c2(i); }, m: { 2: function () { var a = a2 + i * 200; return [[0, mix(c0(i), { o: 0 })], [a, mix(c0(i), { o: 0 })], [a + 60, c0(i), v.OUT], [a + 760, c1(i)]]; }, 3: function () { var a = a3 + (3 - i) * 130; return [[0, c1(i)], [a, c1(i), v.IO], [a + 800, c2(i)]]; }, 4: function () { var a = a4 - 300 + (3 - i) * 120; return [[0, c2(i)], [a, c2(i), v.IO], [a + 900, c3], [a + 960, mix(c3, { o: 0 })]]; } } }); });
    var QP = at(70, 26, 10); list.push({ id: 'g5q', at: function (n) { return n === 3 && QP; }, m: { 3: function () { return v.drop(QP, L(3, '@question', 0), 600, 130); }, 4: function () { return [[0, QP], [a4 - 400, QP, v.IO], [a4 + 400, c3], [a4 + 460, mix(c3, { o: 0 })]]; } } });
    list.push({ id: 'g5n', at: function (n) { return n > 3 && AO; }, m: { 4: function () { return [[0, mix(AN, { o: 0 })], [w4, mix(AN, { o: 0 })], [w4 + 60, AN, v.OUT], [w4 + 900, AO]]; } } });
    return { s: s, go: t.act(6, list) };
  };

  // step 6: the prompt as a tray of glass, and its real text
  S[6] = function () {
    var s = '', X = 96, W = 1088, Y = 330, TW = 1040, P = { x: 640, y: 218, rx: -14, ry: -5 }, BL = [['r', 'Rules', 210, 'violet', 1, '@rules'], ['1', '1', 116, 'sand', 1, '@chunks'], ['2', '2', 116, 'sand', 1, '@chunks'], ['3', '3', 116, 'sand', 1, '@chunks'], ['4', '4', 116, 'sand', 1, '@chunks'], ['q', 'Question', 210, 'sky', 1, '@question']], x = -TW / 2 + 30, pos = {};
    BL.forEach(function (b) { pos[b[0]] = v.on(P, { x: x + b[2] / 2, y: 0, z: -16 }); x += b[2] + 18; });
    s += w.txt(X, 120, 'One prompt', { on: 0, now: ['1@prompt'] }, B) + v.scene(v.shade('g6g', 1000, 60, .1) + v.glass('g6w', TW, 122, '', { d: 74, r: 24, e: 7 }) + BL.map(function (b) { return v.solid('g6' + b[0], b[0] === 'q' ? '<span style="position:relative;top:3px">' + k.signed('question', b[1], 32) + '</span>' : b[1], b[2], 92, b[3], { d: 44, fs: 27, r: 14 }); }).join(''), { on: 0 }, 'g6', [2600, '50% 25%']);
    s += w.ide(X, Y, W, 292, 'The real text of the prompt', { on: 2, now: [], wait: 0 }) + [['- Use ONLY the numbered context blocks.', 2, '@only', ['2@only']], ['- Cite the blocks you used, like [1] or [2][3].', 2, '@name', ['2@name']], ['- If the context does not answer the question, reply exactly:', 5, '@if', ['5@if']], ['  ' + C.s(nb('I don’t know based on the Acme BillPay docs.')), 5, '@exact', ['5@exact', '6@sentence', '7@sentence']], ['[1] (payment-methods.md &gt; Not accepted)', 3, '@number', ['3@number', '3@page']], ['Question: Can I pay with a credit card?', 4, '@question', ['4@question']]].map(function (q, i) { return w.src(X + 12, Y + 78 + i * 36, W - 24, i + 1, q[0].indexOf('<') < 0 ? nb(q[0]) : q[0].replace('  ', nb('  ')), { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += part(label(0, Y + 78 + 3 * 36, 'Your code counts it', null, { right: 1160 }), { on: 7, now: ['7@count'], wait: '@code' });
    var hop = function (id, n, wd) { var q = pos[id], a = L(n, wd, 0); return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - 20, z: q.z + 40 }), v.IO], [a + 640, q]]; };
    return { s: s, go: t.act(7, [{ id: 'g6g', at: function () { return { x: P.x, y: 292, z: -200 }; } }, { id: 'g6w', at: function () { return P; } }].concat(BL.map(function (b, i) { var m = { 1: function () { return v.drop(pos[b[0]], L(1, b[5], 0) + (i > 0 && i < 5 ? i * 130 : 0), 640, 150); } }; if (b[0] === 'r') { m[2] = function () { return hop('r', 2, '@rules'); }; m[5] = function () { return hop('r', 5, '@rule'); }; } else if (b[0] === 'q') m[4] = function () { return hop('q', 4, '@question'); }; else m[3] = function () { var q = hop(b[0], 3, '@chunk'); return q.map(function (z, j) { return j ? [z[0] + i * 110, z[1], z[2]] : z; }); }; return { id: 'g6' + b[0], at: function (n) { return n > 0 && pos[b[0]]; }, m: m }; }))) };
  };

  // step 7: the customer reads the answer, Nina sees the terminal, and the page has the same rule
  S[7] = function () {
    k.dir = 'bot';
    var s = '', X = 372, W = 812, ln = function (y, q, o) { return w.cmd(X + 12, y, W - 24, nb(q), o); };
    s += w.phone(96, 104, 246, { on: 0, now: [] }, { name: 'Help bot' }) + w.chat(96, 104, 246, [{ me: 1, t: 'Can I pay with a credit card?', o: { on: 0, now: ['1@question'] } }, { t: 'No, you cannot pay with another credit card. [1]', o: { on: 2, now: ['2@no', '2@one'], wait: '@says' } }]);
    s += w.term(X, 104, W, 300, 'Terminal: the new function', { on: 1, now: ['1@new'], wait: 0 }) + w.typ('ty7', X + 12, 174, W - 24, '$ uv run python -m rag.ask "Can I pay with a credit card?"', { on: 1, now: ['1@asks'], wait: 0 }, L(1, '@asks', 0), 42) + ln(214, 'No, you cannot pay with another credit card. …  [1]', { on: 2, now: ['2@answer', '2@one'], wait: '@answer' });
    s += ln(256, 'Sources:', { on: 3, now: ['3@sources'], wait: '@sources' }) + [['[1] payment-methods.md > Not accepted  (score 0.78)', ['3@page', '4@one']], ['[2] payment-methods.md > Bank account  (score 0.69)', ['3@page']], ['[3] payment-methods.md > Debit card  (score 0.67)', ['3@page']]].map(function (q, i) { return ln(292 + i * 36, '  ' + q[0], { on: 3, now: q[1], wait: L(3, '@sources') + 300 + i * 220 }); }).join('');
    s += w.win(X, 430, W, 172, 'payment-methods.md', 'chrome', { on: 4, now: ['4@page', '5@page'], wait: '@page' }) + w.txt(X + 24, 520, 'Not accepted', { on: 4, now: ['5@page'], wait: '@methods' }, B) + part('<rect class="hl" x="' + (X + 12) + '" y="536" width="' + (W - 24) + '" height="44" rx="9"/>' + text(X + 24, 566, 'You cannot pay with another credit card, a gift card, or cash.'), KP({ on: 4, now: ['5@rule'], wait: '@score' })) + w.note(X, 634, 'Real run, the answer is shortened, source 4 is left out', { on: 2, wait: '@answer' });
    return k.typed({ s: s }, 5);
  };

  // step 8: the minimum score is a wall. The chunks for the football question do not get over it
  S[8] = function () {
    k.dir = 'bot';
    var s = '', X = 96, W = 1088, P = { x: 640, y: 250, rx: -14, ry: -6 }, SC = ['0.41', '0.40', '0.39', '0.39'], T = 90, WALL = v.on(P, { x: 60, y: 14, z: -10 }), FLOOR = v.on(P, { x: 0, y: 92, z: 0 }), MOD = v.on(P, { x: 420, y: 6, z: 0 });
    var from = function (i) { return v.on(P, { x: -760, y: 44, z: 0 }); }, wait = function (i) { return v.on(P, { x: -70 - i * 122, y: 44, z: 0 }); }, off = function (i) { return mix(wait(i), { y: wait(i).y + 10, rz: 0, s: .94 }); }, w2 = L(2, '@chunk', 0), w3 = L(3, '@reaches', -300);
    s += v.says(96, 98, ['Who won the 1998', 'World Cup?'], { on: 1, now: [], wait: '@asks' }, { size: 25, tail: 36 });
    s += v.scene(v.solid('g8f', '', 1040, 20, 'slate', { d: 90, r: 9 }) + v.solid('g8m', t.over('llm', 'Model', 50), 190, 132, t.ICE, { d: 80, fs: 28, r: 22 }) + v.solid('g8w', '0.5', 104, 170, 'blue', { d: 90, fs: 32, r: 14, sub: '' }) + SC.map(function (q, i) { return v.solid('g8c' + i, q, 106, 76, 'sand', { d: 24, fs: 27, r: 13 }) + v.solid('g8x' + i, q, 106, 76, 'slate', { d: 24, fs: 28, r: 13 }); }).join(''), { on: 0 }, 'g8', [2400, '50% 25%']);
    s += part(label(706, 128, 'Minimum score', null, { icon: 'guardrail' }), { on: 3, now: ['3@minimum'], wait: '@minimum' }) + part(label(1066, 128, 'No call'), { on: 4, now: ['4@call'], wait: '@no' });
    s += w.term(X, 396, W, 190, 'Terminal', { on: 1, now: [], wait: '@bot' }) + w.typ('ty8', X + 12, 466, W - 24, '$ uv run python -m rag.ask "Who won the 1998 World Cup?"', { on: 1, now: ['1@won'], wait: '@bot' }, L(1, '@bot', 0) + 100, 42) + w.cmd(X + 12, 508, W - 24, 'I don’t know based on the Acme BillPay docs.', { on: 4, now: ['4@refusal', '5@refusal'], wait: '@refusal' }) + w.cmd(X + 12, 550, W - 24, nb('Sources:  none above the score threshold'), { on: 4, now: ['4@empty'], wait: '@empty' });
    s += [['Fast', '@fast'], ['No cost', '@costs'], ['Each time', '@works']].map(function (q, i) { return w.ok(108 + i * 190, 620, { on: 5, wait: q[1] }) + w.txt(134 + i * 190, 628, q[0], { on: 5, now: ['5' + q[1]], wait: q[1] }, w.G); }).join('');
    var list = [{ id: 'g8f', at: function () { return FLOOR; } }, { id: 'g8m', at: function () { return MOD; } }, { id: 'g8w', at: function (n) { return n > 2 && WALL; }, m: { 3: function () { return v.drop(WALL, L(3, '@minimum', 100), 700, 190); } } }];
    SC.forEach(function (q, i) {
      list.push({ id: 'g8c' + i, at: function (n) { return n === 2 && wait(i); }, m: { 2: function () { var a = w2 + i * 200; return [[0, mix(from(i), { o: 0 })], [a, mix(from(i), { o: 0 })], [a + 200, mix(from(i), { x: from(i).x + 60 }), v.OUT], [a + 1100, wait(i)]]; }, 3: function () { return t.goes(wait(i), w3 + i * 140); } } });
      list.push({ id: 'g8x' + i, at: function (n) { return n > 2 && off(i); }, m: { 3: function () { var a = w3 + i * 140, p = wait(i); return t.comes(p, a, [[a + 260, mix(p, { x: p.x + (i ? 6 : 14) }), 'ease-out'], [a + 460, mix(p, { x: p.x - 8, rz: off(i).rz * 1.4 }), v.IO], [a + 700, off(i)]]); } } });
    });
    return k.typed({ s: s, go: t.act(6, list) }, 6);
  };
})();
