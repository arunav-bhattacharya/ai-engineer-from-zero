/* Steps 9 to 17: the map, the script, the search, the repair, a new rule, training, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.h5, w = k.work, h = k.hw, KP = w.KP, C2 = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, IO = 'ease-in-out';
  var LN = function (x, y, s, o) { return w.txt(x, y, s, o, { c: 'k' }); };

  // step 10: the map
  S[10] = function () {
    var s = '', G = 96, SX = 420, P = 716;
    s += w.win(G, 108, 236, 190, 'Git project', 'git', { on: 0, now: ['2@text', '2@git'] }) + w.txt(G + 24, 200, 'docs/', { on: 1, wait: '@leo' }, B) + w.txt(G + 24, 234, 'autopay.md', { on: 2, wait: '@text' }) + w.txt(G + 24, 268, 'fees.md …', { on: 2, wait: '@files' });
    s += w.ar('M344,203 H394', [406, 203], { on: 3, wait: '@reads' }) + w.block(SX, 166, 190, 74, 'Script', '#DCE5F4', '#8DA3C4', { on: 3, now: ['3@script', '7@script'], wait: '@script' }, 'code') + w.ar('M622,203 H690', [702, 203], { on: 3, wait: '@writes' });
    s += w.win(P, 108, 468, 190, 'The store: Postgres + pgvector', 'postgres', { on: 3, now: ['3@store', '4@postgres', '4@pgvector'], wait: '@store' }) + part(['A piece', 'Its page', 'Its numbers'].map(function (q, i) { return text(P + 24 + [0, 150, 296][i], 200, q, { c: 'k' }); }).join(''), KP({ on: 3, wait: '@store+400' })) + part(['AutoPay …', 'autopay.md', '0.03, 0.02 …'].map(function (q, i) { return text(P + 24 + [0, 150, 296][i], 240, q); }).join('') + ['Late fee …', 'fees.md', '0.05, 0.04 …'].map(function (q, i) { return text(P + 24 + [0, 150, 296][i], 276, q); }).join(''), KP({ on: 4, wait: '@database' }));
    s += w.who('Customer', 430, 520, 1.35, { on: 5, now: ['5@customer'], wait: 0 }, Object.assign({}, t.GUEST, { who: 'cu4' })) + w.ar('M484,474 H700', [712, 474], { on: 5, wait: '@question' }) + w.txt(596, 460, 'Question', { on: 5, wait: '@question' }, { a: 'middle' }) + w.block(726, 436, 180, 76, 'Bill app', '#DCE5F4', '#8DA3C4', { on: 5, now: ['5@app', '6@app'], wait: '@app' }, 'chat');
    s += w.ar('M780,426 V324', [780, 312], { on: 5, wait: '@asks' }, NAVY, { a: -90 }) + w.ar('M852,310 V414', [852, 426], { on: 5, wait: '@best' }, GREEN, { a: 90 }) + w.txt(766, 376, 'Search', { on: 5, now: ['7@search'], wait: '@asks' }, { a: 'end' }) + w.txt(870, 376, 'Best pieces', { on: 5, wait: '@pieces' });
    s += w.net(1106, 466, .74, 'm9', { on: 6, now: ['6@model'], wait: '@model' }, 'Model') + w.ar('M918,474 H1012', [1024, 474], { on: 6, wait: '@sends' });
    s += w.who('Leo', 150, 480, 1.35, { on: 0, now: ['1@leo', '7@leo'] }) + w.ltag('Leo writes: script, search', 96, 606, { on: 7, now: ['7@writes'], wait: '@writes' }) + w.txt(470, 614, 'The rest is ready to use', { on: 7, wait: '@ready' });
    return { s: s };
  };

  // step 11: the script fills the store
  S[11] = function () {
    var s = '', X = 96, W = 560, ln = function (i) { return 190 + i * 38; }, R = 700, RW = 484, T = [['Turning AutoPay on', 1], ['When AutoPay runs', 0], ['Turning AutoPay off', 1]];
    s += w.ide(X, 108, W, 254, 'ingest.py', { on: 0, now: ['1@script'] }, 'Python') + w.src(X + 12, ln(0), W - 24, 1, C2.k('for') + ' page ' + C2.k('in') + ' pages:', { on: 0, now: ['1@change'] }) + w.src(X + 12, ln(1), W - 24, 2, '    ' + C2.k('for') + ' piece ' + C2.k('in') + ' ' + C2.f('cut') + '(page):', { on: 0, now: ['2@cuts'] }) + w.src(X + 12, ln(2), W - 24, 3, '        numbers = ' + C2.f('embed') + '(piece)', { on: 0, now: ['3@turns', '4@model'] }) + w.src(X + 12, ln(3), W - 24, 4, '        ' + C2.f('save') + '(piece, page, numbers)', { on: 0, now: ['5@writes'] });
    s += w.paper(R, 108, RW, 254, 'autopay.md', '#5B7195', { on: 1, now: [], wait: '@pages' }) + T.map(function (q, i) { var y = 176 + i * 60; return part(text(R + 26, y + 26, '## ' + q[0], q[1] ? {} : B), KP({ on: 1, off: '2@cuts', wait: '@pages' })) + t.block(R + 18, y, RW - 36, 48, q[0], t.IN, { on: 2, now: q[1] ? [] : ['3@piece'], wait: L(2, '@cuts', 0) + i * 200 }, { b: !q[1] }); }).join('');
    s += t.model(200, 470, .64, 'm10e', { on: 3, now: ['3@embedding', '4@model'], wait: '@embedding' }, 'Embedding model') + w.ar('M272,470 H290', [302, 470], { on: 3, wait: '@turns' }) + part(['0.03', '0.02', '−0.19'].map(function (q, i) { return '<rect x="' + (316 + i * 88) + '" y="449" width="80" height="42" rx="6" fill="#EEF2F9"/>' + text(316 + i * 88 + 40, 478, q, { a: 'middle' }); }).join('') + text(590, 476, '…'), KP({ on: 3, wait: '@numbers' })) + part(label(0, 566, 'Close meaning, close numbers', null, { left: 320 }), { on: 4, now: ['4@similar'], wait: '@similar' });
    s += w.win(R, 396, RW, 150, 'Postgres: one row', 'postgres', { on: 5, now: ['5@row'], wait: '@writes' }) + ['When AutoPay …', 'autopay.md', '0.03 …'].map(function (q, i) { return w.txt(R + 24 + [0, 200, 344][i], 484, q, { on: 5, wait: ['@piece', '@page', '@numbers'][i] }, i ? {} : B) + LN(R + 24 + [0, 200, 344][i], 522, ['Piece', 'Page', 'Numbers'][i], { on: 5, wait: ['@piece', '@page', '@numbers'][i] }); }).join('');
    s += w.chip(R, 588, 484, '3 pages, 7 pieces', { on: 6, now: ['6@seven'], wait: '@three' }) + w.note(X, 622, 'Short form of the code. Real numbers of a small run.', { on: 1 });
    return { s: s, dy: 2 };
  };

  // step 12: the search
  S[12] = function () {
    var s = '', X = 96, W = 270, y = function (i) { return 232 + i * 58; }, NX = 590, QY = 146, R = [['AutoPay on', ['0.03', '0.01', '−0.15'], '0.66'], ['When it runs', ['0.03', '0.02', '−0.19'], '0.86'], ['AutoPay off', ['0.06', '0.01', '−0.18'], '0.78'], ['Open a dispute', ['0.07', '0.04', '−0.20'], '0.61'], ['Late fee', ['0.05', '0.04', '−0.16'], '0.54']], to = [116, -58, -58, 0, 0];
    var cells = function (v, yy, c) { return v.map(function (q, i) { return '<rect x="' + (NX + i * 86) + '" y="' + (yy - 19) + '" width="80" height="38" rx="6" fill="' + c + '"/>' + text(NX + i * 86 + 40, yy + 8.2, q, { a: 'middle' }); }).join('') + text(NX + 268, yy + 6, '…'); };
    s += w.ar('M378,' + QY + ' H410', [422, QY], { on: 2, wait: '@goes' }) + t.model(490, QY + 2, .56, 'm11', { on: 2, now: ['2@model'], wait: '@same' }, 0) + w.tag('Embedding', 478, 220, { on: 2, now: ['2@model'], wait: '@same' }) + w.ar('M556,' + QY + ' H566', [578, QY], { on: 2, wait: '@numbers' }) + part(cells(['0.01', '0.03', '−0.21'], QY, '#DCE5F4'), KP({ on: 2, wait: '@numbers' }));
    s += R.map(function (r, i) { var hot = i === 1; return '<g id="r11' + i + '">' + part(cells(r[1], y(i), '#EEF2F9'), KP({ on: 0 })) + part((hot ? '<rect x="912" y="' + (y(i) - 21) + '" width="96" height="42" rx="8" fill="#DCE5F4"/>' : '') + text(990, y(i) + 8.2, r[2], { a: 'end', s: hot ? bold : '' }), KP({ on: 3, wait: L(3, '@compares', 0) + 600 + i * 160 })) + '</g>'; }).join('');
    s += part(text(990, 180, 'Score', { a: 'end', s: bold }), KP({ on: 3, wait: '@compares' })) + w.tag('Closest: first', 1118, y(0), { on: 4, now: ['4@closest'], wait: '@first' });
    s += part('<path d="M1016,' + (y(0) - 20) + ' h12 V' + (y(2) + 22) + ' h-12" fill="none" stroke="' + NAVY + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>', KP({ on: 5, wait: '@best' })) + w.tag('Best 3 to 5', 1116, y(1) + 28, { on: 5, now: ['5@best'], wait: '@three' });
    s += w.txt(X, 566, 'The prompt', { on: 6, wait: '@prompt' }, B);
    s += w.note(X, 636, 'Real scores and the first 3 of 768 numbers, from 3 help pages', { on: 3, wait: '@compares' });
    var CX = X + W / 2, near = L(4, '@closest', 0), G = { x: 712, y: 560, rx: -13, ry: -8 }, on = function (x) { return k.studio.on(G, { x: x, y: 1, z: -14 }); };
    // the names of the pieces are solid blocks. The closest one goes to the top, and the best ones go into the prompt, a box of glass
    var D = k.blocks('r12', [{ k: 'q', t: 'The question', w: W, h: 44, c: 'sky', d: 26, p: { x: CX, y: QY }, b: 0, hop: [[1, L(1, '@question', 0)], [2, L(2, '@question', 0)]] }].concat(R.map(function (r, i) { return { k: 'n' + i, t: r[0], w: W, h: 44, c: 'sand', d: 26, p: { x: CX, y: y(i) }, b: 0 }; }), [{ k: 'g', glass: 1, w: 940, h: 80, d: 36, p: G, b: 6, at: 0, way: 'side', dx: 120 },
      { k: 'b', t: 'The best pieces', w: 214, h: 54, c: 'sand', p: on(-344), b: 6, at: L(6, '@puts', 0), up: 22 }, { k: 'u', t: 'The question', w: 176, h: 54, c: 'sky', p: on(-144), b: 6, at: L(6, '@prompt', 0), up: 22 }, { k: 'r', t: 'From these pages, or “I do not know”', w: 484, h: 54, c: 'violet', p: on(192), b: 6, at: L(6, '@rule', 0), up: 22 }]), { on: 0 }, [2600, '40% 50%']);
    var st = k.studio, sort = function (mv) { to.forEach(function (d, i) { if (!d) return; k.fly('r11' + i, mv, mv ? [[0, [0, 0], 1], [near, [0, 0], 1, IO], [near + 900, [0, d], 1]] : [[0, [0, d], 1]]); var p = { x: CX, y: y(i), rx: -13, ry: -8 }, e = Object.assign({}, p, { y: y(i) + d }); st.move('r12n' + i, mv, mv ? [[0, p], [near, p, IO], [near + 450, Object.assign({}, p, { y: y(i) + d / 2, z: i === 1 ? 70 : 0 }), IO], [near + 900, e]] : [[0, e]]); }); }, end = function () { sort(false); };
    return { s: s + D.s, go: D.all(6, { 4: sort, 5: end, 6: end }) };
  };

  // step 13: the same question
  S[13] = function () {
    var s = '', X = 96, W = 1088, y = function (i) { return 184 + i * 38; }, U = W - 24;
    s += w.term(X, 108, W, 280, 'Terminal of Leo', { on: 0, now: ['1@terminal'] }) + w.cmd(X + 12, y(0), U, '$ python ask.py "When does AutoPay run, and what if that day is a holiday?"', { on: 1, now: ['1@question'], wait: '@asks' });
    s += w.cmd(X + 12, y(1), U, '0.86  autopay.md  When AutoPay runs', { on: 2, now: ['2@right'], wait: '@three' }) + w.cmd(X + 12, y(2) - 6, U, '0.78  autopay.md  Turning AutoPay off', { on: 2, wait: L(2, '@three', 0) + 200 }) + w.cmd(X + 12, y(3) - 12, U, '0.66  autopay.md  Turning AutoPay on', { on: 2, wait: L(2, '@three', 0) + 400 });
    s += w.cmd(X + 12, y(4) - 8, U, '&gt; According to page [autopay.md], AutoPay runs 2 days before the due date, but if', { on: 3, now: ['3@two', '4@page'], wait: '@says' }) + w.cmd(X + 12, y(5) - 14, U, '  that day falls on a weekend or holiday, it runs the business day before.', { on: 3, now: ['3@holiday'], wait: '@holiday' });
    s += w.txt(X, 436, '10 tries', { on: 5, wait: '@asked' }, B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return part(t.res(X + 112 + i * 56, 428, 50, 1, GREEN), KP({ on: 5, wait: L(5, '@all', 0) + i * 90 })); }).join('') + w.txt(790, 436, '10 right, not 0', { on: 5, wait: '@right' }, w.G);
    s += w.pr(X, 474, 480, 116, 'Search the help pages', 49, { on: 6, now: ['6@pull'], wait: '@pull' }) + w.txt(X + 24, 566, 'Waits for a yes', { on: 6, off: '6@yes', wait: '@pull' }, { c: 'k' }) + w.approved(X + 24, 559, 'max approved', { on: 6, wait: '@yes' }) + w.who('Teammate', 664, 566, 1.0, { on: 6, now: ['6@teammate'], wait: 0 }, k.CAST.Max) + part(k.bubble(740, 500, 'Yes'), KP({ on: 6, now: ['6@yes'], wait: '@yes' })) + w.issue(830, 474, 354, 136, 'Wrong holiday rule', 48, { on: 6, off: '6@closed', now: [], wait: '@issue' }, { repo: 'bill-app / support' }) + w.issue(830, 474, 354, 136, 'Wrong holiday rule', 48, { on: 6, now: ['6@closed'], wait: '@closed' }, { repo: 'bill-app / support', state: 'closed' });
    return { s: s };
  };

  // step 14: a page changes
  S[14] = function () {
    var s = '', X = 96, W = 1088, U = W - 24, y = function (i) { return 372 + i * 36; };
    s += w.ide(X, 108, W, 178, 'docs/autopay.md', { on: 0, now: ['2@line'] }) + w.src(X + 12, 190, U, 6, '## When AutoPay runs', { on: 0 }) + w.src(X + 12, 226, U, 7, 'AutoPay runs 2 days before the due date.', { on: 0, now: ['1@two'] , off: '2@edits' }) + w.src(X + 12, 226, U, 7, 'AutoPay runs 2 days before the due date.', { on: 2, wait: '@edits' }, 'del') + w.src(X + 12, 262, U, 7, 'AutoPay runs 3 days before the due date.', { on: 2, now: ['2@line'], wait: '@edits' }, 'add');
    s += w.term(X, 300, W, 208, 'Terminal of Leo', { on: 2, now: [], wait: '@leo' }) + w.cmd(X + 12, y(0), U, '$ python ingest.py', { on: 2, now: ['2@script'], wait: '@runs' }) + w.cmd(X + 12, y(1), U, '3 pages, 7 pieces', { on: 3, now: ['3@store'], wait: '@numbers' });
    s += w.cmd(X + 12, y(2), U, '$ python ask.py "When does AutoPay run, and what if that day is a holiday?"', { on: 4, wait: '@asked' }) + w.cmd(X + 12, y(3), U, '&gt; According to page [autopay.md], AutoPay runs 3 days before the due date, …', { on: 4, now: ['4@three'], wait: '@answers' });
    s += w.txt(X, 566, '10 tries', { on: 4, wait: '@ten' }, B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return part(t.res(X + 112 + i * 56, 558, 50, 1, GREEN), KP({ on: 4, wait: L(4, '@ten', 0) + i * 90 })); }).join('') + w.txt(790, 566, '10 times: 3 days', { on: 4, wait: '@three' }, w.G);
    s += w.ok(X + 12, 614, { on: 5, wait: '@nobody' }) + w.txt(X + 40, 622, 'No training', { on: 5, wait: '@trained' }) + w.ok(X + 212, 614, { on: 5, wait: '@nobody#2' }) + w.txt(X + 240, 622, 'No new code', { on: 5, wait: '@changed' }) + w.note(1184, 622, 'Real run of a small model', { on: 4, wait: '@asked' }, 'end');
    return { s: s, dy: 2 };
  };

  // step 15: what training is good for
  S[15] = function () {
    var s = '', X = 96, W = 528, R = 656, row = function (x, y, ok, q, o, now) { return part('<rect class="hl' + (ok ? '' : ' hbad') + '" x="' + (x + 12) + '" y="' + (y - 30) + '" width="' + (W - 24) + '" height="46" rx="8"/>' + (ok ? k.tick(x + 38, y - 8) : k.xmark(x + 38, y - 8)) + text(x + 66, y, q), KP(Object.assign({}, o, { now: now || [] }))); };
    s += t.model(190, 182, .8, 'm14', { on: 0, now: ['1@model', '2@numbers'] }, 'Model') + part(label(0, 150, 'Fine-tuning: more examples', null, { left: 330 }), { on: 2, now: ['2@tuning'], wait: '@fine' }) + part(label(0, 214, 'Each one moves the numbers a little', null, { left: 330 }), { on: 2, now: ['2@little'], wait: '@little' });
    s += w.paper(X, 318, W, 188, 'Good for a habit', '#7FA487', { on: 3, now: [], wait: '@good' }) + row(X, 422, 1, 'A friendly tone', { on: 3, wait: '@friendly' }, ['3@friendly']) + row(X, 474, 1, 'Always the same three lines', { on: 3, wait: '@same' }, ['3@three']);
    s += w.paper(R, 318, W, 240, 'Weak for facts', '#C07F6E', { on: 4, now: [], wait: '@facts' }) + row(R, 422, 0, 'One fact changes almost nothing', { on: 4, wait: '@one' }, ['4@nothing']) + row(R, 474, 0, 'In a study, RAG was right more often', { on: 5, wait: '@study' }, ['5@rag']) + row(R, 526, 0, 'It cannot show the page', { on: 6, wait: '@cannot' }, ['6@page']);
    s += w.note(R, 600, 'Study: Ovadia and others, 2023', { on: 5, wait: '@study' });
    return { s: s, go: { 2: function (mv) { k.pulse('m14', mv, [L(2, '@changes', 0)]); } } };
  };

  // step 16: four questions
  S[16] = function () {
    return { s: h.grid(96, 116, 1088, [122, 560, 934], ['Your question', 'If yes', 'The way'], [
      { on: 1, c: [['Is all the text under the line?', 0], ['Put it all in the prompt', '@put', 2], ['Long context', '@stop', 2, B]] },
      { on: 1, c: [['Over the line, or new each week?', 300], ['Search for each question', '@change', 3], ['RAG', '@rag', 3, B]] },
      { on: 1, c: [['Must it show its page?', 600], ['Each piece knows its page', '@show', 4], ['RAG', '@rag', 4, B]] },
      { on: 1, c: [['Only another style?', 900], ['A better prompt first', '@better', 5], ['Then fine-tuning', '@training', 5, B]] }], 96), dy: 4 };
  };

  // step 17: dos and don'ts
  S[17] = function () {
    return { s: h.dos([['Look at the found pieces first', 'The fault is often there', 2, '@answer', '@search'], ['Allow “I do not know”', 'With a wrong page: 10 of 10', 3, '@ten', '@know'], ['Show the page with each answer', 'So people can check it', 5, '@show', '@check'], ['Run the script after a change', 'Then the store has the new text', 6, '@run', '@changes']],
      [['Build a search for a few pages', 'The prompt is enough', 7, '@build', '@few'], ['Train for facts that change', 'A new page is enough', 8, '@train', '@change'], ['Mix two embedding models', 'Their numbers do not fit', 9, '@two', '@numbers'], ['Put a secret page in the store', 'The chat can show it', 10, '@secret', '@show']]), dy: 4 };
  };

  // step 18: the whole picture, and the work for today
  S[18] = function () {
    var s = '', b = function (x, y, W, q, f, c, o, i) { return w.block(x, y, W, 64, q, f, c, o, i); };
    s += b(96, 132, 160, 'Help pages', '#EEF2FA', '#8DA3C4', { on: 0, now: ['2@pages'] }) + w.ar('M266,164 H288', [300, 164], { on: 1, wait: 300 }) + b(312, 132, 130, 'Script', '#DCE5F4', '#8DA3C4', { on: 1, now: ['2@script'], wait: 300 }, 'code') + w.ar('M452,164 H474', [486, 164], { on: 1, wait: 600 }) + b(498, 132, 210, 'Store: Postgres', '#E3EFE3', '#7FA487', { on: 1, now: ['2@store'], wait: 600 });
    s += b(96, 300, 160, 'Question', '#fff', NAVY, { on: 1, now: ['3@question'], wait: 900 }) + w.ar('M266,332 H474', [486, 332], { on: 1, wait: 1000 }) + b(498, 300, 210, 'Bill app', '#DCE5F4', '#8DA3C4', { on: 1, now: ['3@app'], wait: 1000 }, 'chat') + w.ar('M560,292 V218', [560, 206], { on: 3, wait: '@finds' }, NAVY, { a: -90 }) + w.ar('M640,204 V278', [640, 290], { on: 3, wait: '@pieces' }, GREEN, { a: 90 }) + w.txt(658, 256, 'Best pieces', { on: 3, wait: '@best' });
    s += w.ar('M718,332 H738', [750, 332], { on: 3, wait: '@puts' }) + w.txt(770, 400, 'The prompt', { on: 3, wait: '@prompt' }, B) + w.ar('M1042,332 H1058', [1070, 332], { on: 3, wait: '@prompt' }) + w.net(1122, 318, .6, 'm17', { on: 1, now: ['4@model'], wait: 1200 }, 'Model') + w.ar('M1122,262 V212', [1122, 200], { on: 4, wait: '@answers' }, GREEN, { a: -90 }) + b(874, 126, 310, 'Answer [autopay.md]', '#E3EFE3', '#7FA487', { on: 4, now: ['4@answers', '4@page'], wait: '@answers' });
    s += w.paper(96, 432, 1088, 196, 'Your turn, with your own documents', NAVY, { on: 5, wait: 0 });
    [['Count the pages', 'of your documents', 5, '@count'], ['Multiply by 800', 'Under 200,000 tokens?', 6, '@multiply'], ['All in one prompt', 'and ask a question', 7, '@put']].forEach(function (q, i) { var x = 124 + i * 354; s += h.num(x + 14, 538, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, 546, q[0], { on: q[2], wait: q[3] }, B) + LN(x + 44, 582, q[1], { on: q[2], wait: q[3] }); });
    var G = { x: 896, y: 332, rx: -13, ry: -8 }, D = k.blocks('r18', [{ k: 'g', glass: 1, w: 272, h: 88, p: G, b: 3, at: L(3, '@best', 0), way: 'side', dx: 100 }, { k: 'p', t: 'Pieces', w: 104, h: 56, c: 'sand', p: k.studio.on(G, { x: -64, y: 1, z: -14 }), b: 3, at: L(3, '@puts', 0), way: [660, 332], hop: [[4, L(4, '@reads', 0)]] }, { k: 'q', t: 'Question', w: 120, h: 56, c: 'sky', p: k.studio.on(G, { x: 54, y: 1, z: -14 }), b: 3, at: L(3, '@prompt', 0), way: [660, 332], hop: [[4, L(4, '@reads', 0) + 160]] }], { on: 0 }, [2600, '65% 40%']);
    return { s: s + D.s, dy: 2, go: D.all(7, { 4: function (mv) { k.pulse('m17', mv, [L(4, '@reads', 0)]); } }) };
  };
})();
