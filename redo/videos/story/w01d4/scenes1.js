/* Steps 1 to 8: the bot that invents, the lawyer and the folder (one time), the name and the two programs, the chunks and their numbers */
(function () {
  var k = KIT, S = k.S, P = k.P, w4 = k.work, part = k.part, draw = k.draw, label = k.label, arrow = k.arrow, text = k.text, w = k.law, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = k.keep, C = k.tokd, T = P.T, E = 'cubic-bezier(.45,0,.2,1)', bold = 'font-weight:650', Q1 = 'I was charged twice. When do', Q2 = 'I get my money back?';
  var L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  k.dash = function (d, tip, a, c) { c = c || NAVY; return '<path class="wire dash" stroke-dasharray="9 9" d="' + d + '" stroke="' + c + '" stroke-width="2.4"/><path class="tip" d="M0,0 L-13,-6.5 L-10,0 L-13,6.5 Z" transform="translate(' + tip[0] + ' ' + tip[1] + ') rotate(' + (a || 0) + ')" fill="' + c + '"/>'; };
  var TW = [['Late fee', 'a payment received after 5 pm on the', 'due date gets a 25 dollar late fee.'], ['Autopay', 'you can turn on autopay to pay the', 'statement balance on the due date.'], ['Refunds', 'a duplicate payment is refunded to your', 'bank account within 5 business days.'], ['Cutoff', 'payments made after 5 pm Eastern post', 'on the next business day.'], ['Statements', 'your monthly statement is ready on the', 'first day of each month.']], TC = [T.brick, T.plum, T.teal, T.blue, T.olive];
  k.TW = TW; k.TC = TC;

  // a chunk as a card: its name and its text in two lines
  k.chunk = function (i, x, y, W, o) { o = o || {}; var fs = 'font-size:' + (o.fs || 22) + 'px', nw = k.tw2(TW[i][0] + ': ', o.fs || 22, 700); return '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="74" rx="8"/><rect x="' + (x + 8) + '" y="' + (y + 13) + '" width="5" height="48" rx="2.5" fill="' + TC[i].m + '"/><rect class="ring" x="' + (x - 3) + '" y="' + (y - 3) + '" width="' + (W + 6) + '" height="80" rx="20"/>' + text(x + 22, y + 32, TW[i][0] + ':', { s: fs + ';font-weight:700' }) + text(x + 22 + nw + 14, y + 32, TW[i][1], { s: fs }) + text(x + 22, y + 60, TW[i][2], { s: fs }); };

  // step 2: the bot, a real reply, and the file that the model never read
  S[2] = function () {
    var s = '', PX = 96, PW = 258, R = 620, RW = 564, D = 800, DW = 384;
    s += w4.phone(PX, 104, PW, { on: 0, now: ['1@payriver'] }, { name: 'PayRiver' }) + w4.chat(PX, 104, PW, [{ me: 1, t: 'I was charged twice. When do I get my money back?', o: { on: 3, now: ['3@tests'], wait: '@tests' } }, { t: 'Our team is investigating your duplicate charge … You can track the status … in the “Support” tab …', o: { on: 4, now: ['4@long', '5@likely'], wait: 0 } }]);
    s += w4.chat(PX, 104, PW, [{ t: 'Hi! How can I help you?', o: { on: 0, off: 3 } }]);
    s += w4.who('Kate', 478, 566, 1.6, { on: 0, now: ['1@kate', '3@kate'] });
    s += w4.ide(R, 106, RW, 164, 'bot.py', { on: 2, now: ['2@code'], wait: '@bot' }) + w4.src(R + 12, 186, RW - 24, 1, 'reply = ' + C.f('ask_model') + '(question)', { on: 2, now: ['2@sends'], wait: '@bot' }) + w4.src(R + 12, 230, RW - 24, 2, C.f('show') + '(reply)', { on: 2, now: ['2@shows'], wait: '@bot' });
    s += w4.ar('M368,188 H596', [608, 188], { on: 3, wait: '@question' }) + w4.ar('M700,280 V306', [700, 318], { on: 3, wait: '@question+300' }, NAVY, { a: 90 }) + w4.ar('M600,400 H380', [368, 400], { on: 4, wait: 0 }, GREEN, { a: 180 });
    s += k.brain(700, 408, .8, 'm1', { on: 2, now: ['2@model', '5@model'], wait: '@model' }, 'Model');
    s += part(k.xmark(288, 344), KP({ on: 5, wait: '@filled' }));
    s += w4.tag('Only the question', 676, 556, { on: 5, now: ['5@only'], wait: '@only' });
    s += w4.ide(D, 310, DW, 246, 'docs/payment-rules.md', { on: 6, now: ['6@file'], wait: '@rule' }) + ['Refunds: a duplicate payment', 'is refunded to your bank', 'account within 5 business', 'days.'].map(function (l, i) { return w4.src(D + 12, 388 + i * 38, DW - 24, 0, l, { on: 6, now: ['6@rule'], wait: '@rule' }); }).join('');
    s += part(k.xmark(D + 14, 592) + text(D + 38, 600, 'No code opens this file', { c: 'badt' }), KP({ on: 6, now: ['6@opens'], wait: '@no' })) + w4.note(PX + 470, 638, 'Real reply of a small model. PayRiver is made up.', { on: 4, wait: 0 });
    return { s: s, go: { 3: function (mv) { k.pulse('m1', mv, [L(3, '@question') + 700]); } } };
  };

  // step 3: the deposit, the lawyer, and what he knows
  S[3] = function () {
    var s = '', c = [950, 290], y1 = 262, y2 = 320, LL = { flip: 1, top: '#8E7B62', topD: '#746450', hair: '#5B4A3E', skin: '#D2A788', beard: 1 };
    s += part(k.halo(300, 500, 48, 22) + draw('Figure', 300, 500, 1.7, Object.assign({}, k.CAST.Kate)) + label(300, 552, 'Kate'), { on: 0, off: 3, now: ['1@kate', '2@she'] });
    s += part(draw('Building', 640, 450, 2, { tone: 'sage' }) + label(640, 552, 'Her old apartment'), { on: 0, off: 3, now: ['2@apartment'] });
    s += part(k.halo(980, 500, 48, 22) + draw('Figure', 980, 500, 1.7, LL) + label(980, 552, 'Landlord'), { on: 2, off: 3, now: ['2@landlord'], wait: '@landlord' });
    s += part(k.ticket(1100, 380, 'Deposit'), KP({ on: 2, off: 3, wait: '@deposit' })) + part(arrow('M340,250 C470,150 800,150 926,240', [936, 247], NAVY, { a: 36 }) + text(640, 158, 'Paid at the start', { a: 'middle' }), { on: 2, off: 3, now: ['2@paid'], cls: 'draw', wait: '@paid' });
    s += w.room({ on: 3, wait: 0 }) + w.table({ on: 3, wait: 0 }) + w.man({ on: 3, now: ['3@lawyer', '4@lawyer'], wait: '@lawyer' }) + w.kate({ on: 3, now: ['3@she', '5@her'], wait: 0 }) + w.nKate({ on: 3, now: ['3@she', '5@her'], wait: 0 }) + w.nMan({ on: 3, now: ['3@lawyer', '4@lawyer'], wait: '@lawyer' });
    s += w.says('“When do I get my money back?”', { on: 3, off: 4, now: ['3@when'], wait: '@when' });
    s += part(draw('Building', 850, 470, 1.4, { tone: 'sage' }) + draw('Figure', 1010, 490, 1.5, LL) + label(1010, 536, 'Landlord'), { on: 3, off: 4, now: ['3@money'], wait: 0 }) + part(k.ticket(1112, 400, 'Deposit'), KP({ on: 3, off: 4, wait: 0 }));
    s += part(k.cloud(c[0], c[1], 420, 210, w.desk[0] + 60, w.desk[1] - 130), KP({ on: 4, off: 5, wait: 0 }));
    s += part(k.hi(810, y1, 270) + text(828, y1 + 8, 'The law') + k.tick(1056, y1), KP({ on: 4, off: 5, now: ['4@law'], wait: '@law' })) + part(k.hi(810, y2, 270, 1) + text(828, y2 + 8, 'The case of Kate') + k.xmark(1056, y2), KP({ on: 4, off: 5, now: ['4@nothing'], wait: '@nothing' }));
    s += w.pile({ on: 5, wait: '@papers' }) + part(k.halo(950, 430, 120, 58) + draw('PaperPile', 950, 430, 3.4, { n: 14 }), { on: 5, now: ['5@papers'], wait: '@papers' }) + w4.tag('200 pages', 950, 540, { on: 5, now: ['5@two'], wait: '@two' });
    s += part(text(950, 600, 'Too many for each question', { a: 'middle', c: 'badt' }), KP({ on: 5, now: ['5@many'], wait: '@many' }));
    return { s: s };
  };

  // step 4: the pile becomes pages, the pages get tabs, and all go into the folder
  S[4] = function () {
    var s = '', N = w.NAMES, TT = [T.blue, T.plum, T.teal, T.olive, T.brick], X = [700, 875, 1050, 787, 962], Y = [214, 214, 214, 432, 432], PW = 146, PH = 142, i, t0 = L(1, '@divides');
    s += w.room({ on: 0 }) + w.table({ on: 0 }) + w.pile({ on: 0, off: '1@divides' }) + w.folder({ on: 3, now: [], wait: '@folder' }) + w.man({ on: 0, now: ['1@lawyer'] }) + w.kate({ on: 0 }) + w.nKate({ on: 0 }) + w.nMan({ on: 0, now: ['1@lawyer'] });
    s += w.aide({ on: 1, now: ['1@assistant', '3@office'], wait: '@assistant' }) + w.nAide({ on: 1, now: ['1@assistant', '3@office'], wait: '@assistant' }) + part(draw('PaperPile', 950, 430, 3.4, { n: 14 }), { on: 0, off: '1@divides' });
    for (i = 0; i < 5; i++) {
      s += part('<g id="pg' + i + '"><rect class="ring" x="' + (X[i] - 5) + '" y="' + (Y[i] - 5) + '" width="' + (PW + 10) + '" height="' + (PH + 10) + '" rx="22"/>' + k.sheet(X[i], Y[i], PW, PH, 5) + '</g>', { on: 1, off: 3, now: ['1@single'], cls: 'keep plain', wait: t0 + i * 160 });
      s += part(k.tab(X[i] + 12, Y[i], N[i], TT[i]), KP({ on: 2, off: 3, now: ['2@tab'], wait: L(2, '@tab') + i * 180 }));
    }
    s += part(label(945, 618, 'Tab = what the page is about'), { on: 2, off: 3, now: ['2@label'], wait: '@label' });
    s += w.big({ on: 3, now: ['3@folder'], wait: 0 }) + part(label(945, 210, 'Prepared one time'), { on: 3, now: ['3@one'], wait: '@one' });
    return { s: s, go: { 1: function (mv) { for (var i = 0; i < 5; i++) { var t = t0 + i * 160, z = [950 - X[i] - PW / 2, 380 - Y[i] - PH / 2]; k.fly('pg' + i, mv, [[0, z, 1], [t, z, 1, E], [t + 900, [0, 0], 1]]); } } } };
  };
  // step 5: the right page, the answer, and what each one stands for
  S[5] = function () {
    var s = '', a = w.at(46, -8), d = [a[0] - w.aidePos[0], a[1] - w.aidePos[1]], t = L(2, '@lays'), up = '<g transform="translate(0 20)">', T1 = P.T;
    s += w.room({ on: 0 }) + w.table({ on: 0 }) + w.folder({ on: 0 }) + w.man({ on: 0, now: ['2@lawyer', '3@lawyer', '4@lawyer'], cls: 'plain' });
    s += part(draw('LawDesk', w.desk[0], w.desk[1], w.F, { who: 0, pages: 1 }), KP({ on: 2, wait: '@lays+900' }));
    s += w.kate({ on: 0, now: ['3@kate'] }) + w.nKate({ on: 0, now: ['3@kate'] }) + w.nMan({ on: 0, off: 3, now: ['2@lawyer'] }) + w.nMan({ on: 4, now: ['4@lawyer'], wait: 0 }) + w.says('“When do I get my money back?”', { on: 0, off: 4, now: ['1@question'] });
    s += w.aide({ on: 0, off: '2@lays', now: ['1@assistant'] }) + '<g id="w4">' + w.aide({ on: 2, off: 3, now: [], cls: 'plain', wait: '@lays' }, { pose: 'carry', slip: 1, paper: '#5E9698', flip: 1 }) + '</g>' + w.aide({ on: 3, now: ['4@assistant'], wait: 0 }) + w.nAide({ on: 0, off: '2@lays', now: ['1@assistant'] }) + w.nAide({ on: 3, now: ['4@assistant'], wait: 0 });
    s += w.big({ on: 0, off: 3, now: ['1@tabs'] }, { 2: { off: 3, now: ['2@tab', '2@page'] } }, 'f4') + part(label(945, 172, 'Tab “Deposit”'), { on: 2, off: 3, now: ['2@tab'], wait: '@tab' });
    // the page, large
    s += part(up + k.sheet(780, 200, 330, 250, 0) + k.tab(798, 200, 'Deposit', T1.teal) + text(808, 244, 'Contract', { s: bold }) + '<path class="rule" d="M808,262 H1082"/></g>', KP({ on: 3, off: 4, wait: 0 })) + part(up + '<rect class="hl" x="794" y="278" width="302" height="118" rx="8"/>' + ['The landlord pays the', 'deposit back within', '30 days.'].map(function (q, i) { return text(808, 308 + i * 34, q); }).join('') + '</g>', KP({ on: 3, off: 4, now: ['3@landlord', '3@page'], wait: '@landlord' }));
    s += part(label(0, 176, '“Within 30 days.”', [w.desk[0] + 32, w.desk[1] - 146], { left: 430, from: [470, 196] }), { on: 3, off: 4, now: ['3@tells'], wait: '@lawyer' });
    // the three pairs
    s += k.duo(720, 180, 464, 'The lawyer is like the model', 'It knows a lot, but not your case', { on: 4, now: ['4@model'], wait: '@model' }, NAVY) + k.duo(720, 310, 464, 'The assistant is like your code', 'It finds the right page', { on: 4, now: ['4@code'], wait: '@code' }, '#7FA487') + k.duo(720, 440, 464, 'The desk is like the prompt', 'All the text that the model gets', { on: 5, now: ['5@desk', '5@prompt'], wait: '@desk' }, '#C79C8C');
    return { s: s, go: { 2: function (mv) { k.fly('f42', mv, [[0, [0, 0], 1], [L(2, '@tab'), [0, 0], 1, E], [L(2, '@tab') + 700, [0, -62], 1]]); k.fly('w4', mv, [[0, [0, 0], 1], [t, [0, 0], 1, E], [t + 1000, d, 1]]); } } };
  };

  // step 6: the name, its three words, and the two programs
  S[6] = function () {
    var s = '', X = [96, 470, 844], W = 340;
    s += part(k.dev('chat', 250, 300, 1.3) + label(250, 392, 'Question'), { on: 0, off: 2, now: ['1@bot'] }) + w4.ar('M340,300 H506', [518, 300], { on: 1, off: 2, wait: '@code' }) + part(k.dev('serve', 610, 300, 1.3) + label(610, 392, 'Code finds the text'), { on: 1, off: 2, now: ['1@assistant', '1@code'], wait: '@assistant' }) + w4.ar('M700,300 H880', [892, 300], { on: 1, off: 2, wait: '@model' }) + k.brain(1000, 296, 1, 'm5', { on: 0, off: 2, now: ['1@model'] }, 'Model');
    s += part(text(96, 134, 'RAG', { s: 'font-size:40px;font-weight:700;fill:' + NAVY }), KP({ on: 2, wait: '@rag' }));
    // the page of the opening comes back: it rises from the store, goes into the prompt, and the answer comes out
    var v = k.studio, doc = function (c) { return v.icon('doc', 32, c).replace('margin-left:auto', ''); }, GS = { x: 262, y: 266, rx: -12, ry: -12 }, GP = { x: 636, y: 266, rx: -12, ry: -12 }, inS = function (i) { return v.on(GS, { x: -108 + i * 72, y: 0, z: -14 }); }, inP = function (i) { return v.on(GP, { x: [-93, 13, 106][i], y: 0, z: -14 }); }, up = Object.assign(inS(2), { y: 214, z: 60 });
    [['Retrieval', 'Search: find the right pieces', 3, '@retrieval', '@search'], ['Augmented', 'Add: put them into the prompt', 4, '@augmented', '@added'], ['Generation', 'Answer: the model writes it', 5, '@generation', '@last']].forEach(function (q, i) {
      s += part(text(X[i], 180, q[0], { s: 'font-size:28px;font-weight:650' }), KP({ on: 2, now: [], wait: q[3] })) + part(text(X[i], 344, q[1], { c: 'k' }), KP({ on: q[2], now: [], wait: q[4] }));
      if (i) s += w4.ar('M' + (X[i] - 30) + ',266 H' + (X[i] - 14), [X[i] - 1, 266], { on: q[2], wait: q[4] });
    });
    s += v.scene(v.glass('s6s', 312, 92, '', { d: 64, r: 20, e: 6 }) + v.glass('s6g', 312, 92, '', { d: 64, r: 20, e: 6 }) + [0, 1, 3].map(function (i) { return v.solid('s6b' + i, doc('#6B5A38'), 62, 68, 'sand', { d: 40 }); }).join('') + v.solid('s6r', 'Rule', 82, 68, 'violet', { d: 40, fs: 22 }) + v.solid('s6q', 'Ask', 72, 68, 'sky', { d: 40, fs: 22 }) + v.solid('s6k', doc('#fff'), 62, 68, 'blue', { d: 40 }) + v.solid('s6p', doc('#fff'), 62, 68, 'blue', { d: 40 }) + v.solid('s6a', 'The answer', 230, 72, 'mint', { d: 46, fs: 25 }), { on: 2, wait: 0 }, 's6c', k.cam3);
    [['index.py', 96, ['# prepare the documents', '# run it before anyone asks'], 7, '@first', ['@prepares', '@before'], 'Before anyone asks'], ['ask.py', 658, ['# find the right pieces', '# call the model'], 8, '@second', ['@search', '@calls'], 'For each question']].forEach(function (q) {
      s += w4.ide(q[1], 366, 526, 160, q[0], { on: 6, now: [q[3] + q[4]], wait: q[3] === 7 ? '@two' : '@programs' }) + q[2].map(function (l, i) { return w4.src(q[1] + 12, 444 + i * 40, 502, i + 1, C.c(l), { on: q[3] === 7 ? 6 : 6, wait: L(6, '@python') + i * 200, now: [q[3] + q[5][i]] }); }).join('');
      s += w4.tag(q[6], q[1] + 263, 576, { on: q[3], now: [q[3] === 7 ? '7@before' : '8@each'], wait: q[3] === 7 ? '@before' : '@each' });
    });
    var r3 = L(3, '@retrieval') - 200, a4 = L(4, '@added') - 200, p4 = Math.max(a4 + 900, L(4, '@pieces') - 200), PB = { x: 0, y: 0 };
    return { s: s, go: k.d3(8, [['s6s', [[2, GS, 'slide', 80, 700]]], ['s6g', [[4, GP, 'drop', a4, 700]]]].concat([0, 1, 3].map(function (i) { return ['s6b' + i, [[2, inS(i), 'drop', 700 + i * 130]]]; }), [['s6k', [[2, inS(2), 'drop', 960]]], ['s6p', [[3, up, 'go', L(3, '@finds'), 600, inS(2)], [4, inP(1), 'go', p4, 900]]], ['s6r', [[4, inP(0), 'drop', a4 + 500]]], ['s6q', [[4, inP(2), 'drop', p4 + 700]]], ['s6a', [[5, { x: 966, y: 266, rx: -12, ry: -12 }, 'slide', L(5, '@writes') - 200, 800, 0, -230]]]]), { 1: function (mv) { k.pulse('m5', mv, [L(1, '@model')]); } }) };
  };

  // step 7: one file, five chunks
  S[7] = function () {
    var s = '', X = 96, Y = 108, i, W = 440, cx = 610, D = [['Late fee: a payment received', 'after 5 pm on the due date ...'], ['Autopay: you can turn on autopay', 'to pay the statement balance ...'], ['Refunds: a duplicate payment is', 'refunded to your bank account ...'], ['Cutoff: payments made after 5 pm', 'Eastern post on the next ...'], ['Statements: your monthly', 'statement is ready on the ...']];
    s += w4.ide(X, Y, W, 510, 'docs/payment-rules.md', { on: 0, now: ['1@file'] });
    D.forEach(function (d, i) { s += d.map(function (l, j) { return w4.src(X + 12, Y + 72 + i * 90 + j * 34, W - 24, 0, l, { on: 0, now: i === 2 ? ['4@refund'] : [] }); }).join(''); });
    for (i = 1; i < 5; i++) s += part('<path d="M' + (X + 14) + ',' + (Y + 44 + i * 90) + ' H' + (X + W - 14) + '" stroke="#8DA3C4" stroke-width="2.4" stroke-dasharray="8 7"/>', KP({ on: 2, wait: L(2, '@cuts') + i * 150 }));
    s += w4.ar('M548,356 H584', [596, 356], { on: 2, wait: '@pieces' });
    for (i = 0; i < 5; i++) s += part(k.chunk(i, cx, 116 + i * 90, 574), KP({ on: 2, now: i === 2 ? ['3@chunk', '4@refund', '5@five'] : ['5@five'], wait: L(2, '@pieces') + i * 150 }));
    s += w4.tag('Chunk: one piece, one idea', cx + 287, 600, { on: 3, off: '5@five', now: ['3@chunk'], wait: '@chunk' }) + w4.tag('5 chunks here, often thousands', cx + 287, 600, { on: 5, now: ['5@thousands'], wait: '@five' });
    return { s: s };
  };

  // step 8: an empty search, two texts and their score, and one text that changes. The search and both scores are real
  S[8] = function () {
    var s = '', X = 96, W = 560, A = 120, y1 = 372, y2 = 500, num = function (y, v, o) { return part('<rect class="sheet" x="690" y="' + (y - 30) + '" width="262" height="60" rx="10"/><rect class="ring" x="687" y="' + (y - 33) + '" width="268" height="66" rx="20"/><text class="mono" x="706" y="' + (y + 8) + '">' + v + '</text>', KP(o)); },
      card = function (y, t, o) { return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 38) + '" width="312" height="76" rx="13"/><rect class="sheet" x="' + X + '" y="' + (y - 32) + '" width="300" height="64" rx="10"/>' + text(A, y + 8, t), KP(o)); };
    s += w4.term(X, 108, W, 146, 'Terminal: payriver', { on: 0 }) + w4.cmd(X + 12, 182, W - 24, '$ grep "charged twice" docs/*.md', { on: 0, now: ['1@searches', '1@words'] }) + w4.cmd(X + 12, 222, W - 24, '$', { on: 2, now: ['2@nothing'], wait: '@nothing' });
    s += w4.tag('Nothing found', 800, 222, { on: 2, now: ['2@nothing'], wait: '@nothing' }) + part(text(690, 156, 'The rule says:', { c: 'k' }) + text(850, 156, 'a duplicate payment', { s: bold }), KP({ on: 2, wait: '@rule' }));
    s += part(text(X, 312, 'Two texts', { s: bold }), KP({ on: 3, wait: '@texts' })) + card(y1, 'charged twice', { on: 3, off: '7@changes', now: ['4@texts', '6@charged'], wait: '@texts' }) + card(y1, 'turn on autopay', { on: 7, now: ['7@turn'], wait: '@changes' }) + card(y2, 'a duplicate payment', { on: 3, now: ['4@texts', '6@duplicate'], wait: '@texts+200' });
    s += k.brain(538, 436, .8, 'm7', { on: 4, now: ['4@model'], wait: '@model' }, 'Small model');
    [y1, y2].forEach(function (y, i) { s += w4.ar('M402,' + (y + (i ? -14 : 14)) + ' H446', [458, y + (i ? -14 : 14)], { on: 4, wait: '@model' }) + w4.ar('M618,' + (y + (i ? -14 : 14)) + ' H666', [678, y + (i ? -14 : 14)], { on: 4, wait: '@writes' }); });
    s += num(y1, '0.043, 0.049, …', { on: 4, off: '7@changes', now: ['4@list', '5@lists'], wait: '@list' }) + num(y1, '0.008, 0.006, …', { on: 7, wait: '@changes+400' }) + num(y2, '0.047, 0.072, …', { on: 4, now: ['4@list', '5@lists'], wait: '@list' });
    s += part('<path d="M964,372 h22 v128 h-22" fill="none" stroke="' + NAVY + '" stroke-width="2.4" stroke-linejoin="round"/>', KP({ on: 5, wait: '@compares' })) + part(text(1010, 400, 'Score', { s: bold }) + text(1010, 494, '1 = the highest', { c: 'k' }), KP({ on: 5, wait: '@score' }));
    s += part(text(1010, 452, '0.73', { s: 'font-size:44px;font-weight:700;fill:#4C7A57' }), KP({ on: 6, off: '7@falls', wait: '@zero' })) + part(text(1010, 452, '0.52', { s: 'font-size:44px;font-weight:700;fill:#8E4636' }), KP({ on: 7, wait: '@falls' }));
    s += part(label(0, 606, 'Same topic: 0.73, other topic: 0.52', null, { left: X }), { on: 8, now: ['8@topic', '8@similar'], wait: '@topic' }) + part(label(0, 606, 'Embedding = the list of numbers', null, { left: 690 }), { on: 8, now: ['8@embedding'], wait: '@embedding' }) + w4.note(690, 556, 'Real numbers and scores of a small model', { on: 4, wait: '@list' });
    return { s: s, go: { 4: function (mv) { k.pulse('m7', mv, [L(4, '@model'), L(4, '@writes')]); }, 7: function (mv) { k.pulse('m7', mv, [L(7, '@changes')]); } } };
  };

  // step 9: a chunk gets its list of numbers. All numbers are from nomic-embed-text
  S[9] = function () {
    var s = '', V = ['0.088', '0.062', '−0.179', '0.012', '…'], lx = 890, i;
    s += part(k.sheet(96, 170, 316, 130, 0) + '<rect class="ring" x="91" y="165" width="326" height="140" rx="22"/><rect x="104" y="186" width="5" height="98" rx="2.5" fill="' + T.teal.m + '"/>' + text(118, 214, 'Refunds:', { s: bold }) + text(118, 246, 'a duplicate payment is') + text(118, 278, 'refunded to your …'), KP({ on: 0, now: ['1@chunk', '4@chunk'] })) + w4.tag('Refund chunk', 254, 344, { on: 0 });
    s += k.brain(622, 226, .95, 'm8a', { on: 2, now: ['2@model'], wait: '@small' }, 'Small model') + w4.ar('M428,234 H506', [518, 234], { on: 2, wait: '@reads' }) + w4.ar('M732,234 H862', [874, 234], { on: 2, wait: '@writes' });
    s += w4.paper(lx, 104, 176, 268, 'Numbers', NAVY, { on: 2, wait: '@writes' });
    V.forEach(function (v, i) { s += part(k.hi(lx + 12, 190 + i * 38, 152) + '<text class="mono" text-anchor="end" x="' + (lx + 136) + '" y="' + (198 + i * 38) + '">' + v + '</text>', KP({ on: 2, now: ['2@seven', '3@numbers', '4@numbers'], wait: L(2, '@writes') + i * 160 })); });
    s += w4.tag('768 numbers', lx + 88, 406, { on: 2, off: '3@say', now: ['2@seven'], wait: '@seven' }) + w4.tag('Embedding', lx + 88, 406, { on: 3, now: ['3@numbers'], wait: '@say' }) + part(text(1082, 218, 'Like a tab:', { s: bold }) + text(1082, 250, 'the topic'), KP({ on: 3, wait: '@tab' }));
    var R = [['Late fee', '0.052, 0.009, −0.153, …'], ['Autopay', '0.032, −0.001, −0.179, …'], ['Refunds', '0.088, 0.062, −0.179, …']], y0 = 430;
    // the store is a box of glass, and the chunk goes in with its numbers
    var v = k.studio, G9 = { x: 356, y: 542, rx: -10, ry: -9 }, row = function (i) { return v.on(G9, { x: 0, y: -52 + i * 52, z: -14 }); }, t9 = L(4, '@saves');
    s += w4.txt(96, 412, 'The store', { on: 4, off: '5@database', wait: '@saves' }, { s: bold }) + w4.txt(96, 412, 'Vector database', { on: 5, wait: '@database' }, { s: bold });
    s += v.scene(v.glass('s9g', 522, 172, '', { d: 70, r: 22, e: 7 }) + R.map(function (q, i) { return v.solid('s9r' + i, '<span style="font-weight:700">' + q[0] + '</span>&nbsp;&nbsp;<span style="font-family:JetBrains Mono,monospace;font-weight:500">' + q[1] + '</span>', 486, 45, i === 2 ? 'blue' : 'sand', { d: 36, fs: 21, r: 10 }); }).join(''), { on: 4, wait: '@saves' }, 's9c', k.cam3);
    s += w4.ar('M978,430 C978,486 860,494 644,494', [632, 494], { on: 4, wait: '@saves' }, NAVY, { a: 180 });
    s += w4.tag('Vector = list of numbers', 920, 582, { on: 5, off: 6, now: ['5@vector'], wait: '@vector' }) + w4.card(664, 536, 232, ['Kate: a file', 'store.json'], { on: 6, now: ['6@file'], wait: '@file' }) + w4.card(924, 536, 260, ['A large app', 'Postgres'], { on: 6, now: ['6@postgres'], wait: '@large' }) + part('<g>' + k.logo('postgres', 1146, 583, 40) + '</g>', KP({ on: 6, wait: '@postgres' }));
    return { s: s, go: k.d3(6, [['s9g', [[4, G9, 'drop', t9 - 100, 700]]], ['s9r0', [[4, row(0), 'slide', t9 + 500]]], ['s9r1', [[4, row(1), 'slide', t9 + 660]]], ['s9r2', [[4, row(2), 'go', Math.max(t9 + 900, L(4, '@numbers') - 300), 900, { x: 700, y: 330, z: 90, rx: -10, ry: -9 }], [5, row(2), 'hop', L(5, '@list')]]]], { 2: function (mv) { k.pulse('m8a', mv, [L(2, '@reads'), L(2, '@writes')]); } }) };
  };
})();
