/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, part = k.part, draw = k.draw, label = k.label, arrow = k.arrow, text = k.text, w = k.law, C = k.chat, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, T = k.P.T, E = 'cubic-bezier(.45,0,.2,1)', B = 'font-weight:650';
  k.dash = function (d, tip, a, c) { c = c || NAVY; return '<path class="wire dash" stroke-dasharray="9 9" d="' + d + '" stroke="' + c + '" stroke-width="2.4"/><path class="tip" d="M0,0 L-13,-6.5 L-10,0 L-13,6.5 Z" transform="translate(' + tip[0] + ' ' + tip[1] + ') rotate(' + (a || 0) + ')" fill="' + c + '"/>'; };
  var TW = [['Late fee', 'a payment received after 5 pm on the', 'due date gets a 25 dollar late fee.'], ['Autopay', 'you can turn on autopay to pay the', 'statement balance on the due date.'], ['Refunds', 'a duplicate payment is refunded to your', 'bank account within 5 business days.'], ['Cutoff', 'payments made after 5 pm Eastern post', 'on the next business day.'], ['Statements', 'your monthly statement is ready on the', 'first day of each month.']], TC = [T.brick, T.plum, T.teal, T.blue, T.olive];
  k.TW = TW; k.TC = TC;

  // step 1: Kate, two equal payments, the bot and a real reply
  S[1] = function () {
    var s = '', t3 = L(3, '@model', 600), P = [956, 196, 240, 172];
    s += C.kate({ on: 1, now: ['1@kate', '2@she'] });
    s += part(k.paper(296, 220, 350, 222, 'Bank account', '#6E86AB'), { on: 1, off: 2, cls: 'keep', wait: '@bank' }) + [0, 1].map(function (i) { return part(k.hi(308, 316 + i * 58, 326, i) + text(326, 324 + i * 58, 'PayRiver') + text(620, 324 + i * 58, '−$80', { a: 'end' }), { on: 1, off: 2, now: ['1@two'], cls: 'keep', wait: L(1, i ? '@two' : '@bank', 0) + (i ? 0 : 300) }); }).join('');
    s += C.drawer('a', { on: 3, wait: L(3, '@model', 700) }, ['3@model', '5@model', '7@model']);
    s += C.win({ on: 2, wait: '@bot' }) + part(k.msg(0, 172, ['I was charged twice. When do', 'I get my money back?'], { right: C.x + C.w - 14 }).s, { on: 2, cls: 'keep', wait: '@charged' });
    s += part(arrow('M706,211 H752', [764, 211], NAVY), { on: 3, now: ['3@sends'], cls: 'draw keep', wait: '@model+300' });
    s += part('<rect class="hl" x="302" y="272" width="404" height="120" rx="14"/>' + k.msg(C.x + 14, 278, ['Our team is currently', 'investigating your duplicate', 'charge …']).s, { on: 4, now: ['4@our', '5@made'], cls: 'keep', wait: '@our' }) + part(arrow('M752,332 H704', [692, 332], GREEN, { a: 180 }), { on: 4, now: [], cls: 'draw keep', wait: '@answer' });
    s += part(k.cross(330, 440) + text(354, 448, 'No team works on it', { c: 'badt' }), { on: 5, now: ['5@team'], cls: 'keep', wait: '@team' });
    s += part(k.win(P[0], P[1], P[2], P[3], 'PayRiver', 'data', '#F6EBE7') + k.hi(968, 284, 216) + text(982, 292, 'Refund rule'), { on: 6, now: ['6@rule', '7@rules'], cls: 'keep', wait: '@payriver' }) + part(k.xmark(990, 330) + text(1010, 338, 'never read', { c: 'badt' }), { on: 6, off: 7, now: ['6@never'], cls: 'keep', wait: '@never' });
    s += part(k.dash('M1076,384 V430 a14,14 0 0 1 -14,14 H956', [940, 444], 180) + label(1076, 480, 'How?'), { on: 7, now: [7], wait: '@how' });
    s += part(k.note(296, 634, 'Real reply of a small model. PayRiver is a made-up company.'), { on: 4, cls: 'keep', wait: '@our' });
    return { s: s, go: {
      3: function (mv) { k.fly('dra', mv, [[0, [-212, 0], 1], [t3, [-212, 0], 1, 'cubic-bezier(.2,.7,.3,1)'], [t3 + 900, [0, 0], 1]]); },
      4: function (mv) { k.fly('dra', false, [[0, [0, 0], 1]]); k.pulse('na', mv, [0]); } } };
  };

  // step 2: the deposit, the lawyer, and what he knows
  S[2] = function () {
    var s = '', c = [950, 290], y1 = 262, y2 = 320, F = 1.5;
    s += part(k.halo(300, 500, 48, 22) + draw('Figure', 300, 500, 1.7, Object.assign({}, k.CAST.Kate)) + label(300, 552, 'Kate'), { on: 1, off: 3, now: ['1@kate', '2@she'], wait: 0 });
    s += part(draw('Building', 640, 450, 2, { tone: 'sage' }) + label(640, 552, 'Her old flat'), { on: 1, off: 3, now: ['1@flat'], wait: '@moved' });
    s += part(k.halo(980, 500, 48, 22) + draw('Figure', 980, 500, 1.7, { flip: 1, top: '#8E7B62', topD: '#746450', hair: '#5B4A3E', skin: '#D2A788', beard: 1 }) + label(980, 552, 'Landlord'), { on: 1, off: 3, now: ['1@landlord', '2@landlord'], wait: '@landlord' });
    s += part(k.ticket(1100, 380, 'Deposit'), { on: 1, off: 3, now: [], cls: 'keep', wait: '@deposit' });
    s += part(arrow('M330,240 V200 a16,16 0 0 1 16,-16 H934 a16,16 0 0 1 16,16 V228', [950, 240], NAVY, { a: 90 }) + text(640, 168, 'Paid at the start', { a: 'middle' }), { on: 2, off: 3, now: ['2@paid'], cls: 'draw', wait: '@paid' });
    s += part(k.dash('M920,600 V606 a10,10 0 0 1 -10,10 H372 a10,10 0 0 1 -10,-10 V602', [362, 588], -90, GREEN) + text(640, 604, 'Must come back', { a: 'middle' }), { on: 2, off: 3, now: ['2@give'], cls: 'keep', wait: '@must' });
    s += w.room({ on: 3, wait: 0 }) + w.table({ on: 3, wait: 0 }) + w.man({ on: 3, now: ['3@lawyer', '4@lawyer', 5, '6@lawyer'], wait: '@lawyer' }) + w.kate({ on: 3, now: ['3@she'], wait: 0 });
    s += w.nKate({ on: 3, now: ['3@she'], wait: 0 }) + w.nMan({ on: 3, off: 6, now: ['3@lawyer', '4@lawyer', 5], wait: '@lawyer' }) + w.says('“When do I get my money back?”', { on: 3, off: 4, now: ['3@when'], wait: '@when' });
    s += part(draw('Building', 850, 470, 1.4, { tone: 'sage' }) + draw('Figure', 1010, 490, F, { flip: 1, top: '#8E7B62', topD: '#746450', hair: '#5B4A3E', skin: '#D2A788', beard: 1 }) + label(1010, 536, 'Landlord'), { on: 3, off: 4, now: ['3@money'], wait: 0 }) + part(k.ticket(1112, 400, 'Deposit'), { on: 3, off: 4, cls: 'keep', wait: 0 });
    s += part(k.cloud(c[0], c[1], 420, 210, w.desk[0] + 60, w.desk[1] - 130), { on: 4, cls: 'keep', wait: 0 });
    s += part(k.hi(810, y1, 270) + text(828, y1 + 8, 'The law') + k.tick(1056, y1), { on: 4, now: ['4@law', '6@knows'], cls: 'keep', wait: '@law' });
    s += part(k.hi(810, y2, 270, 1) + text(828, y2 + 8, 'The case of Kate') + k.xmark(1056, y2), { on: 4, off: 6, now: ['4@nothing'], cls: 'keep', wait: '@nothing' });
    s += part(label(950, 440, 'Now: only a guess'), { on: 5, off: 6, now: [5], wait: '@guess' });
    s += part('<g id="mv2"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net('') + '</g>', { on: 6, now: ['6@model'], cls: 'plain', wait: '@model' }) + w.nMan({ on: 6, now: ['6@lawyer'], wait: '@lawyer' }, 'Model = lawyer', 'model');
    s += part(k.hi(810, y2, 270, 1) + text(828, y2 + 8, 'Papers of PayRiver') + k.xmark(1056, y2), { on: 6, now: ['6@papers'], cls: 'keep', wait: '@never' });
    var t = L(6, '@lawyer', 200), M0 = [950, 500], M1 = [456, 176];
    return { s: s, go: { 6: function (mv) { k.morph('mv2', mv, [[0, M0, .8, 1], [t, M0, .8, 1, E], [t + 900, M1, .13, 1], [t + 1000, M1, .12, 0]]); } } };
  };

  // step 3: two hundred pages, and the documents of PayRiver
  S[3] = function () {
    var s = '', i, pg = '', N = [['@contract', 'Contract'], ['@letters', 'Letters'], ['@photos', 'Photos'], ['@receipts', 'Receipts']], O = { on: 0, off: 4 }, ov = '', fit = '', cl = ['#8DA3C4', '#C9A79C', '#A9BD9F', '#B7A9C8'];
    var o = function (x) { return Object.assign({}, O, x); };
    s += w.room(o()) + w.table(o()) + w.man(o({ now: ['3@lawyer'] })) + w.kate(o({ now: ['1@kate'] })) + w.nKate(o({ now: ['1@kate'] })) + w.nMan(o({ now: ['3@lawyer'] })) + w.pile({ on: 1, off: 4, wait: '@papers' });
    s += part(k.halo(950, 450, 120, 58) + draw('PaperPile', 950, 450, 3.4, { n: 14 }), { on: 1, off: 4, now: ['1@papers', '2@pages', '3@all'], wait: '@papers' });
    N.forEach(function (q, j) { s += part(label([770, 1120, 770, 1120][j], [210, 210, 270, 270][j], q[1]), { on: 2, off: 4, now: ['2' + q[0]], wait: q[0] }); });
    s += part(label(950, 560, '200 pages'), { on: 2, off: 4, now: ['2@two', '3@each'], wait: '@two' }) + part(text(950, 616, 'Each hour costs Kate money', { a: 'middle', c: 'badt' }), { on: 3, off: 4, now: ['3@hour'], cls: 'keep', wait: '@hour' });
    // flat: many documents, one prompt
    for (i = 0; i < 40; i++) pg += k.page(152 + (i % 8) * 54, 232 + Math.floor(i / 8) * 72, .92, cl[Math.floor(i / 5) % 4]);
    s += part(k.win(110, 130, 460, 440, 'Documents of PayRiver', 'data', '#F6EBE7') + pg, { on: 4, now: [], cls: 'keep', wait: '@payriver' }) + part(label(340, 606, 'Rules in many documents'), { on: 4, now: ['4@rules'], wait: '@rules' });
    for (i = 0; i < 28; i++) { var q = k.page(796 + (i % 7) * 52, 232 + Math.floor(i / 7) * 68, .85, cl[Math.floor(i / 5) % 4]); fit += q; }
    for (i = 0; i < 7; i++) ov += k.page(796 + i * 52, 540, .85, '#C07F6E');
    s += part(k.win(760, 130, 390, 360, 'Prompt', 'chat'), { on: 5, now: [], cls: 'keep', wait: '@send' }) + part(arrow('M586,310 H732', [744, 310], NAVY) + text(664, 292, 'All of them', { a: 'middle' }), { on: 5, now: ['5@all'], cls: 'draw', wait: '@all' }) + part(fit, { on: 5, now: ['5@all'], cls: 'keep', wait: '@all+500' });
    s += part(label(664, 366, 'Costs more'), { on: 5, now: ['5@costs'], wait: '@costs' });
    s += part('<path d="M746,490 H1164" stroke="' + k.BAD + '" stroke-width="3" stroke-dasharray="10 7"/>', { on: 6, cls: 'keep', wait: '@limit' }) + part(text(746, 548, 'Size limit', { c: 'badt', a: 'end', s: B }), { on: 6, now: ['6@limit'], cls: 'keep', wait: '@limit' }) + part(ov, { on: 6, now: [], cls: 'keep', wait: '@many' }) + part(label(955, 606, 'Does not fit'), { on: 6, now: ['6@fit'], wait: '@fit' });
    return { s: s };
  };

  // step 4: the pile becomes pages, the pages get tabs, and all go into the folder
  S[4] = function () {
    var s = '', N = w.NAMES, TT = [T.blue, T.plum, T.teal, T.olive, T.brick], X = [700, 875, 1050, 787, 962], Y = [214, 214, 214, 432, 432], PW = 146, PH = 142, i;
    s += w.room({ on: 0 }) + w.table({ on: 0 }) + w.pile({ on: 0, off: 2 }) + w.folder({ on: 5, now: [], wait: '@folder' }) + w.man({ on: 0, now: ['1@lawyer'] }) + w.kate({ on: 0 }) + w.nKate({ on: 0 }) + w.nMan({ on: 0, now: ['1@lawyer'] });
    s += w.aide({ on: 1, now: ['1@assistant', '2@assistant', '6@office'], wait: '@assistant' }) + w.nAide({ on: 1, now: ['1@assistant', '2@assistant', '6@office'], wait: '@assistant' });
    s += part(draw('PaperPile', 950, 430, 3.4, { n: 14 }), { on: 0, off: 2, now: ['1@papers'] });
    for (i = 0; i < 5; i++) {
      s += part('<g id="pg' + i + '">' + '<rect class="ring" x="' + (X[i] - 5) + '" y="' + (Y[i] - 5) + '" width="' + (PW + 10) + '" height="' + (PH + 10) + '" rx="10"/>' + k.sheet(X[i], Y[i], PW, PH, 5) + '</g>', { on: 2, off: 5, now: ['2@single'], cls: 'keep plain', wait: L(2, '@divides', 0) + i * 160 });
      s += part(k.tab(X[i] + 12, Y[i], N[i], TT[i]), { on: 3, off: 5, now: i === 0 ? ['4@rent'] : i === 2 ? ['4@deposit'] : [], cls: 'keep', wait: L(3, '@tab', 0) + i * 180 });
    }
    s += part(label(945, 618, 'Tab = what the page is about'), { on: 3, off: 5, now: ['3@label'], wait: '@label' });
    s += w.big({ on: 5, now: ['5@folder', '5@tabs'], wait: '@folder' }) + part(label(945, 210, 'One tab for each page', null), { on: 5, off: 6, now: ['5@tabs'], wait: '@tabs' });
    s += part(label(945, 210, 'Prepared one time'), { on: 6, now: ['6@one'], wait: '@one' });
    return { s: s, go: { 2: function (mv) { for (var i = 0; i < 5; i++) { var t = L(2, '@divides', 0) + i * 160; k.fly('pg' + i, mv, [[0, [950 - X[i] - PW / 2, 380 - Y[i] - PH / 2], 1], [t, [950 - X[i] - PW / 2, 380 - Y[i] - PH / 2], 1, E], [t + 900, [0, 0], 1]]); } } } };
  };

  // a chunk as a card: its name and its text in two lines
  k.chunk = function (i, x, y, W, o) { o = o || {}; var fs = 'font-size:' + (o.fs || 22) + 'px', nw = k.tw2(TW[i][0] + ': ', o.fs || 22, 700); return '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="74" rx="8"/><rect x="' + x + '" y="' + y + '" width="7" height="74" rx="3" fill="' + TC[i].m + '"/><rect class="ring" x="' + (x - 3) + '" y="' + (y - 3) + '" width="' + (W + 6) + '" height="80" rx="10"/>' + text(x + 22, y + 32, TW[i][0] + ':', { s: fs + ';font-weight:700' }) + text(x + 22 + nw + 6, y + 32, TW[i][1], { s: fs }) + text(x + 22, y + 60, TW[i][2], { s: fs }); };
  // step 5: one document, five chunks
  S[5] = function () {
    var s = '', X = 110, Y = 126, i, j, d = '', W = 300, cx = 610, H = 84;
    s += part(k.paper(X, Y, W, 440, 'Payment rules', '#A06353'), { on: 1, now: [], cls: 'keep', wait: 0 });
    for (i = 0; i < 5; i++) { d = ''; for (j = 0; j < 3; j++) d += 'M' + (X + 30) + ',' + (Y + 86 + i * 70 + j * 17) + ' h' + [240, 214, 150][j] + ' '; s += part('<rect x="' + (X + 18) + '" y="' + (Y + 74 + i * 70) + '" width="' + (W - 36) + '" height="58" rx="6" fill="' + TC[i].t + '"/>', { on: 2, cls: 'keep', wait: L(2, '@passages', 0) + i * 150 }) + part('<path d="' + d + '" stroke="' + '#A7B0C2' + '" stroke-width="4" stroke-linecap="round"/>', { on: 1, cls: 'keep', wait: 0 }); }
    for (i = 1; i < 5; i++) s += part('<path d="M' + (X - 12) + ',' + (Y + 68 + i * 70) + ' H' + (X + W + 12) + '" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="7 6"/>', { on: 2, cls: 'keep', wait: L(2, '@cuts', 0) + i * 150 });
    s += part(k.dev('serve', 505, 210, .9) + label(505, 282, 'Code'), { on: 1, now: ['1@code'], wait: '@code' }) + part(arrow('M436,346 H574', [586, 346], NAVY), { on: 2, now: ['2@cuts'], cls: 'draw', wait: '@cuts' });
    for (i = 0; i < 5; i++) s += part(k.chunk(i, cx, 126 + i * (H + 6), 580), { on: 2, now: i === 2 ? ['3@chunk', '4@refund', '5@five'] : ['5@five'], cls: 'keep', wait: L(2, '@passages', 0) + i * 150 });
    s += part(label(cx + 290, 610, 'Chunk = one page in the folder'), { on: 3, off: 5, now: ['3@chunk'], wait: '@chunk' });
    s += part(label(cx + 290, 610, '5 chunks here, often thousands'), { on: 5, now: ['5@thousands'], wait: '@thousands' });
    return { s: s };
  };

  // step 6: the tab of a chunk is a list of numbers. All numbers are from nomic-embed-text
  S[6] = function () {
    var s = '', V = ['0.088', '0.062', '−0.179', '0.012', '…'], px = 104, py = 176, lx = 1000, i;
    s += part(k.sheet(px, py, 170, 150, 5) + k.tab(px + 14, py, 'Deposit', T.teal), { on: 1, off: 5, cls: 'keep', wait: 0 }) + part(label(px + 85, 366, 'Page and tab'), { on: 1, off: 5, now: ['1@page'], wait: '@page' });
    s += part(k.sheet(360, py, 190, 150, 5) + '<rect class="ring" x="355" y="' + (py - 5) + '" width="200" height="160" rx="10"/><rect x="360" y="' + py + '" width="190" height="7" fill="' + T.teal.m + '"/>', { on: 1, now: ['1@chunk', '3@chunk'], cls: 'keep', wait: '@chunk' }) + part(label(455, 366, 'Refund chunk'), { on: 1, now: ['1@chunk', '3@chunk'], wait: '@chunk' });
    s += part('<path d="M374,' + (py - 2) + ' l5,-32 h70 l5,32" fill="none" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="6 5"/>' + text(414, py - 10, '?', { a: 'middle' }), { on: 1, off: 3, now: ['1@needs'], cls: 'keep', wait: '@needs' });
    s += part(k.paper(lx, 136, 176, 268, 'Numbers', NAVY), { on: 2, cls: 'keep', wait: '@list' }) + part(label(lx + 88, 436, 'List of numbers'), { on: 2, off: 3, now: ['2@list'], wait: '@list' });
    V.forEach(function (v, i) { s += part(k.hi(lx + 12, 222 + i * 38, 152) + '<text class="mono" text-anchor="end" x="' + (lx + 136) + '" y="' + (230 + i * 38) + '">' + v + '</text>', { on: 3, now: ['3@seven', '4@embedding'], cls: 'keep', wait: L(3, '@writes', 0) + i * 160 }); });
    s += w.model(780, 250, .95, 'm6', { on: 3, now: ['3@model'], wait: '@small' }, 'Small model') + part(arrow('M568,250 H664', [676, 250], NAVY), { on: 3, now: ['3@reads'], cls: 'draw', wait: '@reads' }) + part(arrow('M884,250 H974', [986, 250], NAVY), { on: 3, now: ['3@writes'], cls: 'draw', wait: '@writes' });
    s += part(label(lx + 88, 436, '768 numbers'), { on: 3, off: 4, now: ['3@seven'], wait: '@seven' }) + part(label(lx + 88, 436, 'Embedding'), { on: 4, now: [4], wait: '@embedding' });
    // 5: two real texts and their score
    s += part(k.win(104, 466, 700, 142, '') + text(130, 512, 'a fee for paying after the due date') + text(130, 574, 'late payment charge'), { on: 5, off: 6, now: [], cls: 'keep', wait: '@two' });
    s += part('<path d="M540,504 h20 v62 h-20" fill="none" stroke="' + NAVY + '" stroke-width="2.4" stroke-linejoin="round"/>' + label(686, 535, 'Score 0.75'), { on: 5, off: 6, now: ['5@similar'], wait: '@similar' }) + part(k.note(104, 636, 'Real score. A score near 1 means: very close.'), { on: 5, off: 6, cls: 'keep', wait: '@similar' });
    // 6: the store
    var R = [['Late fee', '0.052, 0.009, −0.153, …'], ['Autopay', '0.032, −0.001, −0.179, …'], ['Refunds', '0.088, 0.062, −0.179, …']], y0 = 450;
    s += part(k.win(104, y0, 640, 190, 'Vector database', 'data', '#F6EBE7'), { on: 6, cls: 'keep', wait: '@store' });
    R.forEach(function (q, i) { var y = y0 + 80 + i * 42; s += part(k.hi(116, y, 616) + text(134, y + 8, q[0], { s: B }) + '<text class="mono" x="270" y="' + (y + 8) + '">' + q[1] + '</text>', { on: 6, now: i === 2 ? ['6@numbers'] : [], cls: 'keep', wait: L(6, '@numbers', 0) - 400 + i * 200 }); });
    s += part(arrow('M' + (lx + 88) + ',460 V526 a16,16 0 0 1 -16,16 H772', [758, 542], NAVY, { a: 180 }), { on: 6, now: ['6@goes', '6@store'], cls: 'draw', wait: '@goes' }) + part(label(960, 600, 'Vector = list of numbers'), { on: 7, now: [7], wait: '@vector' });
    return { s: s, go: { 3: function (mv) { k.pulse('m6', mv, [L(3, '@reads'), L(3, '@writes')]); } } };
  };

  // step 7: the assistant looks at the tabs
  S[7] = function () {
    var s = '', a = w.at(46, -8), d = [a[0] - w.aidePos[0], a[1] - w.aidePos[1]], t = L(5, '@assistant', 0);
    s += w.room({ on: 0 }) + w.table({ on: 0 }) + w.folder({ on: 0 }) + w.man({ on: 0, off: 5, now: [] }) + w.man({ on: 5, off: 99, now: ['5@desk'], cls: 'plain' });
    s += part(draw('LawDesk', w.desk[0], w.desk[1], w.F, { who: 0, pages: 1 }), { on: 5, cls: 'keep', wait: '@lays+300' });
    s += w.kate({ on: 0, now: ['1@kate'] }) + w.nKate({ on: 0, now: ['1@kate'] }) + w.nMan({ on: 0, now: ['5@lawyer'] }) + w.says('“When do I get my money back?”', { on: 1, now: ['1@when', '3@money'], wait: '@when' });
    s += w.aide({ on: 0, off: 5, now: ['2@assistant', '4@assistant'] }) + '<g id="w7">' + w.aide({ on: 5, now: ['5@assistant'], cls: 'plain' }, { pose: 'carry', slip: 1, paper: '#5E9698', flip: 1 }) + '</g>' + w.nAide({ on: 0, off: 5, now: ['2@assistant', '4@assistant'] });
    s += w.big({ on: 0, now: ['2@tabs'] }, { 2: { off: 5, now: ['3@deposit', '4@page'] }, 3: { off: 5, now: ['4@report'] } }, 'f7');
    s += part(label(945, 172, 'Money back = deposit'), { on: 3, off: 4, now: ['3@means'], wait: '@means' }) + part(label(945, 172, '2 pages of 200'), { on: 4, off: 5, now: ['4@report'], wait: '@report' }) + part(label(945, 172, 'Desk: question and 2 pages'), { on: 5, now: ['5@desk'], wait: '@desk' });
    return { s: s, go: { 4: function (mv) { k.fly('f72', mv, [[0, [0, 0], 1], [L(4, '@page', 0), [0, 0], 1, E], [L(4, '@page', 0) + 700, [0, -62], 1]]); k.fly('f73', mv, [[0, [0, 0], 1], [L(4, '@report', 0), [0, 0], 1, E], [L(4, '@report', 0) + 700, [0, -62], 1]]); }, 5: function (mv) { ['f72', 'f73'].forEach(function (i) { k.fly(i, false, [[0, [0, -62], 1]]); }); k.fly('w7', mv, [[0, [0, 0], 1], [t, [0, 0], 1, E], [t + 1000, d, 1]]); } } };
  };
})();
