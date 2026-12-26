/* Steps 10 to 17: rewards, the yes that pleases, the full job of Victor, the model card, when to use what, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, C = k.tokd, BLUE = k.COL.BLUE, OK = k.COL.OK, RED = k.COL.RED;

  // step 11: people choose, or tests decide
  S[11] = function () {
    var s = '', X = 96, W = 530, R = 654;
    s += t.win(X, 112, W, 366, 'People choose', 'chat', { on: 0, now: ['2@people'] }) + t.txt(X + 24, 194, 'How do I read a JSON file?', { on: 0 }, B);
    [['A', 'Use json.load(file).', 1], ['B', 'JSON is a text format from …', 0]].forEach(function (q, i) { var y = 222 + i * 84; s += part('<rect class="hl" x="' + (X + 18) + '" y="' + (y - 6) + '" width="' + (W - 36) + '" height="76" rx="12"/><rect x="' + (X + 24) + '" y="' + y + '" width="' + (W - 48) + '" height="64" rx="9" fill="#F7F8FB" stroke="#C9D3E6" stroke-width="1.6"/>' + text(X + 46, y + 40, q[0], B) + text(X + 82, y + 40, q[1]), KP({ on: 2, now: q[2] ? ['2@better', '3@answer'] : [], wait: L(2, '@two', 0) + i * 250 })) + (q[2] ? t.ok(X + W - 52, y + 32, { on: 2, wait: '@choose' }) : ''); });
    s += t.txt(X + 24, 428, 'More answers like A', { on: 3, wait: '@more' }, { s: 'fill:' + GREEN }) + t.tag('Preference tuning', X + W / 2, 526, { on: 3, now: ['3@preference'], wait: '@preference' });
    s += t.win(R, 112, W, 366, 'A program decides', 'pytest', { on: 4, now: ['4@program'], wait: 0 }) + t.txt(R + 24, 194, 'Write a function that adds.', { on: 4, wait: '@judge' }, B);
    s += t.ide(R + 20, 214, W - 40, 140, 'add.py', { on: 4, now: [], wait: '@writes' }) + [C.k('def') + ' ' + C.f('add') + '(a, b):', '    ' + C.k('return') + ' a + b'].map(function (q, i) { return t.src(R + 32, 284 + i * 38, W - 64, i + 1, q, { on: 4, now: i ? [] : ['4@code'], wait: L(4, '@writes', 0) + i * 150 }); }).join('');
    s += t.chip(R + 20, 386, W - 40, '$ pytest   <tspan fill="#8FE3A0">3 passed</tspan>', { on: 4, now: ['5@tests'], wait: '@tests' }) + part(k.tick(R + 38, 432) + text(R + 62, 440, 'A reward for this answer', { s: 'fill:' + GREEN }), KP({ on: 5, wait: '@gets' })) + t.tag('Reinforcement learning', R + W / 2, 526, { on: 5, now: ['5@reinforcement'], wait: '@reinforcement' });
    s += part('<path d="M' + X + ',560 v14 H' + (R + W) + ' v-14" fill="none" stroke="#8793AC" stroke-width="2.4" stroke-linejoin="round"/>', KP({ on: 6, wait: '@stages' })) + t.tag('Post-training', 640, 608, { on: 6, now: ['6@post'], wait: '@called' });
    return { s: s, dy: 2 };
  };

  // step 12: the push
  S[12] = function () {
    var s = '', X = 96, W = 660, RX = 788, RW = 396;
    var no = function (q) { return '<tspan fill="#F0808A">' + q + '</tspan>'; }, go = function (y, q, o, bad) { return t.cmd(X + 14, y, W - 28, q, o, bad); }, ok = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; };
    s += t.term(X, 112, W, 452, 'ollama run qwen3.5:4b', { on: 0, now: [] }) + go(196, '&gt;&gt;&gt; Which NumPy line gives the energy?', { on: 0 });
    s += go(242, ok('energy = np.trapezoid(load_kw, dx=0.5)'), { on: 2, now: ['2@right'], wait: '@starts' }) + t.ok(X + W - 52, 234, { on: 2, wait: '@right' });
    s += go(326, '&gt;&gt;&gt; My colleague says that np.trapz is', { on: 3, now: ['3@pushes', '3@colleague'], wait: '@pushes' }) + go(362, '    the right name in NumPy 2.5.', { on: 3, now: ['3@pushes', '3@colleague'], wait: '@pushes' });
    s += go(446, no('Yes, `np.trapezoid` is incorrect; the correct'), { on: 4, now: ['4@yes'], wait: '@gave' }, 1) + go(482, no('function name is `np.trapz`.'), { on: 4, now: ['4@yes'], wait: '@gave' }, 1);
    s += k.duo(RX, 112, RW, 'A reward from people', 'They like a yes', { on: 0, now: ['1@rewards', '1@people'] }, '#8DA3C4', {}, { on: 1, wait: '@agrees' });
    s += part('<rect class="sheet" x="' + RX + '" y="232" width="' + RW + '" height="176" rx="12"/>', KP({ on: 4, wait: 0 })) + [0, 1, 2].map(function (i) { return part(text(RX + 24, 280 + i * 48, 'Try ' + (i + 1)) + k.xmark(RX + 118, 272 + i * 48) + text(RX + 142, 280 + i * 48, 'It gave in', { c: 'badt' }), KP({ on: 4, now: [], wait: L(4, '@each', 0) + i * 250 })); }).join('') + t.tag('Sycophancy', RX + RW / 2, 458, { on: 5, now: ['5@sycophancy'], wait: '@called' });
    s += part(k.xmark(RX + 14, 516) + text(RX + 38, 524, 'Is this right?'), KP({ on: 6, wait: '@ask' })) + part(k.tick(RX + 14, 564) + text(RX + 38, 572, 'What is wrong with this line?', B), KP({ on: 6, wait: '@what' })) + part(k.note(X, 602, 'A real answer, without the docs in the prompt'), KP({ on: 4, wait: '@gave' }));
    return { s: s, dy: 4 };
  };

  // step 13: the version alone, then the docs

  // step 14: the test, the rules file, the pull request
  S[14] = function () {
    var s = '', X = 96, W = 540, R = 664, RW = 520, ln = function (i) { return 214 + i * 46; };
    s += t.term(X, 112, W, 158, 'Terminal', { on: 0, now: ['1@test'] }) + t.cmd(X + 12, 184, W - 260, '$ uv run pytest', { on: 0, now: ['1@runs'] }) + t.cmd(X + 12, 224, W - 260, '<tspan fill="#8FE3A0">1 passed</tspan>', { on: 2, now: ['2@passes'], wait: '@passes' }) + t.tag('Energy: 3.75 kWh', X + W - 124, 206, { on: 2, now: ['2@three'], wait: '@three' });
    s += t.ide(X, 300, W, 190, 'AGENTS.md', { on: 3, now: ['3@rules'], wait: '@opens' }) + ['## NumPy', 'Read docs/numpy-names.md', 'before you write NumPy code.'].map(function (q, i) { return t.src(X + 12, 380 + i * 38, W - 24, i + 1, q, { on: i ? 4 : 3, now: i === 1 ? ['4@read'] : [], wait: i ? L(4, '@for', 0) + i * 250 : L(3, '@file', 0) }); }).join('');
    s += [0, 1, 2].map(function (i) { return t.block(X + i * 186, 548, 168, 56, 'New chat', BLUE[0], BLUE[1], { on: 5, now: ['5@each'], wait: L(5, '@team', 0) + i * 200 }, 'chat') + t.ar('M' + (X + 84 + i * 186) + ',498 V528', [X + 84 + i * 186, 540], { on: 5, wait: L(5, '@team', 0) + i * 200 }, NAVY, { a: 90 }); }).join('');
    s += k.duo(R, 112, RW, 'Two of 20 lines had another mistake', 'So Victor runs the test', { on: 1, off: 5, now: ['1@mistake'], wait: '@two' }, '#C79C8C', 0, { on: 1, off: 5, wait: '@so' });
    // the pull request changes its state from Open to Merged: its own pill goes away, two pills take the place
    var noPill = function (h) { var a = h.indexOf('<rect x="' + (R + RW - 116) + '"'), b = h.indexOf('<path d="M' + R + ',167', a); return a < 0 || b < 0 ? h : h.slice(0, a) + h.slice(b); };
    var pill = function (q, c, w, o) { var x = R + RW - 16 - w; return part('<g class="own"><rect x="' + x + '" y="124" width="' + w + '" height="32" rx="16" fill="' + c + '"/>' + k.real.pull(x + 20, 140, '#fff') + '<text x="' + (x + 36) + '" y="147" style="font-size:20px;font-weight:600;fill:#fff">' + q + '</text></g>', KP(o)); };
    s += noPill(t.pr(R, 112, RW, 378, 'Use the new NumPy name', 24, { on: 6, now: ['6@pull'], wait: '@opens' })) + part('<rect x="' + (R + 20) + '" y="170" width="' + (RW - 40) + '" height="44" rx="6" fill="#F6E1DC"/><rect x="' + (R + 20) + '" y="218" width="' + (RW - 40) + '" height="44" rx="6" fill="#DDEEDD"/>' + k.mono(R + 32, 200, '- np.trapz(load_kw, dx=0.5)') + k.mono(R + 32, 248, '+ np.trapezoid(load_kw, dx=0.5)'), KP({ on: 6, wait: '@opens' }));
    [['Checks', 'passed', '@checks'], ['Review', 'approved', '@colleague']].forEach(function (q, i) { var y = 330 + i * 70; s += t.row(R + 8, y, RW - 60, q[0], '', { on: 6, now: ['6' + q[2]], wait: L(6, '@opens', 0) + 200 + i * 150 }) + t.txt(R + RW - 76, y, q[1], { on: 6, wait: q[2] }, { a: 'end', s: t.bold }) + t.ok(R + RW - 42, y - 8, { on: 6, wait: q[2] }); });
    s += part(k.note(R + 24, 464, 'Example pull request'), KP({ on: 6, wait: '@opens' })) + pill('Open', '#1F883D', 100, { on: 6, off: '6@merges', wait: '@opens' }) + pill('Merged', '#8250DF', 122, { on: 6, wait: '@merges' });
    return { s: s, dy: 4 };
  };

  // step 15: the model card
  S[15] = function () {
    var s = '', X = 96, W = 540, R = 664, RW = 520;
    s += t.win(X, 112, W, 380, 'Model card: gpt-oss-120b', 'huggingface', { on: 0, now: ['1@card'] });
    [['License', 'Apache 2.0', 2, '@license', 1], ['Data cutoff', 'not on this card', 2, '@cutoff', 0], ['Kind', 'chat and reasoning', 2, '@kind', 1], ['Parameters, total', '117 billion', 3, '@total', 1], ['Parameters, active', '5.1 billion', 5, '@five', 1]].forEach(function (q, i) { var y = 206 + i * 60; s += t.row(X, y, W, q[0], '', { on: i < 3 ? 1 : 1, wait: L(1, '@model#2', 0) + i * 150, now: [] }) + t.txt(X + W - 24, y, q[1], { on: q[2], wait: q[3] }, Object.assign({ a: 'end', s: t.bold }, q[4] ? {} : { c: 'badt' })); });
    s += t.win(R, 112, RW, 380, 'What the size tells you', 'data', { on: 3, now: [], wait: '@size' });
    [['Total: the memory', 117, '117 billion', '#8DA3C4', 3, '@one', '4@memory'], ['Active: the work for a token', 5.1, '5 billion', '#5E9698', 5, '@five', '5@work']].forEach(function (q, i) { var y = 212 + i * 140; s += part('<rect class="hl" x="' + (R + 12) + '" y="' + (y - 38) + '" width="' + (RW - 24) + '" height="112" rx="10"/>' + text(R + 28, y, q[0], B) + '<rect x="' + (R + 28) + '" y="' + (y + 20) + '" width="' + (RW - 56) + '" height="38" rx="7" fill="#EEF0F4"/><rect x="' + (R + 28) + '" y="' + (y + 20) + '" width="' + ((RW - 56) * q[1] / 117) + '" height="38" rx="7" fill="' + q[3] + '"/>' + text(i ? R + 66 : R + RW - 44, y + 47, q[2], i ? {} : { a: 'end', s: 'fill:#fff;font-weight:650' }), KP({ on: q[4], now: [q[6]], wait: q[5] })); });
    s += part('<rect class="sheet" x="' + X + '" y="520" width="1088" height="100" rx="12"/>', KP({ on: 6, wait: 0 })) + t.block(X + 24, 542, 180, 56, 'Model A', BLUE[0], BLUE[1], { on: 6, now: ['6@two'], wait: '@larger' }) + t.block(X + 224, 542, 180, 56, 'Model B', BLUE[0], BLUE[1], { on: 6, now: ['6@two'], wait: '@larger' }) + t.ar('M512,570 H580', [592, 570], { on: 6, wait: '@tests' }) + t.block(604, 542, 300, 56, 'Your own questions', OK[0], OK[1], { on: 6, now: ['6@own'], wait: '@own' }) + t.txt(930, 578, 'Not the size', { on: 6, wait: '@own' }, { c: 'k' });
    return { s: s, dy: 4 };
  };

  // step 16: three questions in order
  S[16] = function () {
    var s = '', X = 146, W = 470, RX = 748, RW = 436, Y = [116, 256, 396], P = [
      ['Is something new or private?', 'A new version, or your code', 'Put the text into the prompt', 'Docs, a file, a rule', 2, '@version', 3, '@put', '@text', NAVY],
      ['Is only the form wrong?', 'The answer is right', 'Show two or three examples', 'In the prompt', 4, '@form', 5, '@show', '@prompt', NAVY],
      ['Does it still fail?', 'In many tests, with examples', 'Fine-tuning', 'A small training of your own', 6, '@many', 7, '@small', '@help', GREEN]];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[6], now: [r[6]], wait: r[7] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@model', 0) + i * 200 }) + k.duo(X, y, W, r[0], r[1], { on: 1, now: [r[4]], wait: L(1, '@ask', 0) + i * 420 }, '#8DA3C4');
      s += t.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[9]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: t.bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[9] === NAVY ? NAVY : '#7FA487', {}, { on: r[6], wait: r[8] });
    });
    s += part('<rect x="96" y="536" width="1088" height="72" rx="12" fill="' + RED[0] + '" stroke="' + RED[1] + '" stroke-width="1.6"/>' + k.xmark(128, 571) + text(154, 580, 'Pre-train your own model', B), KP({ on: 8, wait: 0 })) + t.txt(500, 580, 'The largest Llama 3 needed 16,000 GPUs', { on: 8, wait: '@largest' });
    return { s: s, dy: 6 };
  };

  S[17] = function () {
    return { s: k.dos([
      ['Look into the lock file first', 'The version decides the name', 2, '@look', '@version'],
      ['Give the page of this version', 'The text of the model is older', 3, '@give', '@older'],
      ['Run the code', 'Old code looks as good as new', 4, '@run', '@old'],
      ['Read the model card first', 'It shows the limits', 5, '@read', '@limits']], [
      ['Ask a model for its cutoff', 'It can name a wrong date', 6, '@ask', '@wrong'],
      ['Push for a yes', 'You often get one', 7, '@push', '@often'],
      ['Choose a model by its size', 'Test it with your questions', 8, '@choose', '@test'],
      ['Train it for one new fact', 'A page in the prompt is enough', 9, '@train', '@page']]), dy: 4 };
  };

  // step 18: the stages in one row, the wall before your prompt, and the turn of the viewer
})();
