/* Steps 2 to 5 and 7: the folder and the grep, the list at the back of a book (one time), what stands for what, the two programs, numbers in place of meaning */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, CLAY = '#C07F6E';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], SAND = ['#F5ECDB', '#CDB88E'];
  var no = function (q) { return '<tspan fill="#F0808A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; }, kw = function (q) { return '<tspan fill="#D08A5E">' + q + '</tspan>'; }, st = function (q) { return '<tspan fill="#7EC699">' + q + '</tspan>'; };
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, SAND: SAND, CLAY: CLAY, no: no, yes: yes, kw: kw, st: st };
  // a vector as a row of small squares: seed gives its pattern. mv: how far it is from the first pattern
  t.vec = function (x, y, n, seed, op, z, c) { z = z || 24; var i, s = '', T = c || ['#E4ECFA', '#C3D5F5', '#9DBBEE', '#7099E0', '#4680DB']; for (i = 0; i < n; i++) s += '<rect x="' + (x + i * (z + 4)) + '" y="' + y + '" width="' + z + '" height="' + z + '" rx="6" fill="' + T[Math.floor(Math.abs(Math.sin((i + 1) * seed) * 997)) % 5] + '"/>'; return part(s, KP(op)); };

  // step 2: the folder, the question, a search for the same words finds nothing
  S[2] = function () {
    k.dir = 'help-bot';
    var s = '', X = 468, W = 716, F = ['autopay.md', 'cutoff-times.md', 'failed-payments.md', 'late-fees.md', 'payment-methods.md', 'scheduled-payments.md', 'security.md'];
    s += w.paper(96, 112, 344, 420, 'rag/docs', '#C9B08F', { on: 0, now: ['2@folder'] }) + F.map(function (f, i) { return part('<rect class="hl" x="108" y="' + (175 + i * 49) + '" width="320" height="42" rx="8"/>' + k.mono(124, 204 + i * 49, f), KP({ on: 1, now: i === 3 ? ['5@page'] : [], wait: L(1, '@builds') + i * 160 })); }).join('') + w.txt(96, 584, '7 short help pages', { on: 2, wait: '@seven' }, B);
    s += w.who('Daniel', 800, 420, 1.9, { on: 0, off: 3, now: ['1@daniel'] });
    s += t.msg(X, 112, ['Can you waive my late fee?'], { on: 3, now: ['3@waive'], wait: '@waive' }) + w.txt(X + 420, 142, 'waive = cancel', { on: 3, wait: '@means' });
    s += w.term(X, 194, W, 156, 'Terminal', { on: 4, now: ['4@searches'], wait: 0 }) + w.typ('ty2', X + 14, 270, W - 28, '$ grep -r "waive my late fee" rag/docs', { on: 4, now: ['4@words'], wait: 0 }, 250, 42) + w.cmd(X + 14, 310, W - 28, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">help-bot</tspan>', { on: 4, now: ['4@nothing'], wait: '@nothing' });
    s += w.paper(X, 376, W, 116, 'late-fees.md', '#7FA487', { on: 5, now: ['5@answer'], wait: '@page' }) + t.txt(X + 26, 470, 'You can ask us to waive one late fee every 12 months.', o(5, '@ask'));
    s += w.block(X, 520, 346, 64, 'Not these words in this order', BAD[0], BAD[1], { on: 6, now: ['6@order'], wait: 0 }) + w.block(X + 370, 520, 346, 64, 'The same meaning', OK[0], OK[1], { on: 6, now: ['6@same', '6@search'], wait: '@meaning' });
    return k.typed({ s: s, dy: 2 }, 6);
  };

  // step 3: Daniel at home, the list at the back of a thick book
  S[3] = function () {
    var R = { x: 352, y: 398, f: 1.45, U: 0, V: 0 }, q = t.at(R, 14, -4), s = '', X = 730, W = 454, row = function (y, a, b, op) { return w.row(X, y, W, a, b, op); };
    s += part(k.draw('LivingRoom', R.x, R.y, R.f, {}), KP({ on: 0 })) + [[{ shut: 1 }, { on: 0, now: ['1@daniel', '2@he'], off: '2@opens+500' }], [{}, { on: 2, now: ['2@opens'], off: '5@old+500', wait: '@opens' }], [{ old: 1 }, { on: 5, now: ['5@old'], wait: '@old' }]].map(function (z) { return k.solid(k.draw('HealthBook', q[0], q[1], R.f * 1.12, Object.assign({ who: k.CAST.Daniel }, z[0])), z[1], k.halo(q[0], q[1], 96, 46)); }).join('');
    s += t.tag('Daniel', 190, 610, o(0, 0, ['1@daniel'])) + t.tag('Health book', 340, 610, o(0, 0, ['1@book'])) + t.tag('600 pages', 506, 610, o(2, '@six', ['2@six'])) + t.tag('A cough', X + 66, 132, o(1, '@cough', ['1@cough']));
    s += w.paper(X, 176, W, 212, 'The list at the back', '#84749B', { on: 2, off: '5@old+400', now: ['2@list', '4@list'], wait: '@list' }) + w.paper(X, 176, W, 212, 'The list of the old edition', CLAY, { on: 5, now: ['5@old'], wait: '@old' }) + row(276, 'back pain', 'page 48', { on: 2, wait: '@list+200' }) + row(322, 'cough', 'page 212', { on: 2, now: ['3@cough'], wait: '@list+400' }) + row(368, 'fever', 'page 240', { on: 2, wait: '@list+600' });
    s += t.ar('M957,400 V426', [957, 438], o(3, '@page', [], 5), NAVY, { a: 90 }) + w.paper(X, 450, W, 118, 'Page 212: Cough', '#5E9698', { on: 3, off: 5, now: ['4@lines'], wait: '@page' }) + part('<path d="M' + (X + 28) + ',532 h380 M' + (X + 28) + ',552 h300" stroke="#D3D8E3" stroke-width="8" stroke-linecap="round"/>', KP({ on: 3, off: 5, wait: '@page' }));
    s += t.ar('M957,400 V426', [957, 438], o(5, '@sent'), CLAY, { a: 90 }) + w.paper(X, 450, W, 118, 'New book, page 212: Burns', CLAY, { on: 5, now: ['5@burns'], wait: '@sent' }) + part('<path d="M' + (X + 28) + ',532 h380 M' + (X + 28) + ',552 h300" stroke="#EBD8D1" stroke-width="8" stroke-linecap="round"/>', KP({ on: 5, wait: '@sent' })) + t.tag('He had a copy of the old list', X + 162, 614, o(5, '@old', ['5@old']));
    return { s: s };
  };

  // step 4: what stands for what
  S[4] = function () {
    var s = '', Q = [['The book', '600 pages', 'The help pages', '7 files', 1, '@book', 1, '@pages', 0, 0], ['The list at the back', 'It finds the same word', 'The index', 'It finds the same meaning', 1, '@list', 1, '@index', 4, 4], ['The maker of the list', 'Works before you need it', 'Ingest', 'Builds the index', 2, '@person', 2, '@ingest', 0, 0], ['Daniel and his finger', 'One look, when he coughs', 'The search', 'One look at each question', 3, '@daniel', 3, '@search', 0, 0]];
    Q.forEach(function (q, i) { var y = 110 + i * 108;
      s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]].concat(q[8] ? ['4@list'] : []), wait: q[5] }, '#A06353', 0, { on: q[4], wait: q[5] }) + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[6], wait: i < 2 ? q[5] : q[7] }) + k.duo(726, y, 420, q[2], q[3], { on: q[6], now: [q[6] + q[7]].concat(q[8] ? ['4@bot'] : []), wait: q[7] }, '#8DA3C4', 0, { on: q[6], wait: q[7] }); });
    s += w.block(150, 556, 996, 66, 'A page changes: somebody must make the list again', SAND[0], SAND[1], { on: 5, now: ['5@again'], wait: '@change' });
    return { s: s, dy: 0 };
  };

  // step 5: two programs, and the index between them
  S[5] = function () {
    var s = '', X = 96, R = 844, W = 340, C = 500, CW = 280;
    s += t.txt(X, 140, 'Before the first question', o(1, '@two', ['2@before']), B) + t.txt(R, 140, 'At each question', o(1, '@moments', ['4@each']), B) + part('<path d="M640,112 V286 M640,440 V500" stroke="#C3CAD8" stroke-width="2.4" stroke-dasharray="3 9" stroke-linecap="round"/>', KP({ on: 1, wait: '@moments' }));
    s += w.block(X, 166, W, 66, 'The help pages', SAND[0], SAND[1], { on: 2, now: ['2@pages', '5@pages'], wait: 0 }) + t.ar('M' + (X + W / 2) + ',242 V300', [X + W / 2, 312], o(2, '@reads'), NAVY, { a: 90 }) + k.duo(X, 324, W, 'Ingest', 'It takes some seconds', { on: 2, now: ['2@ingest'], wait: '@runs' }, '#84749B', 0, { on: 2, wait: '@seconds' });
    s += t.ar('M' + (X + W + 8) + ',371 H480', [492, 371], o(3, '@writes')) + k.duo(C, 324, CW, 'The index', 'A folder on the disk', { on: 3, now: ['3@index', '5@index'], wait: '@index' }, '#7FA487', 0, { on: 3, wait: '@folder' });
    s += w.block(R, 166, W, 66, 'A question', BLUE[0], BLUE[1], { on: 4, now: ['4@question'], wait: 0 }) + t.ar('M' + (R + W / 2) + ',242 V300', [R + W / 2, 312], o(4, '@runs'), NAVY, { a: 90 }) + k.duo(R, 324, W, 'The search', 'It must be fast', { on: 4, now: ['4@search'], wait: '@search' }, '#8DA3C4', 0, { on: 4, wait: '@fast' }) + t.ar('M' + (R - 8) + ',371 H804', [792, 371], o(5, '@opens'), NAVY, { a: 180 });
    s += part('<path d="M1014,430 C1014,560 700,560 480,560 M400,560 C300,560 60,560 60,400 C60,260 60,210 84,200" fill="none" stroke="#C79C8C" stroke-width="2.6" stroke-dasharray="4 9" stroke-linecap="round"/>', KP({ on: 5, wait: '@never' })) + t.no(440, 560, o(5, '@never')) + t.txt(480, 610, 'The search never opens the pages', o(5, '@remember', ['5@remember']), B);
    return { s: s, dy: 2 };
  };

  // step 7: meaning is not a thing for a program, numbers are
  S[7] = function () {
    var s = '', X = 96, W = 1088;
    s += k.duo(X, 112, 532, 'Meaning', 'A program cannot compare it', { on: 1, now: ['1@meaning'], wait: '@program' }, CLAY) + k.duo(652, 112, 532, 'Numbers', 'A program can compare them', { on: 1, now: ['1@numbers'], wait: '@but' }, '#7FA487');
    s += w.block(X, 262, 330, 70, 'late fee', SAND[0], SAND[1], { on: 2, now: ['2@chunk', '3@words'], wait: 0 }) + w.ar('M438,297 H518', [530, 297], { on: 2, wait: '@model' }) + part('<rect class="hl" x="550" y="247" width="100" height="100" rx="26"/>' + k.known('embedding', 600, 297, 84) + text(600, 374, 'Small model', { a: 'middle', s: w.bold }), KP({ on: 2, now: ['2@model', '3@model'], wait: 0 })) + w.ar('M672,297 H716', [728, 297], { on: 2, wait: '@row' });
    s += t.vec(744, 285, 15, 2.7, { on: 2, now: [], wait: '@row' }) + w.txt(744, 262, 'A vector', { on: 2, now: ['2@vector'], wait: '@vector' }, B);
    s += w.chip(744, 350, 440, '0.010  0.005  -0.139  0.009  ...', { on: 3, now: ['3@numbers'], wait: '@gives' }) + w.txt(1184, 400, '768 numbers', { on: 3, wait: '@seven' }, { a: 'end', s: w.bold });
    // all 768 numbers of one vector: one small square is one number
    var g = '', i, TC = ['#E4ECFA', '#C3D5F5', '#9DBBEE', '#7099E0', '#4680DB']; for (i = 0; i < 768; i++) g += '<rect x="' + (X + 28 + (i % 48) * 21.6).toFixed(1) + '" y="' + (466 + Math.floor(i / 48) * 9.4).toFixed(1) + '" width="18" height="7" rx="2" fill="' + TC[Math.floor(Math.abs(Math.sin((i + 1) * 2.7)) * 997) % 5] + '"/>';
    s += part('<rect class="sheet" x="' + X + '" y="424" width="' + W + '" height="204" rx="12"/>' + text(X + 28, 456, 'The full row: one small square is one number', { s: 'font-size:22px' }) + g, KP({ on: 2, off: 4, now: [], wait: '@row' })) + w.txt(X + W - 26, 456, '768 squares', { on: 3, off: 4, now: ['3@numbers'], wait: '@seven' }, { a: 'end', s: w.bold });
    s += part('<rect class="sheet" x="' + X + '" y="424" width="' + W + '" height="188" rx="12"/>', KP({ on: 4, wait: 0 }));
    [['Can you waive my late fee?', 2.7, '@texts', 0], ['Ask us to cancel a fee', 2.7, '@similar', 1], ['Add a bank account', 5.3, '@compares', 2]].forEach(function (q, i) { var y = 470 + i * 58; s += w.txt(X + 26, y, q[0], { on: 4, wait: q[2] }) + t.vec(X + 390, y - 21, 15, q[1], { on: 4, wait: q[2] }); });
    s += part('<rect x="' + (X + 390 + 7 * 28) + '" y="507" width="24" height="24" rx="6" fill="#4680DB"/><rect x="' + (X + 390 + 12 * 28) + '" y="507" width="24" height="24" rx="6" fill="#C3D5F5"/>', KP({ on: 4, wait: '@similar' })) + w.txt(1160, 499, 'similar', { on: 4, wait: '@numbers' }, { a: 'end', s: w.G.s }) + w.txt(1160, 586, 'different', { on: 4, wait: '@compares' }, { a: 'end', s: w.BAD.s });
    s += part(k.small(X, 640, 'The squares are a simple picture of the numbers'), KP({ on: 4, wait: '@similar' })) + part(k.small(1184, 640, 'More: the lesson Embeddings', 'end'), KP({ on: 5, wait: '@lesson' }));
    return { s: s, dy: 0 };
  };
})();
