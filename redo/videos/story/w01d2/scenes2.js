/* Steps 10 to 16: zero is no promise, why the wrong number looks right, the full job, when, dos and don'ts, the whole picture. The counts are real runs of qwen3.5:4b (.work/story/w01d2/facts4). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, draw = k.draw, label = k.label, arrow = k.arrow, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, C = k.tokd, BLUE = k.COL.BLUE, OK = k.COL.OK, RED = k.COL.RED, E = 'cubic-bezier(.45,0,.2,1)';

  // step 10: one thousand runs, eighty answers. Thinking Machines, 2025, Qwen3-235B at temperature 0
  S[10] = function () {
    var s = '', d = '', p = '', i, X = 116, Y = 158;
    s += t.txt(X, 128, 'Temperature zero', { on: 0 }, B);
    s += part(k.dev('chat', 440, 300, 1.4) + label(440, 396, 'Your own computer'), { on: 1, off: 2, now: ['1@computer'], wait: 0 }) + part(arrow('M540,300 H648', [660, 300], GREEN), { on: 1, off: 2, cls: 'draw keep', wait: '@gives' }) + part(k.tick(704, 299) + text(726, 308, 'the same answer, usually'), KP({ on: 1, off: 2, wait: '@same' }));
    for (i = 0; i < 1000; i++) d += '<circle cx="' + (X + (i % 50) * 9.8).toFixed(1) + '" cy="' + (Y + Math.floor(i / 50) * 9.8).toFixed(1) + '" r="3"/>';
    for (i = 0; i < 80; i++) p += k.page(752 + (i % 16) * 27, Y + 10 + Math.floor(i / 16) * 41, .54, '#8DA3C4');
    s += part('<g fill="#8DA3C4">' + d + '</g>', KP({ on: 2, wait: 0 })) + part(label(356, 388, '1,000 runs'), { on: 2, now: ['2@thousand'], wait: '@runs' });
    s += part(arrow('M628,254 H704', [716, 254], NAVY), { on: 2, now: ['2@gave'], cls: 'draw keep', wait: '@gave' }) + part(p, KP({ on: 2, wait: '@eighty' })) + part(label(955, 388, '80 different answers'), { on: 2, now: ['2@eighty'], wait: '@different' });
    s += [0, 1, 2, 3].map(function (j) { return part(k.icon('chat', 150, 454 + j * 44, 1.05) + arrow('M176,' + (454 + j * 44) + ' C230,' + (454 + j * 44) + ' 230,520 280,520', j === 3 ? [294, 520] : null, NAVY), { on: 3, now: ['3@people'], cls: 'draw keep', wait: L(3, '@people', 200) + j * 160 }); }).join('') + part(k.dev('serve', 356, 520, 1.05) + label(356, 596, 'Busy server'), { on: 3, now: ['3@server'], wait: '@server' });
    var bar = function (y, w) { return '<rect class="bar" x="720" y="' + (y - 17) + '" width="' + w + '" height="34" rx="6"/>'; };
    s += part(text(706, 468, 'token A', { a: 'end' }) + bar(460, 330), KP({ on: 4, now: ['4@two'], wait: 0 })) + part(text(706, 518, 'token B', { a: 'end' }) + '<g id="b9">' + bar(510, 324) + '</g>', KP({ on: 4, now: ['4@two', '4@shift'], wait: 0 }));
    s += part('<g id="pk">' + arrow('M1136,0 H1084', [1072, 0], NAVY, { a: 180 }) + text(1144, 8, 'pick') + '</g>', { on: 4, now: ['4@pick'], cls: 'keep draw', wait: '@equal' });
    s += t.tag('Some models: no such setting', 890, 566, { on: 5, now: [5], wait: '@some' });
    s += part(k.cross(640, 620) + text(666, 628, 'A test that expects one exact answer', { c: 'badt' }), KP({ on: 6, now: [6], wait: '@test' }));
    return { s: s, go: { 4: function (mv) { var u = L(4, '@shift', 0); k.fly('pk', mv, [[0, [0, 460], 1], [u, [0, 460], 1, E], [u + 600, [0, 510], 1]]); k.el('b9').animate([{ transform: 'scaleX(1)', offset: 0 }, { transform: 'scaleX(1)', offset: u / (u + 500) }, { transform: 'scaleX(1.03)', offset: 1 }], { duration: mv ? (u + 500) * k.RATE : 1, fill: 'forwards' }); } } };
  };
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: '#b9{transform-box:fill-box;transform-origin:0 50%}' }));

  // step 11: public text goes into the model, the page of the wiki does not
  S[11] = function () {
    var s = '', i, pg = '', MX = 640, MY = 232, TX = 96, TY = 436, W = 1088;
    s += k.model(MX, MY, 1.05, 'm10', { on: 0, now: ['2@model', '5@model'] });
    for (i = 0; i < 10; i++) pg += i % 3 === 1 ? k.icon('code', 130 + (i % 5) * 62, 180 + Math.floor(i / 5) * 78, 1.5) : k.page(130 + (i % 5) * 62, 180 + Math.floor(i / 5) * 78, 1.05);
    s += part(pg, KP({ on: 2, wait: '@public' })) + t.tag('Public text and code', 254, 322, { on: 2, now: ['2@public', '2@code'], wait: '@text' }) + t.ar('M418,232 H524', [536, 232], { on: 2, now: ['2@training'], wait: '@training' }) + part(text(472, 218, 'Training', { a: 'middle' }), KP({ on: 2, wait: '@training' }));
    s += t.tag('Likely here: a small number', MX, 396, { on: 3, now: ['3@number'], wait: '@small' });
    s += k.duo(866, 184, 318, 'late-fees, in the wiki', 'A private page', { on: 4, now: ['4@rule'], wait: '@rule' }, '#8793AC') + part('<path class="wire dash" d="M856,232 H826" stroke="' + BAD + '" stroke-width="2.4"/>' + k.cross(808, 232) + '<path class="wire dash" d="M790,232 H756" stroke="' + BAD + '" stroke-width="2.4"/>', KP({ on: 4, now: ['4@never'], wait: '@never' })) + part(text(1025, 316, 'never read by the model', { a: 'middle', c: 'badt' }), KP({ on: 4, wait: '@never' }));
    s += part('<rect class="sheet" x="' + TX + '" y="' + TY + '" width="' + W + '" height="64" rx="12"/>', KP({ on: 5, wait: 0 })) + part('<rect class="sheet" x="' + TX + '" y="' + (TY + 76) + '" width="' + W + '" height="122" rx="12"/>', KP({ on: 8, wait: 0 }));
    s += t.chip(TX + 24, TY + 32, 200, 'GRACE_DAYS = 3', { on: 5, now: [], wait: 0 }) + t.txt(TX + 238, TY + 40, 'Model: no warning', { on: 5, wait: '@warning' }) + t.txt(TX + 492, TY + 40, 'Python: it runs', { on: 6, wait: '@runs' }) + t.txt(TX + 672, TY + 40, 'Tests: they pass', { on: 6, wait: '@tests' }) + t.tag('Hallucination', TX + W - 97, TY + 32, { on: 7, now: ['7@hallucination'], wait: '@hallucination' });
    s += t.txt(TX + 24, TY + 122, 'Does the grandfather know that he made it up?', { on: 8, wait: '@grandfather' }) + part(k.tick(TX + 640, TY + 114) + text(TX + 662, TY + 122, 'Yes', B), KP({ on: 8, now: [], wait: '@knows' }));
    s += t.txt(TX + 24, TY + 172, 'Does the model know it?', { on: 8, wait: '@model' }) + part(k.xmark(TX + 640, TY + 164) + text(TX + 662, TY + 172, 'No, it has no such check', B), KP({ on: 8, wait: '@no' }));
    return { s: s, go: { 2: function (mv) { k.pulse('m10', mv, [L(2, '@read')]); } } };
  };

  // steps 12 and 13: the four questions of the full job
  var QS = [['What is the right number?', '7 free days, from the wiki', 'doc'], ['Can the model use the rule?', 'Yes, with the file in the prompt', 'chat'], ['Does the code follow it?', 'Yes: my own test passes', 'python'], ['Is each answer good now?', 'No: read it and test it', 'pytest']], LX = 96, LW = 466, LY = 112, LH = 124, PX = 588, PW = 596;
  S[12] = function () {
    var s = k.qlist(LX, LY, LW, LH, QS, [{ num: [1, '@four'], q: [1, '@four'], ans: [2, '@seven'], now: ['1@what', '2@finds'] }, { num: [1, '@four+200'], q: [1, '@four+200'], ans: [6, '@seven'], now: [3] }, { num: [1, '@four+400'], q: [1, '@four+400'] }, { num: [1, '@four+600'], q: [1, '@four+600'] }]), IX = PX + 14, IW = PW - 28, y = function (i) { return 252 + i * 38; };
    // the page in the wiki
    s += t.win(PX, 112, PW, 256, 'Wiki of the company', 'web', { on: 0, off: 4, now: ['2@wiki'] }) + t.txt(PX + 28, 200, 'Late fees', { on: 0, off: 4 }, B);
    ['A customer has 7 free days after the due date.', 'From day 8, the late fee is $25.'].forEach(function (q, i) { s += part('<rect class="hl" x="' + (PX + 14) + '" y="' + (222 + i * 56) + '" width="' + (PW - 28) + '" height="44" rx="8"/><circle cx="' + (PX + 34) + '" cy="' + (244 + i * 56) + '" r="4.5" fill="' + NAVY + '"/>' + text(PX + 52, 252 + i * 56, q), KP({ on: 1, off: 4, now: [i ? '2@eight' : '2@seven'], wait: 200 + i * 200 })); });
    // the file goes into the project, and Claude Code reads it
    s += t.claude(PX, 112, PW, 322, { on: 4, now: ['5@claude'], wait: 0 }, { cwd: '~/bill-app' }) + t.you(IX, y(0), IW, '! cp ~/Downloads/late-fees.md .', { on: 4, now: ['4@file'], wait: '@saves' }) + t.you(IX, y(1), IW, 'Repair the late fee, see @late-fees.md', { on: 4, now: ['4@names'], wait: '@names' });
    s += t.did(IX, y(2), IW, 'Read', 'late-fees.md', { on: 5, now: ['5@rule'], wait: '@opens' }) + t.did(IX, y(3), IW, 'Update', 'fees.py', { on: 6, now: [], wait: 0 }) + t.out(IX, y(4), IW, 'GRACE_DAYS = 7', { on: 6, now: ['6@seven'], wait: '@seven' });
    // the chances before and after; then the sentence that makes the model ask
    s += part('<rect class="sheet" x="' + PX + '" y="446" width="' + PW + '" height="178" rx="12"/>', KP({ on: 5, wait: 300 })) + t.txt(PX + 22, 477, 'Without the rule', { on: 5, off: 7, wait: 300 }, { c: 'k' }) + k.odd(PX + 22, 504, 220, '3', 74, '74%', { on: 5, off: 7, wait: 300 });
    s += t.txt(PX + 22, 554, 'With the rule in the prompt', { on: 6, off: 7, wait: 0 }, B) + k.odd(PX + 22, 584, 220, '7', 99.9, '99.9%', { on: 6, off: 7, now: ['6@hundred'], wait: '@hundred' }, NAVY) + part(k.note(PX + PW - 20, 477, 'Real chances', 'end'), KP({ on: 5, off: 7, wait: 300 }));
    s += t.txt(PX + 22, 484, 'One more sentence', { on: 7, wait: 0 }, B) + t.you(PX + 16, 520, PW - 32, 'If I did not give you a number, ask me.', { on: 7, now: ['7@ask'], wait: '@if' });
    for (var i = 0; i < 10; i++) s += part(k.tick(PX + 34 + i * 34, 588), KP({ on: 8, now: [], wait: L(8, '@each', 0) + i * 110 })); s += t.txt(PX + 384, 596, 'It asked: 10 of 10', { on: 8, wait: '@asked' }, B);
    return { s: s, dy: 2 };
  };
  S[13] = function () {
    var z = [0, 0], s = k.qlist(LX, LY, LW, LH, QS, [{ q: z, ans: z }, { q: z, ans: z }, { q: [0, 0], ans: [3, '@passes'], now: [1] }, { q: z, ans: [7, '@test'], now: [4] }]), ln = function (i) { return 190 + i * 36; };
    s += t.ide(PX, 112, PW, 200, 'test_rule.py: written by Tom', { on: 0, off: 5, now: ['2@test'] });
    [C.k('def') + ' ' + C.f('test_rule') + '():', '    ' + C.k('assert') + ' fee(days=' + C.n('7') + ') == ' + C.n('0'), '    ' + C.k('assert') + ' fee(days=' + C.n('8') + ') == ' + C.n('25')].forEach(function (q, i) { s += t.src(PX + 12, ln(i), PW - 24, i + 1, q, { on: i ? 2 : 1, off: 5, now: i ? [['', '2@seven', '2@eight'][i]] : [], wait: ['@code', '@seven', '@eight'][i] }); });
    s += t.term(PX, 332, PW, 246, 'Terminal', { on: 3, off: 5, now: [], wait: 0 });
    [['# GRACE_DAYS = 3', 3, '@old', 0], ['$ uv run pytest', 3, '@code', 0], ['E  assert 25 == 0', 3, '@fails', 1], ['# GRACE_DAYS = 7', 3, '@new', 0], ['1 passed', 3, '@passes', 0]].forEach(function (q, i) { s += t.cmd(PX + 12, 400 + i * 36, PW - 24, q[3] ? '<tspan fill="#FF6B5E">' + q[0] + '</tspan>' : q[0], { on: q[1], off: 5, now: i === 2 || i === 4 ? ['3' + q[2]] : [], wait: q[2] }, q[3]); });
    // ten real programs with the rule in the prompt
    var RUN = [1, 0, 1, 0, 1, 1, 1, 1, 0, 0], X0 = PX + 196, D = 39, row = function (y, a, now) { return text(PX + 24, y + 8, a, B); };
    s += part('<rect class="sheet" x="' + PX + '" y="112" width="' + PW + '" height="300" rx="12"/><path d="M' + PX + ',170 H' + (PX + PW) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(PX + 24, 150, 'Ten programs, with the rule in the prompt', B), KP({ on: 5, wait: 0 }));
    s += part(row(222, 'Writes a 7'), KP({ on: 5, wait: '@wrote' })) + part(row(312, 'It runs right'), KP({ on: 6, wait: 0 }));
    RUN.forEach(function (r, i) { s += part(k.tick(X0 + i * D, 222), KP({ on: 5, now: [], wait: L(5, '@seven', 0) + i * 90 })) + part((r ? k.tick : k.xmark)(X0 + i * D, 312), KP({ on: 6, now: [], wait: L(6, '@four', 0) + i * 90 })); });
    s += t.txt(X0 - 12, 264, '10 of 10', { on: 5, wait: '@each' }) + t.txt(X0 - 12, 354, '6 of 10. Four stop with an error', { on: 6, now: ['6@error'], wait: '@stopped' }, { c: 'badt' });
    s += part(k.note(PX + PW, 440, 'Real runs of a small model', 'end'), KP({ on: 5, wait: '@ten' }));
    // read, test, send
    [['Read', 'code', '@reads'], ['Test', 'pytest', '@test'], ['Send', 'github', '@sends']].forEach(function (q, i) { var x = PX + i * 206; s += t.block(x, 484, 184, 72, q[0], BLUE[0], BLUE[1], { on: 7, now: ['7' + q[2]], wait: q[2] }, q[1]) + (i ? t.ar('M' + (x - 20) + ',520 h4', [x - 4, 520], { on: 7, wait: q[2] }) : ''); });
    s += part(text(PX + PW / 2, 600, 'Then the team reviews the change', { a: 'middle' }), KP({ on: 7, wait: '@team' }));
    return { s: s, dy: 2 };
  };

  // step 14: three questions, and what to do
  S[14] = function () {
    var s = '', X = 146, W = 470, RX = 748, RW = 436, Y = [120, 270, 470], P = [
      ['Is it in many public texts?', 'Such as how to write a loop', 'Ask directly', 'The model saw it often', 2, '@public', '@loop', 3, '@ask', '@often', GREEN],
      ['Is it private, new or exact?', 'A company rule, or a price', 'Put the text into the prompt', 'Then the model can read it', 4, '@private', '@rule', 5, '@put', '@text', NAVY],
      ['Is it a count or a sum?', 'The model is weak at this', 'Ask for code that does it', 'Then run the code', 7, '@count', '@weak', 8, '@ask', '@run', GREEN]];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[7], now: [r[7]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@question', 0) + i * 200 }) + k.duo(X, y, W, r[0], r[1], { on: 1, now: [r[4]], wait: L(1, '@three', 0) + i * 420 }, '#8DA3C4');
      s += t.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: t.bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[7], wait: r[9] });
    });
    s += t.block(RX, 384, RW, 56, 'A coding assistant can open it', BLUE[0], BLUE[1], { on: 6, now: ['6@assistant', '6@tell'], wait: '@assistant' }, 'code');
    return { s: s, dy: 6 };
  };

  S[15] = function () {
    return { s: k.dos([
      ['Put the file before the question', 'The model can read the fact', 2, '@put', '@read'],
      ['Give the docs of your version', 'Names in a library change', 3, '@give', '@names'],
      ['Tell the model to ask you', 'Without this, it often guesses', 4, '@tell', '@without'],
      ['Write one test from the rule', 'Its own tests can be wrong too', 5, '@write', '@tests']], [
      ['Trust an answer that sounds sure', 'A wrong answer sounds the same', 6, '@trust', '@wrong'],
      ['Only ask again', 'You get one more guess', 7, '@only', '@guess'],
      ['Use temperature zero for truth', 'It only removes the luck', 8, '@use', '@removes'],
      ['Test for one exact text', 'Test what the code does', 9, '@test', '@test#2']]) + k.duo(652, 114, 532, 'The model writes likely text', 'It can be true, or not', { on: 1, off: 2, wait: '@likely' }, null, {}, { on: 1, off: 2, wait: '@true' }), dy: 4 };
  };

  // step 16: the loop in one row, the two cases, and the turn of the viewer
  S[16] = function () {
    var s = '', Y = 206, MX = 560;
    s += t.who('Tom', 142, 250, 1.15, { on: 0 });
    s += t.win(212, 126, 226, 170, 'Prompt', 'chat', { on: 0, now: ['2@prompt'] }) + t.block(228, 188, 194, 42, 'Rule', '#fff', '#8DA3C4', { on: 1, now: ['4@fact', '5@fact'], wait: 200 }, 'doc') + t.block(228, 240, 194, 42, 'Request', BLUE[0], BLUE[1], { on: 1, wait: 400 });
    s += t.ar('M448,206 H474', [486, 206], { on: 2, now: ['2@sends'], wait: '@sends' }) + k.model(MX + 20, 200, .82, 'm15', { on: 1, now: ['2@model'], wait: 600 });
    s += t.ar('M664,206 H702', [714, 206], { on: 3, now: ['3@chance'], wait: '@token' }) + part('<rect class="sheet" x="726" y="126" width="200" height="160" rx="12"/>' + text(746, 162, 'Chances', B) + [140, 62, 30].map(function (w, i) { return '<rect x="746" y="' + (182 + i * 32) + '" width="' + w + '" height="20" rx="5" fill="' + (i ? '#A9BBDB' : NAVY) + '"/>'; }).join(''), KP({ on: 1, now: [], wait: 800 }));
    s += t.ar('M936,206 H968', [980, 206], { on: 3, now: ['3@picked'], wait: '@picked' }) + t.block(992, 170, 192, 72, 'One token', OK[0], OK[1], { on: 1, now: ['3@added'], wait: 1000 });
    s += t.ar('M1088,254 C1088,372 760,372 580,340', [568, 337], { on: 3, now: ['3@loop'], wait: '@loop' }, NAVY, { a: 191 }) + t.txt(650, 328, 'Add it, start again', { on: 3, wait: '@starts' });
    s += k.duo(96, 388, 532, 'The fact is in the prompt', 'The model can use it', { on: 4, now: [4], wait: 0 }, '#7FA487', {}, { on: 4, wait: '@use' }) + t.ok(594, 435, { on: 4, wait: '@use' }) + k.duo(652, 388, 532, 'The fact is not in the prompt', 'Likely text, and it can be false', { on: 5, now: [5], wait: 0 }, '#C07F6E', {}, { on: 5, wait: '@likely' }) + t.no(1150, 435, { on: 5, wait: '@false' });
    s += part('<rect x="96" y="508" width="1088" height="122" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 548, 'Your turn', B), KP({ on: 6, wait: 0 })) + k.num(286, 540, 1, { on: 6, wait: '@open' }) + t.txt(314, 548, 'Find a number in your code that you did not give', { on: 6, now: [], wait: '@find' }) + k.num(286, 594, 2, { on: 7, wait: 0 }) + t.txt(314, 602, 'Put its rule into the chat, and ask again', { on: 7, wait: '@put' });
    return { s: s, dy: 6, go: { 2: function (mv) { k.pulse('m15', mv, [L(2, '@reads')]); }, 3: function (mv) { k.pulse('m15', mv, [L(3, '@chance'), L(3, '@again')]); } } };
  };
})();
