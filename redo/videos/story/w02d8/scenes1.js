/* Steps 2 to 6, 9, 12 and 13: the old name, the guide with the old books (one time), pre-training, old code, the cutoff, the base model, good answers.
   The answers, chances and errors come from real runs of qwen3.5:4b and qwen3.5:9b, and of NumPy 2.5.4. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, draw = k.draw, label = k.label, arrow = k.arrow, text = k.text, w8 = k.town, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, C = k.tokd, BLUE = k.COL.BLUE, OK = k.COL.OK, RED = k.COL.RED;
  var red = function (q) { return '<tspan fill="#FF6B5E">' + q + '</tspan>'; };


  // step 2: the line of the assistant and the failed test
  S[2] = function () {
    k.dir = 'load-report';
    var s = '', X = 232, W = 516, RX = 776, RW = 408, gx = function (i) { return RX + 62 + i * 96; }, gy = function (v) { return 306 - v * 34; }, V = [2, 3, 3, 1];
    var pts = V.map(function (v, i) { return gx(i) + ',' + gy(v); });
    s += t.who('Victor', 146, 470, 1.6, { on: 0, now: [1, '2@he', '3@he'] });
    s += t.win(RX, 112, RW, 262, 'Load of one server', 'serve', { on: 0, now: ['1@servers', '2@server'] }) + part('<path d="M' + (RX + 40) + ',180 V306 H' + (RX + RW - 26) + '" fill="none" stroke="#AEB8CB" stroke-width="2"/>' + text(RX + 24, 350, 'kW, every half hour', { c: 'k' }), KP({ on: 0 }));
    s += part('<path d="M' + gx(0) + ',306 L' + pts.join(' L') + ' V306 Z" fill="' + NAVY + '" fill-opacity=".16"/>' + text(gx(1) + 48, 272, 'Energy', { a: 'middle', s: t.bold }), KP({ on: 2, now: ['2@energy', '4@area'], wait: '@energy' })) + part('<path d="M' + pts.join(' L') + '" fill="none" stroke="' + NAVY + '" stroke-width="3" stroke-linejoin="round"/>' + V.map(function (v, i) { return '<circle cx="' + gx(i) + '" cy="' + gy(v) + '" r="5" fill="' + NAVY + '"/>'; }).join(''), KP({ on: 1, wait: 400 }));
    s += t.term(X, 112, W, 166, 'ollama run qwen3.5:4b', { on: 3, now: ['3@asks'], wait: 0 }) + t.cmd(X + 12, 186, W - 24, '&gt;&gt;&gt; Compute the energy of', { on: 3, now: ['3@line'], wait: 200 }) + t.cmd(X + 12, 222, W - 24, '    one server with NumPy.', { on: 3, now: ['3@line'], wait: 200 });
    s += t.ide(X, 302, W, 112, 'energy.py', { on: 4, now: [], wait: 0 }) + t.src(X + 12, 386, W - 24, 1, 'energy = np.' + C.f('trapz') + '(load_kw, dx=' + C.n('0.5') + ')', { on: 4, now: ['4@trapz'], wait: 0 });
    s += t.term(X, 440, RX + RW - X, 150, 'Terminal', { on: 5, now: [], wait: 0 }) + t.typ('ty2', X + 12, 508, RX + RW - X - 24, '$ uv run pytest', { on: 5, wait: 0 }, 150, 42) + t.cmd(X + 12, 548, RX + RW - X - 24, red('AttributeError: module \'numpy\' has no attribute \'trapz\''), { on: 5, now: ['5@no'], wait: '@no' }, 1);
    s += part(k.note(X, 622, 'Real answer of a small model, and the real error'), KP({ on: 5, wait: '@no' }));
    return k.typed({ s: s, dy: 4 }, 5);
  };

  // step 3: the lock file, the docs, and twenty answers
  S[3] = function () {
    var s = '', X = 96, W = 440, RX = 564, RW = 620, i, j;
    s += t.ide(X, 112, W, 190, 'uv.lock', { on: 0, now: ['1@lock'] }) + ['[[package]]', 'name = ' + C.s('"numpy"'), 'version = ' + C.s('"2.5.4"')].map(function (q, n) { return t.src(X + 12, 194 + n * 38, W - 24, n + 1, q, { on: 0, now: n === 2 ? ['1@says'] : [] }); }).join('');
    s += t.win(RX, 112, RW, 190, 'NumPy docs, version 2.5', 'web', { on: 2, now: ['2@docs'], wait: 0 }) + t.chip(RX + 20, 196, RW - 40, 'numpy.trapezoid(y, x=None, dx=1.0)', { on: 2, now: ['3@trapezoid'], wait: 200 }) + t.txt(RX + 24, 266, 'numpy.trapz', { on: 3, now: ['3@old'], wait: '@old' }) + part(k.xmark(RX + 176, 258) + text(RX + 200, 266, 'removed', { c: 'badt' }), KP({ on: 3, wait: '@old' }));
    ['Small model 1', 'Small model 2'].forEach(function (m, r) { var y = 366 + r * 78; s += t.txt(X, y + 30, m, { on: 4, wait: L(4, '@two', 0) + r * 150 }, B);
      for (i = 0; i < 10; i++) { j = r === 0 && i === 6; s += t.block(272 + i * 92, y, 82, 46, j ? 'new' : 'old', j ? OK[0] : RED[0], j ? OK[1] : RED[1], { on: 4, now: j ? [] : [], wait: L(4, '@ten', 0) + r * 200 + i * 60 }); } });
    s += t.tag('19 of 20 have the old name', 640, 552, { on: 5, now: ['5@nineteen'], wait: '@nineteen' }) + t.tag('How does a model learn?', 640, 606, { on: 6, now: [6], wait: '@how' }) + part(k.note(X, 618, 'Real answers'), KP({ on: 4, wait: '@ten' }));
    return { s: s, dy: 4 };
  };

  // step 4: the guide with the old name
  S[4] = function () {
    var s = '', X = 716, W = 468;
    s += w8.place({ on: 0 }) + w8.guide({ on: 0, now: ['1@guide', '2@she', 3] }) + w8.victor({ on: 0, now: ['1@victor', '1@he'] }) + w8.tag('City guide', -46, -24, 110, { on: 1, now: ['1@guide'], wait: '@guide' }) + w8.tag('Victor', 34, -48, 420, { on: 0, now: ['1@victor'] });
    s += part(k.bubble(444, 286, 'The museum?', 368), { on: 1, off: 2, now: ['1@way'], wait: '@way' }) + part(k.bubble(250, 176, 'Go down Mill Street.', 300), { on: 2, off: 4, now: ['2@go', '3@sure'], wait: '@go' });
    s += t.paper(X, 128, W, 190, 'Her book', '#A08A6A', { on: 2, now: ['2@books', '4@books'], wait: '@books' }) + part(draw('Books', X + 76, 272, 1.7) + text(X + 150, 234, 'To the museum:', { c: 'k' }) + text(X + 150, 274, 'Mill Street', B), KP({ on: 2, wait: '@books' }));
    s += t.txt(X, 382, 'The sign on the street', { on: 3, wait: '@sign' }, B) + k.plate(X, 402, W, 'Bridge Street', { on: 3, now: ['3@sign', '3@bridge'], wait: '@sign' });
    s += t.tag('New name since last year', X + W / 2, 524, { on: 4, now: ['4@changed'], wait: '@changed' }) + t.tag('Her books are older', X + W / 2, 580, { on: 4, now: ['4@older'], wait: '@older' });
    return { s: s };
  };

  // step 5: the new map, and the pairs
  S[5] = function () {
    var s = '', X = 716, W = 468, M = [322, 330], d = [22, 62], rest = function () { k.fly('map5', false, [[0, [0, 0], 1]]); };
    s += w8.place({ on: 0 }) + w8.guide({ on: 0, off: '1@gives', now: [] }) + w8.takes({ on: 1, now: ['1@her', '2@she'], wait: '@gives' }) + w8.victor({ on: 0, off: '1@map', now: ['1@victor'] }, { pose: 'type' }) + w8.victor({ on: 1, now: ['1@he'], wait: '@map' }) + '<g id="map5">' + part(w8.map(M[0], M[1]), KP({ on: 0, now: [] })) + '</g>' + w8.tag('City guide', -46, -24, 110, { on: 0, now: [] }) + w8.tag('Victor', 34, -48, 420, { on: 0, now: [] });
    s += part(k.bubble(444, 286, 'The museum?', 368), { on: 1, off: 2, now: ['1@asks'], wait: '@asks' });
    s += part(k.bubble(250, 176, 'Go down Bridge Street.', 300), { on: 2, off: 3, now: ['2@reads'], wait: '@reads' });
    s += t.paper(X, 112, W, 192, 'New map', '#6E8F6B', { on: 1, now: ['1@map', '2@map'], wait: L(1, '@map', 0) + 500 }) + part('<g fill="none" stroke="#C3CBD9" stroke-width="9" stroke-linecap="round"><path d="M' + (X + 30) + ',196 H' + (X + 430) + '"/><path d="M' + (X + 90) + ',176 V286"/><path d="M' + (X + 350) + ',176 V286"/></g><path d="M' + (X + 30) + ',250 H' + (X + 430) + '" stroke="#8DA3C4" stroke-width="13" stroke-linecap="round"/>', KP({ on: 1, wait: L(1, '@map', 0) + 500 })) + t.block(X + 124, 226, 200, 48, 'Bridge Street', BLUE[0], BLUE[1], { on: 1, wait: L(1, '@map', 0) + 700, now: ['2@name'] });
    [['Her books', 'Training', '@books', '@training', '#F3EEE4', '#C4AC85'], ['The new map', 'Your prompt', '@map', '@prompt', '#E8F0E7', '#7FA487']].forEach(function (r, i) { var y = 340 + i * 80;
      s += t.block(X, y, 200, 60, r[0], r[4], r[5], { on: 3, now: ['3' + r[2]], wait: r[2] }) + t.ar('M' + (X + 210) + ',' + (y + 30) + ' H' + (X + 252), [X + 264, y + 30], { on: 3, wait: r[3] }) + t.block(X + 268, y, 200, 60, r[1], BLUE[0], BLUE[1], { on: 3, now: ['3' + r[3]], wait: r[3] }); });
    s += part(k.tick(X + 12, 540) + text(X + 36, 548, 'The guide keeps the new name'), KP({ on: 4, now: [], wait: '@guide' })) + part(k.xmark(X + 12, 590) + text(X + 36, 598, 'A model forgets it after the chat'), KP({ on: 4, wait: '@forgets' }));
    return { s: s, go: { 0: function () { k.fly('map5', false, [[0, d, 1]]); }, 1: function (mv) { var a = L(1, '@gives', 0); k.fly('map5', mv, [[0, d, 1], [a, d, 1, 'ease-in-out'], [a + 800, [0, 0], 1]]); }, 2: rest, 3: rest, 4: rest } };
  };

  // step 6: one guess of the next token
  S[6] = function () {
    var s = '', X = 96, W = 600, MX = 990, MY = 250;
    [['document', 'Books', '@books'], ['web', 'Web pages', '@web'], ['code', 'Public code', '@public']].forEach(function (q, i) { s += t.block(X + i * 204, 116, 192, 62, q[1], '#fff', '#AEB8CB', { on: i ? 1 : 0, now: ['1' + q[2]], wait: i ? q[2] : 0 }, q[0]); });
    s += k.model(MX, MY, 1.15, 'm5', { on: 0, now: ['1@model', '2@model'] });
    s += t.ide(X, 214, W, 112, 'One line of public code', { on: 2, now: ['2@line'], wait: 0 }) + t.src(X + 12, 298, W - 24, 1, C.k('with') + ' ' + C.f('open') + '(path) ' + C.k('as') + ' ', { on: 2, now: ['2@start'], wait: 0 }) + part('<rect x="' + (X + 304) + '" y="280" width="92" height="36" rx="7" fill="none" stroke="#C9D3E6" stroke-width="2" stroke-dasharray="6 5"/><text x="' + (X + 350) + '" y="304" text-anchor="middle" style="font-size:22px;font-weight:650;fill:#fff">?</text>', KP({ on: 2, off: '3@right', wait: 300 })) + part('<rect x="' + (X + 304) + '" y="280" width="92" height="36" rx="7" fill="#2E5B45" stroke="#8FE3A0" stroke-width="2"/><text x="' + (X + 350) + '" y="304" text-anchor="middle" style="font-size:22px;font-weight:650;fill:#fff">f</text>', KP({ on: 3, wait: '@right' }));
    s += t.ar('M706,270 H866', [878, 270], { on: 2, now: ['2@sees'], wait: '@sees' }) + t.txt(746, 254, 'Read', { on: 2, wait: '@sees' });
    s += t.ar('M' + MX + ',392 V402', [MX, 414], { on: 2, wait: '@guesses' }, NAVY, { a: 90 }) + t.block(MX - 150, 420, 300, 60, 'Its guess: file', RED[0], RED[1], { on: 2, now: ['2@guesses'], wait: '@guesses' });
    s += t.ar('M396,336 V402', [396, 414], { on: 3, wait: '@text#2' }, GREEN, { a: 90 }) + t.block(246, 420, 300, 60, 'The right token: f', OK[0], OK[1], { on: 3, now: ['3@right'], wait: '@text#2' });
    s += t.ar('M556,450 C700,450 760,400 868,318', [878, 310], { on: 4, now: ['4@moves'], wait: '@moves' }, GREEN, { a: -37 }) + t.txt(596, 498, 'a little toward it', { on: 4, wait: '@little' });
    s += t.tag('Parameters: the numbers in the model', X + 210, 554, { on: 5, now: ['5@parameters'], wait: '@parameters' }) + t.tag('Again, for trillions of tokens', 960, 554, { on: 5, now: ['5@trillions'], wait: '@repeats' }) + t.tag('Pre-training', 640, 612, { on: 6, now: [6], wait: '@called' });
    return { s: s, go: { 2: function (mv) { }, 4: function (mv) { }, 5: function (mv) { } } };
  };

  // step 9: two names on one time line, and two chances
  S[9] = function () {
    var s = '', X0 = 270, X1 = 1160, XN = 890;
    s += t.txt(96, 164, 'np.trapz', { on: 0 }, B) + part('<rect x="' + X0 + '" y="138" width="' + (X1 - X0) + '" height="38" rx="8" fill="#A9803F"/>' + text(X0 + 20, 165, 'the old name, in code for many years', { s: 'fill:#fff;font-weight:650' }), KP({ on: 2, now: ['2@old'], wait: '@old' }));
    s += t.txt(96, 224, 'np.trapezoid', { on: 0 }, B) + part('<rect x="' + XN + '" y="198" width="' + (X1 - XN) + '" height="38" rx="8" fill="#5E9698"/>' + text(XN + 20, 225, 'the new name', { s: 'fill:#fff;font-weight:650' }), KP({ on: 2, now: ['2@new'], wait: '@new' }));
    s += part('<path d="M' + X0 + ',258 H' + X1 + '" stroke="#8793AC" stroke-width="2.4"/><path d="M' + XN + ',250 v16" stroke="#8793AC" stroke-width="2.4"/>' + text(XN, 294, 'June 2024', { a: 'middle' }) + text(X1, 294, 'Today', { a: 'end' }), KP({ on: 1, wait: 600 }));
    s += t.tag('Much more old code', 480, 288, { on: 3, now: ['3@much', '3@old'], wait: '@old' });
    s += part('<rect class="sheet" x="96" y="338" width="1088" height="236" rx="12"/>', KP({ on: 4, wait: 0 })) + t.txt(124, 384, 'The model wrote', { on: 4, wait: 0 }) + t.chip(318, 376, 214, 'energy = np.tr', { on: 4, now: ['4@first'], wait: 0 }) + t.txt(562, 384, 'What comes next?', { on: 4, wait: '@chances' }, B);
    s += k.odd(124, 446, 560, 'trapz', 86.6, '87%', { on: 5, now: ['5@old', '6@old'], wait: '@old' }, '#A9803F') + k.odd(124, 510, 560, 'trapezoid', 13.3, '13%', { on: 5, now: ['5@new', '6@new'], wait: '@new' }, '#5E9698');
    s += t.tag('The name in more code wins', 640, 612, { on: 6, now: ['6@wins'], wait: '@wins' }) + part(k.note(1184, 324, 'Real chances of a small model', 'end'), KP({ on: 4, wait: 200 }));
    return { s: s, dy: 2 };
  };

  // step 12: a text that goes on
  S[12] = function () {
    var s = '', X = 440, W = 744;
    s += k.model(246, 222, 1.15, 'm8', { on: 0, now: ['1@model', '5@gave'] }, 'Base model') + t.tag('It continues a text', 246, 390, { on: 2, now: ['2@continues'], wait: '@continues' });
    s += k.duo(X, 112, W, 'Not an assistant yet', 'It only continues a text', { on: 1, off: 3, now: ['1@assistant'], wait: '@not' }, '#8DA3C4', 0, { on: 2, off: 3, wait: '@only' });
    s += t.term(X, 112, W, 326, 'A text without the marks of a chat', { on: 3, now: ['3@without'], wait: 0 }) + t.cmd(X + 12, 188, W - 24, '<tspan fill="#8FC7FF">How do I sort a list in Python?</tspan>', { on: 4, now: [4], wait: 0 });
    ['You can sort a list using the sort() method or the', 'sorted() function. …'].forEach(function (q, i) { s += t.cmd(X + 12, 242 + i * 36, W - 24, q, { on: 5, now: i ? [] : ['5@answer'], wait: L(5, '@gave', 0) + i * 200 }); });
    ['What is the difference between sorting by', 'ascending and …'].forEach(function (q, i) { s += t.cmd(X + 12, 340 + i * 36, W - 24, '<tspan fill="#FFC27A">' + q + '</tspan>', { on: 5, now: i ? [] : ['5@next', '6@that'], wait: L(5, '@next', 0) + i * 200 }); });
    s += t.txt(X + 20, 478, 'It did not stop: it wrote a new question', { on: 5, wait: '@itself' }, { c: 'badt' });
    s += t.win(96, 506, 1088, 118, 'A web page: questions and answers', 'web', { on: 6, now: ['6@web'], wait: '@many' }) + part(['Question', 'Answer', 'Question', 'Answer', 'Question'].map(function (q, i) { return (i % 2 ? '<rect x="' + (120 + i * 208) + '" y="564" width="190" height="42" rx="8" fill="#E3EFE3"/>' : '<rect x="' + (120 + i * 208) + '" y="564" width="190" height="42" rx="8" fill="#DCE5F4"/>') + text(215 + i * 208, 593, q, { a: 'middle' }); }).join(''), KP({ on: 6, now: [], wait: '@lists' }));
    s += part(k.note(96, 470, 'Real text, 1 of 3 tries'), KP({ on: 5, wait: '@gave' }));
    return { s: s, dy: 2, go: { 5: function (mv) { } } };
  };

  // step 13: examples with good answers
  S[13] = function () {
    var s = '', X = 96, W = 560, MX = 940;
    [['How do I sort a list in Python?', 'Use sorted(items).'], ['What does status 404 mean?', 'The server did not find the page.']].forEach(function (q, i) { var y = 116 + i * 116; s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="108" rx="13"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="96" rx="10"/>' + k.icon('chat', X + 32, y + 32) + text(X + 62, y + 40, q[0], B), KP({ on: i ? 1 : 0, now: ['1@questions', '2@pairs'], wait: i ? '@example' : 0 })) + part(k.tick(X + 32, y + 68) + text(X + 62, y + 76, q[1]), KP({ on: 1, now: [], wait: L(1, '@good', 0) + i * 200 })); });
    s += t.tag('People write them', X + W / 2, 366, { on: 1, now: ['1@people', '5@people'], wait: '@answer' });
    s += t.ar('M668,196 H812', [824, 196], { on: 2, now: ['2@trains'], wait: '@trains' }) + t.txt(728, 180, 'Train', { on: 2, wait: '@trains' }) + k.model(MX - 20, 196, .92, 'm9', { on: 0, now: ['2@model', '6@model'] });
    s += [['1. Guess', '@guess'], ['2. Compare', '@compare'], ['3. Move', '@move']].map(function (q, i) { return t.block(1030, 116 + i * 58, 154, 46, q[0], BLUE[0], BLUE[1], { on: 3, now: ['3' + q[1]], wait: q[1] }); }).join('') + t.txt(1184, 316, 'The same step', { on: 3, wait: '@same' }, { a: 'end', s: t.bold });
    s += t.txt(X, 432, 'After it:', { on: 2, wait: '@learns' }, B) + t.block(212, 398, 372, 56, 'How do I sort a list in Python?', BLUE[0], BLUE[1], { on: 2, now: [], wait: '@learns' }) + t.ar('M594,426 H626', [638, 426], { on: 2, wait: '@helpful' }) + t.block(646, 398, 268, 56, 'Use sorted(items).', OK[0], OK[1], { on: 2, now: ['2@helpful'], wait: '@helpful' }) + t.ar('M924,426 H956', [968, 426], { on: 4, wait: '@stop' }) + t.block(976, 398, 208, 56, 'Stop', OK[0], OK[1], { on: 4, now: ['4@stop'], wait: '@stop' });
    s += t.tag('Supervised fine-tuning', 1040, 366, { on: 5, now: ['5@supervised', '5@people'], wait: '@supervised' });
    s += t.txt(X, 522, 'The name of a model:', { on: 7, wait: 0 }) + t.chip(342, 514, 330, 'Llama-3.1-8B-' + '<tspan fill="#8FE3A0">Instruct</tspan>', { on: 7, now: ['7@instruct'], wait: '@name' });
    s += part('<rect class="sheet" x="' + X + '" y="554" width="1088" height="70" rx="12"/>' + text(X + 26, 597, 'For your app', B), KP({ on: 8, wait: 0 })) + part(k.tick(330, 589) + text(354, 597, 'an instruct model'), KP({ on: 8, now: [], wait: '@take' })) + part(k.xmark(660, 589) + text(684, 597, 'a base model'), KP({ on: 8, wait: '@base' }));
    return { s: s, dy: 4, go: { 2: function (mv) { } } };
  };
})();
