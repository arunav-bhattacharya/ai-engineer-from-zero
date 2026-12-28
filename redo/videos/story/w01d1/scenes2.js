/* Steps 10 to 17: one week of the job (traces, one change, evals, pull request), when to use a model, six lines, dos and don'ts, the circle. */
(function () {
  var k = KIT, h = k.work, D = k.tokd, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, SAM = k.CAST.Sam, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', OKF = '#E1ECE2', C1 = { top: '#C07F6E', topD: '#A06353', hair: '#4A3A33', long: 1, pants: '#3F4B66', pantsD: '#323D56' }, C2 = { top: '#8DA3C4', topD: '#6E86AB', hair: '#2F2624', cut: 'short', skin: '#A97C5F', skinD: '#946A50', pants: '#4F5668', pantsD: '#3E4556' };
  function lines(x, y, ws) { return ws.map(function (w, i) { return '<path d="M' + x + ',' + (y + i * 20) + ' h' + w + '" stroke="#D3D8E3" stroke-width="6" stroke-linecap="round"/>'; }).join(''); }

  // step 11: the assistant is in use, the trace tool, the groups of notes
  S[11] = function () {
    var s = '', X = 96, w = 326, Z = 450, W = 734, C = [['Chat 21', 'I paid twice'], ['Chat 22', 'Stop autopay'], ['Chat 23', 'Late fee'], ['Chat 24', 'My statement'], ['Chat 25', 'Pay by when?']];
    s += t.fig(SAM, 250, 420, 1.8, { on: 0, off: 3, now: ['1@sam', '2@sam'] }, { pose: 'type' }, 'Sam') + h.phone(472, 118, 350, { on: 1, off: 3, now: ['1@assistant'], wait: '@builds' }, { h: 372, name: 'Support assistant' }) + h.chat(472, 118, 350, [{ me: 1, t: 'How do I stop autopay?', o: { on: 1, off: 3, wait: '@version' } }, { t: 'Turn it off in the app.', o: { on: 1, off: 3, wait: '@assistant' } }]);
    s += t.fig(C1, 960, 400, 1.6, { on: 2, off: 3, now: ['2@customers'], wait: '@customers' }, { pose: 'phone' }) + t.fig(C2, 1076, 400, 1.6, { on: 2, off: 3, now: ['2@customers'], wait: '@customers' }, { pose: 'phone', flip: 1 }) + t.tag('Customers', 1018, 446, { on: 2, off: 3, now: ['2@customers'], wait: '@customers' }) + t.tag('One week, as a sketch', 650, 540, { on: 2, off: 3, now: ['2@week'], wait: '@week' });
    s += h.win(X, 112, w, 408, 'Trace tool', 'trace', { on: 3, now: ['3@tool'], wait: '@opens' });
    C.forEach(function (c, i) { s += part((i === 0 ? '<rect class="hl" x="' + (X + 10) + '" y="' + (170 + i * 64) + '" width="' + (w - 20) + '" height="58" rx="8"/>' : '') + text(X + 26, 206 + i * 64, c[0], B) + text(X + 126, 206 + i * 64, c[1], { c: 'k' }), KP({ on: 3, now: i ? [] : ['5@customer'], wait: L(3, '@trace') + i * 120 })); });
    s += t.note(X + 26, 504, '40 chats', { on: 4, wait: '@forty' });
    s += h.win(Z, 112, W, 408, 'Trace of chat 21', 'message', { on: 3, now: ['3@record'], wait: '@record' });
    [['Question', 'I paid twice. When do I get my money back?', 5, '@paid', 198], ['Search found', 'The part about failed payments', 7, '@found', 286], ['Answer', 'We try the payment again after 3 days.', 6, '@says', 374]].forEach(function (r) { s += t.txt(Z + 26, r[4], r[0], { on: 3, wait: '@record' }, { c: 'k' }) + part('<rect class="hl' + (r[2] === 5 ? '' : ' hbad') + '" x="' + (Z + 14) + '" y="' + (r[4] + 8) + '" width="' + (W - 28) + '" height="42" rx="8"/>' + text(Z + 26, r[4] + 36, r[1], B), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); });
    s += t.no(Z + W - 40, 402, { on: 6, wait: '@wrong' }) + t.no(Z + W - 40, 314, { on: 7, wait: '@wrong' }) + part(text(Z + 26, 470, 'Note: wrong part found', { s: t.bold + ';fill:#8E4F41' }), KP({ on: 7, wait: '@part' }));
    // 4: one note for each mistake; at 8 the same eight notes stand in groups
    s += t.txt(X, 566, 'His notes', { on: 4, off: 8, wait: '@writes' }, B); for (var j = 0; j < 8; j++) s += part('<rect x="' + (X + j * 48) + '" y="584" width="36" height="42" rx="5" fill="#fff" stroke="#8DA3C4" stroke-width="1.6"/><path d="M' + (X + j * 48 + 8) + ',598 h20 M' + (X + j * 48 + 8) + ',606 h20 M' + (X + j * 48 + 8) + ',614 h12" stroke="#8793AC" stroke-width="2" stroke-linecap="round"/>', KP({ on: 4, off: 8, now: ['4@note'], wait: L(4, '@writes', 0) + 150 + j * 160 }));
    s += t.txt(X, 566, 'Notes in groups', { on: 8, wait: 0 }, B) + [['Wrong part found', 4, NAVY], ['Wrong number', 2, CB], ['Too long', 1, CB], ['Made up', 1, CB]].map(function (g, i) { var x = 96 + [0, 330, 620, 860][i], q = '', m; for (m = 0; m < g[1]; m++) q += '<rect x="' + (x + m * 26) + '" y="586" width="22" height="22" rx="5" fill="' + g[2] + '"/>'; return part(q + text(x + g[1] * 26 + 8, 604, g[0], i ? {} : B), KP({ on: 8, now: i ? [] : ['8@largest'], wait: L(8, '@largest') + i * 160 })); }).join('');
    return { s: s, dy: 6 };
  };

  // step 12: one line in the script, and the pieces of the help page
  S[12] = function () {
    var s = '', X = 96, w = 652, Z = 776, W = 408;
    s += h.ide(X, 112, w, 270, 'split_docs.py', { on: 0, now: ['1@script'] });
    [['import re', 0, 0], ['', 0, 0], ['PIECE = r' + D.s('"(?s).{1,100}"') + '  ' + D.c('# 100 characters'), 0, '3@hundred'], ['PIECE = r' + D.s('"(?s)## .+?(?=\\n## |$)"') + '  ' + D.c('# one title'), 5, '5@title'], ['', 0, 0], [D.k('def') + ' ' + D.f('split_docs') + '(text):', 0, 0], ['    ' + D.k('return') + ' re.findall(PIECE, text)', 0, '1@pieces']].forEach(function (l, i) {
      var y = 184 + i * 29; if (i === 2) s += h.src(X + 12, y, w - 24, 3, l[0], { on: 0, off: 5, now: [l[2]], cls: 'code dark plain' }) + h.src(X + 12, y, w - 24, 3, l[0], { on: 5, wait: 0 }, 'del'); else s += h.src(X + 12, y, w - 24, i + 1, l[0], { on: l[1], now: l[2] ? [l[2]] : [], wait: l[2] ? '@' + l[2].split('@')[1] : 0 }, i === 3 ? 'add' : undefined) + (i === 3 ? h.src(X + 12, y, w - 24, 4, '', { on: 0, off: 5, cls: 'code dark plain' }) : '');
    });
    s += h.txt(X, 440, 'How the assistant uses a piece', { on: 2, wait: 0 }, B) + [['Question', 0, 150, '@assistant'], ['Best piece', 190, 170, '@searches'], ['Model', 400, 110, '@model'], ['Answer', 550, 102, '@gets']].map(function (q, i) { var x = X + q[1]; return h.block(x, 466, q[2], 56, q[0], ['#F0EDE6', '#DCE5F4', '#E6E0EE', '#E3EFE3'][i], ['#B8AE9B', '#8DA3C4', '#84749B', '#7FA487'][i], { on: 2, now: ['2' + q[3]], wait: q[3] }) + (i ? t.ar('M' + (x - 34) + ',494 H' + (x - 18), [x - 6, 494], { on: 2, wait: q[3] }) : ''); }).join('');
    s += t.txt(Z, 140, 'The help page about refunds', { on: 3, wait: 0 }, B);
    [['Piece 7', ['... before the due date.', '## Refunds So'], '@one'], ['Piece 8', ['metimes a customer pays', 'the same bill twice. ... We se'], '@middle'], ['Piece 9', ['nd the money back ...', 'up to 5 business days.'], '@rule']].forEach(function (p, i) { var y = 164 + i * 140; s += part('<rect class="hl hbad" x="' + (Z - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="136" rx="13"/><rect class="sheet" x="' + Z + '" y="' + y + '" width="' + W + '" height="124" rx="10"/>' + text(Z + 22, y + 34, p[0], { c: 'k' }) + text(Z + 22, y + 68, p[1][0], B) + text(Z + 22, y + 100, p[1][1], B), KP({ on: 3, off: 6, now: ['4@pieces'], wait: L(3, p[2]) })); });
    s += t.tag('No piece has it all', Z + W / 2, 610, { on: 4, off: 6, now: ['4@no'], wait: '@no' });
    s += part('<rect class="hl" x="' + (Z - 6) + '" y="158" width="' + (W + 12) + '" height="296" rx="13"/><rect class="sheet" x="' + Z + '" y="164" width="' + W + '" height="284" rx="10"/>' + text(Z + 22, 202, 'One piece', { c: 'k' }) + ['## Refunds', 'Sometimes a customer pays', 'the same bill twice. ...', 'We send the money back ...', 'A refund takes up to', '5 business days.'].map(function (q, i) { return text(Z + 22, 240 + i * 34, q, B); }).join('') + k.tick(Z + W - 34, 196), KP({ on: 6, now: ['6@piece'], wait: 0 })) + t.tag('One full topic', Z + W / 2, 500, { on: 6, now: ['6@topic'], wait: '@full' });
    s += t.note(X, 604, 'Example help pages, real cuts', { on: 0 });
    return { s: s };
  };

  // step 13: the two runs
  S[13] = function () {
    k.dir = 'helper';
    var s = '', X = 96, w = 700, Z = 826, W = 358;
    s += h.term(X, 112, w, 418, 'Terminal', { on: 0, now: [] });
    [['$ uv run python run_evals.py 100', 1, '@runs', '4@command'], ['FAIL  I paid twice. When do I get my money back?', 4, '@them', '4@them', 1], ['      We try the payment again after 3 days.', 4, '@them', 0, 1], ['16 pieces   7 of 10 pass', 4, '@seven', '4@seven'], ['', 0, 0], ['$ uv run python run_evals.py new', 5, 0, '5@word'], ['ok    I paid twice. When do I get my money back?', 5, '@answer', '5@money'], ['      A refund takes up to 5 business days.', 5, '@answer'], ['FAIL  Until when does my payment count for today?', 6, '@fails', '6@fails', 1], ['7 pieces    9 of 10 pass', 5, '@nine', '5@nine']].forEach(function (l, i) { if (!i) s += h.typ('ty13', X + 12, 178, w - 24, l[0], { on: 1, now: [l[3]], wait: 0 }, L(1, '@runs', -900), 43); else if (l[0]) s += h.cmd(X + 12, 178 + i * 36, w - 24, l[0], { on: l[1], now: l[3] ? [l[3]] : [], wait: l[2] }, l[4]); });
    // the word at the end of each command says which pieces it uses
    [['Old pieces', 178, { on: 4, now: ['4@old'], wait: '@old' }, { on: 4, now: ['4@one'], wait: '@one' }], ['New pieces', 358, { on: 5, now: ['5@new#2'], wait: '@new#2' }, { on: 5, now: ['5@new'], wait: '@new' }]].forEach(function (q) { s += part('<rect class="own" x="559" y="' + (q[1] - 16) + '" width="46" height="32" rx="7" fill="none" stroke="#76A7F0" stroke-width="3"/>', KP(q[3])) + t.ltag(q[0], 622, q[1], q[2]); });
    s += t.fig(SAM, 1004, 250, 1.5, { on: 0, off: 2, now: ['1@sam', '1@he'] }, { pose: 'type', flip: 1 }, 'Sam');
    s += h.paper(Z, 112, W, 276, 'One eval of ten', '#5E9698', { on: 2, now: ['2@ten'], wait: '@ten' }) + t.txt(Z + 24, 210, 'Question', { on: 2, wait: '@questions' }, { c: 'k' }) + t.txt(Z + 24, 242, 'I paid twice. When do I', { on: 2, wait: '@questions' }, B) + t.txt(Z + 24, 274, 'get my money back?', { on: 2, wait: '@questions' }, B) + t.txt(Z + 24, 322, 'Correct fact', { on: 2, wait: '@correct' }, { c: 'k' }) + part('<rect class="hl" x="' + (Z + 14) + '" y="330" width="' + (W - 28) + '" height="42" rx="8"/>' + text(Z + 24, 358, '5 business days', B), KP({ on: 3, now: ['3@five'], wait: '@fact' }));
    [['Old pieces', 7, 4, '@seven', CB, 440], ['New pieces', 9, 5, '@nine', GREEN, 506]].forEach(function (r) { var q = '', m; for (m = 0; m < 10; m++) q += '<rect x="' + (Z + 136 + m * 17) + '" y="' + (r[5] - 12) + '" width="14" height="24" rx="4" fill="' + (m < r[1] ? r[4] : '#E6D3CC') + '"/>'; s += part(text(Z, r[5] + 8, r[0]) + q + text(Z + W, r[5] + 8, r[1] + '/10', { a: 'end', s: t.bold }), KP({ on: r[2], wait: r[3] })); });
    s += t.tag('Better', 846, 580, { on: 5, now: ['5@right'], wait: '@right' }) + t.tag('For later: one question', 1050, 580, { on: 6, now: ['6@later'], wait: '@writes' }) + t.note(X, 588, 'Real runs, output shortened: qwen3.5:4b on a laptop', { on: 4, wait: '@old' });
    return k.typed({ s: s }, 6);
  };

  // step 14: the pull request, then few customers, then all
  S[14] = function () {
    var s = '', X = 96, w = 620, Z = 760, i, st = { on: 7 };
    s += h.pr(X, 106, w, 382, 'Cut the help pages at titles', 52, { on: 0, now: ['1@pull'] }).replace('>Open<', '><') + part(text(X + w - 81, 106 + 35, 'Open', { s: 'font-size:20px;fill:#fff;font-weight:600' }), KP({ on: 0, off: 4, now: [] }));
    [['Change', 'split_docs.py, one line', '@change', 206], ['Reason', 'Wrong answers about refunds', '@reason', 254], ['Evals before', '7 of 10', '@two', 302], ['Evals now', '9 of 10', '@results', 350]].forEach(function (r) { s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (r[3] - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(X + 26, r[3], r[0], { c: 'k' }) + text(X + 190, r[3], r[1], B), KP({ on: 2, now: ['2' + r[2]], wait: r[2] })); });
    s += part('<path class="rule" d="M' + (X + 24) + ',386 h' + (w - 48) + '"/>', KP({ on: 3, wait: 0 })) + h.approved(X + 26, 438, 'A teammate approved these changes', { on: 3, wait: '@approves' });
    s += part('<rect x="' + (X + w - 124) + '" y="' + (106 + 6) + '" width="118" height="44" fill="#fff"/><rect x="' + (X + w - 132) + '" y="' + (106 + 12) + '" width="122" height="32" rx="16" fill="#8250DF"/>' + k.real.pull(X + w - 112, 106 + 28, '#fff') + '<text x="' + (X + w - 97) + '" y="' + (106 + 35) + '" style="font-size:20px;fill:#fff;font-weight:600">Merged</text>', KP({ on: 4, now: [], wait: 0 }));
    s += t.txt(Z, 140, 'Who gets the new version', { on: 4, wait: 0 }, B);
    for (i = 0; i < 40; i++) { var x = Z + (i % 10) * 42, y = 166 + Math.floor(i / 10) * 38, p = function (c) { return '<circle cx="' + (x + 13) + '" cy="' + (y + 8) + '" r="6.5" fill="' + c + '"/><path d="M' + (x + 2) + ',' + (y + 28) + ' a11,11 0 0 1 22,0 Z" fill="' + c + '"/>'; }; s += part(p('#CBD3E1'), KP({ on: 4, wait: 0 })) + part(p(GREEN), KP(i < 4 ? { on: 4, wait: '@few' } : { on: 6, wait: L(6, '@all') + i * 20 })); }
    s += part(text(Z, 366, 'Traces', B) + text(Z + 134, 366, 'fewer wrong answers?'), KP({ on: 5, now: ['5@traces'], wait: '@traces' })) + part(text(Z, 410, 'Cost', B) + text(Z + 134, 410, 'the same as before?'), KP({ on: 5, now: ['5@cost'], wait: '@cost' })) + t.ok(Z + 408, 358, { on: 6, wait: '@good' }) + t.ok(Z + 408, 402, { on: 6, wait: L(6, '@good') + 200 }) + t.ltag('A few first', Z, 462, { on: 4, off: 6, now: ['4@few'], wait: '@few' }) + t.ltag('All customers', Z, 462, { on: 6, now: ['6@customers'], wait: '@all' });
    [['Read', '@read'], ['Change one thing', '@change'], ['Test', '@test'], ['Watch', '@watch']].forEach(function (q, j) { var x = X + j * 280; s += h.block(x, 536, 248, 62, q[0], '#EAF0FA', '#8DA3C4', { on: 7, now: ['7' + q[1]], wait: q[1] }) + (j ? t.ar('M' + (x - 26) + ',567 H' + (x - 16), [x - 6, 567], { on: 7, wait: q[1] }) : ''); });
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 326, W = 410, Z = 760, V = 424;
    s += t.fig(SAM, 180, 500, 1.6, { on: 0, now: ['2@sam'] }, {}, 'Sam') + t.tag('Always a model?', 196, 176, { on: 1, off: 2, now: ['1@model'], wait: '@model' }) + t.tag('Is it needed?', 196, 176, { on: 2, now: ['2@needs'], wait: '@asks' });
    s += t.paper(X, 118, W, 410, 'Payment amount', OL, { on: 0, now: ['3@amount'] }) + [['Bill', '80.00'], ['Fee', '4.20'], ['Amount', '84.20']].map(function (q, i) { return t.row(X, 218 + i * 48, W, q[0], q[1], { on: 3, now: i === 2 ? ['3@same'] : [], wait: L(3, '@payment') + i * 150 }); }).join('') + part('<path class="rule" d="M' + (X + 24) + ',282 h362"/>', KP({ on: 3, wait: '@payment' }));
    s += t.txt(X + 26, 384, 'The same result every time', { on: 3, wait: '@every' }) + part(k.icon('source', X + 42, 446, 1.2) + text(X + 72, 454, 'Plain code computes it', B), KP({ on: 3, wait: '@plain' })) + t.note(X + 26, 506, 'Example numbers', { on: 3, wait: '@payment' });
    s += t.paper(Z, 118, V, 410, 'Messages of customers', '#C07F6E', { on: 0, now: ['4@customers'] });
    s += k.llm(X + W / 2, 330, .98, 'n14a', { on: 1, off: 3, now: ['1@model'], wait: '@model' }, 0) + k.llm(Z + V / 2, 330, .98, 'n14b', { on: 1, off: 4, now: ['1@model'], wait: L(1, '@model') + 200 }, 0);
    s += part(k.msg(Z + 22, 200, ['my autopay didnt go thru??']).s, KP({ on: 5, wait: '@autopay' })) + part(k.msg(Z + 22, 266, ['Automatic payment failed']).s, KP({ on: 5, wait: '@another' }));
    s += t.ar('M' + (Z + 190) + ',322 V352', [Z + 190, 364], { on: 6, wait: '@catches' }, NAVY, { a: 90 }) + k.llm(Z + 100, 440, .74, 'n14', { on: 6, now: ['6@model'], wait: '@model' }, 0) + t.txt(Z + 186, 430, 'One problem:', { on: 6, wait: '@helps' }) + t.txt(Z + 186, 462, 'failed payment', { on: 6, wait: '@helps' }, B);
    s += t.tag('Plain code', X + W / 2, 590, { on: 3, now: ['3@code'], wait: '@code' }) + t.tag('No simple rule catches all', Z + V / 2 - 0, 590, { on: 6, now: ['6@rule'], wait: '@rule' });
    return { s: s };
  };

  // step 16: six lines
  S[16] = function () {
    var d = k.dn, X = 96, R = [['User', 'A signed-in customer', 3, '@user', 3, '@user'], ['Allowed action', 'Prepare one payment. The user must approve it', 3, '@second', 4, '@prepare'], ['Work today', 'A support agent does it by hand', 5, '@third', 5, '@people'], ['Cost limit', 'Less than $0.01 for each answer', 6, '@cost', 6, '@cost'], ['Worst error', 'A payment with no approval: 0 allowed', 6, '@worst', 6, '@error'], ['When it stops', 'No source, or a dispute: ask a person', 6, '@asks', 6, '@asks']];
    var s = d.table(X, 112, 790, [X + 28, X + 226], ['Line', 'For the payment helper'], R.map(function (r, i) { return [[r[0], 2, '@six+' + i * 160, B], [r[1], r[4], r[5]]]; }), { h: 64, first: 1 });
    s += t.fig(SAM, 1040, 300, 1.7, { on: 0, now: ['2@sam', '2@he'] }, { pose: 'type', flip: 1 }, 'Sam') + t.tag('First six lines', 1040, 400, { on: 2, off: 7, now: ['2@six'], wait: '@six' }) + t.tag('Each line: a test', 1040, 400, { on: 7, now: ['7@test'], wait: '@test' });
    s += t.card(916, 440, 268, ['"cheap"', 'no test'], { on: 8, now: ['8@cheap'], wait: '@cheap' }, RED) + t.no(1150, 470, { on: 8, wait: '@cheap' }) + t.card(916, 552, 268, ['"less than $0.01"', 'a test'], { on: 8, now: ['8@less'], wait: '@less' }, GREEN) + t.ok(1150, 616, { on: 8, wait: '@less' });
    return { s: s };
  };

  // step 17: dos and don'ts
  S[17] = function () {
    return { s: k.dn.dos([['Read real chats first', 'They show you what to repair', 2, '@read', '@show'], ['Change one thing at a time', 'So you know what helped', 3, '@change', '@know'], ['Run your evals after each change', 'A repair can break a different answer', 4, '@run', '@repair']],
      [['Start with the training of models', 'Very few of these jobs need it', 6, '@start', '@few'], ['Use a model for a simple rule', 'Plain code is exact each time', 7, '@use', '@simple'], ['Trust a demo', 'Reliable behavior takes months', 8, '@trust', '@reliable']]) };
  };

  // step 18: the circle, and the thing to do
  S[18] = function () {
    var s = '', d = k.dn, Y = 196, v = k.studio, P = { x: 172, y: 190, rx: -10, ry: -15 }, PART = [['Your rules', -64], ['Tests', 64], ['Cost limit', 101]], none = { x: 0, y: 0, o: 0 };
    s += v.scene(k.prod3('g8m', 150, 88) + PART.map(function (q, i) { return k.slab3('g8p' + i, q[0], 160); }).join(''), { on: 1, wait: 0 }, 'g8c', [2600, '14% 28%']) + t.ar('M270,' + Y + ' H322', [334, Y], { on: 2, wait: '@builds' }) + h.win(350, 122, 290, 150, 'Support assistant', 'message', { on: 0, now: ['2@product', '6@circle'] }) + part(k.msg(368, 194, ['Due on the 5th.'], { fill: OKF }).s, KP({ on: 0 }));
    s += t.ar('M656,' + Y + ' H770', [782, Y], { on: 3, wait: '@use' }) + t.fig(C1, 836, 224, 1.4, { on: 3, now: ['3@customers'], wait: '@customers' }, { pose: 'phone' }) + t.fig(C2, 926, 224, 1.4, { on: 3, now: ['3@customers'], wait: '@customers' }, { pose: 'phone', flip: 1 }) + t.tag('Customers', 881, 270, { on: 3, now: ['3@customers'], wait: '@customers' });
    s += t.ar('M984,' + Y + ' C1090,' + Y + ' 1080,250 1080,316', [1080, 330], { on: 3, wait: '@leaves' }, NAVY, { a: 90 }) + d.duo(976, 344, 208, 'Traces', 'each chat', { on: 3, now: ['3@trace', '4@traces'], wait: '@trace' }, '#8DA3C4');
    s += t.ar('M964,391 H904', [892, 391], { on: 4, wait: '@change' }, NAVY, { a: 180 }) + d.duo(636, 344, 244, 'One change', 'largest group first', { on: 4, now: ['4@change'], wait: '@change' }, '#B98D5E') + t.ar('M624,391 H584', [572, 391], { on: 5, wait: '@evals' }, NAVY, { a: 180 }) + d.duo(350, 344, 210, 'Evals', '9 of 10 pass', { on: 5, now: ['5@evals'], wait: '@evals' }, '#5E9698') + t.ar('M455,332 V300', [455, 286], { on: 5, wait: '@goes' }, GREEN, { a: -90 }) + t.tag('Again and again', 200, 400, { on: 6, now: ['6@again'], wait: '@again' });
    s += h.paper(96, 476, 1088, 156, 'Your turn', NAVY, { on: 7, now: [], wait: 0 });
    [['1', 'One feature with a model', 'that you want to build', 7, '@feature', '@build'], ['2', 'Write its six lines', 'user, action, today, limits', 8, '@write', '@six'], ['3', 'A number in each limit', '', 8, '@number']].forEach(function (r, i) { var x = [128, 470, 870][i]; s += d.num(x + 6, 568, r[0], { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + t.txt(x + 34, 576, r[1], { on: r[3], wait: r[4] }, B) + (r[2] ? t.txt(x + 34, 610, r[2], { on: r[3], wait: r[5] }, { c: 'k' }) : ''); });
    function rest(n) { v.move('g8m', false, [[0, n ? P : none]]); PART.forEach(function (q, i) { v.move('g8p' + i, false, [[0, n >= 2 ? v.on(P, { x: 0, y: q[1] }) : none]]); }); }
    var go = { 0: function () { rest(0); }, 1: function (mv) { rest(1); v.move('g8m', mv, v.drop(P, 200, 640, 80)); }, 2: function (mv) { rest(2); if (mv) PART.forEach(function (q, i) { v.move('g8p' + i, true, k.lock3(P, q[1], Math.max(0, L(2, '@builds') - 200) + i * 260)); }); } };
    [3, 4, 5, 6, 7, 8].forEach(function (n) { go[n] = function () { rest(n); }; });
    return { s: s, go: go };
  };
})();
