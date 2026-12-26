/* Steps 9 to 15: zero is no promise, why the names sound right, the full job, when, dos and don'ts, the whole picture. */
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

  // step 11: public text goes into the model, the private file does not
  S[11] = function () {
    var s = '', i, pg = '', MX = 640, MY = 232, TX = 96, TY = 436, W = 1088;
    s += k.model(MX, MY, 1.05, 'm10', { on: 0, now: ['2@model', '5@model'] });
    for (i = 0; i < 10; i++) pg += i % 3 === 1 ? k.icon('code', 130 + (i % 5) * 62, 180 + Math.floor(i / 5) * 78, 1.5) : k.page(130 + (i % 5) * 62, 180 + Math.floor(i / 5) * 78, 1.05);
    s += part(pg, KP({ on: 2, wait: '@public' })) + t.tag('Public text and code', 254, 322, { on: 2, now: ['2@public', '2@code'], wait: '@text' }) + t.ar('M418,232 H524', [536, 232], { on: 2, now: ['2@training'], wait: '@training' }) + part(text(472, 218, 'Training', { a: 'middle' }), KP({ on: 2, wait: '@training' }));
    s += t.tag('Writes names that are common in code', MX, 396, { on: 3, now: ['3@names'], wait: '@name' });
    s += k.duo(906, 184, 278, 'paydates.py', 'Private: only the team', { on: 4, now: ['4@file'], wait: '@file' }, '#8793AC') + part('<path class="wire dash" d="M896,232 H838" stroke="' + BAD + '" stroke-width="2.4"/>' + k.cross(818, 232) + '<path class="wire dash" d="M798,232 H756" stroke="' + BAD + '" stroke-width="2.4"/>', KP({ on: 4, now: ['4@never'], wait: '@never' })) + part(text(1045, 316, 'never read by the model', { a: 'middle', c: 'badt' }), KP({ on: 4, wait: '@never' }));
    s += part('<rect class="sheet" x="' + TX + '" y="' + TY + '" width="' + W + '" height="64" rx="12"/>', KP({ on: 5, wait: 0 })) + part('<rect class="sheet" x="' + TX + '" y="' + (TY + 76) + '" width="' + W + '" height="122" rx="12"/>', KP({ on: 7, wait: 0 }));
    s += t.chip(TX + 24, TY + 32, 376, 'paydates.add_working_day(due)', { on: 5, now: [], wait: 0 }) + t.txt(TX + 424, TY + 40, 'It sounds sure, and it is false', { on: 5, wait: '@warning' }, { c: 'badt' }) + t.tag('Hallucination', TX + W - 112, TY + 32, { on: 6, now: ['6@hallucination'], wait: '@hallucination' });
    s += t.txt(TX + 24, TY + 122, 'Does the grandfather know that he made it up?', { on: 7, wait: '@grandfather' }) + part(k.tick(TX + 640, TY + 114) + text(TX + 662, TY + 122, 'Yes', B), KP({ on: 7, now: [], wait: '@knows' }));
    s += t.txt(TX + 24, TY + 172, 'Does the model know it?', { on: 7, wait: '@model' }) + part(k.xmark(TX + 640, TY + 164) + text(TX + 662, TY + 172, 'No, it has no such check', B), KP({ on: 7, wait: '@no' }));
    return { s: s, go: { 2: function (mv) { k.pulse('m10', mv, [L(2, '@read')]); } } };
  };

  // steps 11 and 12: the four questions of the full job
  var QS = [['Which function is right?', 'roll_forward, from the file', 'code'], ['Can the model use it?', 'Yes, with the file in the prompt', 'chat'], ['Does the code run?', 'Yes: Monday, July 06', 'python'], ['Is each answer good now?', 'No: read it and test it', 'pytest']], LX = 96, LW = 466, LY = 112, LH = 124, PX = 588, PW = 596;
  S[12] = function () {
    var s = k.qlist(LX, LY, LW, LH, QS, [{ num: [1, '@four'], q: [1, '@four'], ans: [2, '@name'], now: ['1@which'] }, { num: [1, '@four+200'], q: [1, '@four+200'], ans: [7, '@right'], now: [3] }, { num: [1, '@four+400'], q: [1, '@four+400'] }, { num: [1, '@four+600'], q: [1, '@four+600'] }]), ln = function (i) { return 190 + i * 36; };
    s += t.ide(PX, 112, PW, 312, 'paydates.py', { on: 0, off: 4, now: ['2@file'] });
    [C.k('def') + ' ' + C.f('roll_forward') + '(day):', '    ' + C.s('"""Move a due date to the next …"""'), '    ' + C.k('while') + ' day.weekday() &gt; ' + C.n('4') + ':', '        day += timedelta(days=' + C.n('1') + ')', '    ' + C.k('return') + ' day'].forEach(function (q, i) { s += t.src(PX + 12, ln(i) + 8, PW - 24, i + 1, q, { on: 1, off: 4, now: i ? [] : ['2@roll'], wait: 200 + i * 120 }); });
    s += t.tag('The right name: roll_forward', PX + PW / 2, 466, { on: 2, off: 4, now: ['2@roll'], wait: '@roll' });
    // 4: the file goes into the chat
    s += t.win(PX, 112, PW, 300, 'Chat app', 'chat', { on: 4, now: [], wait: 0 }) + part('<rect x="' + (PX + 196) + '" y="172" width="386" height="146" rx="14" fill="#DCE5F4"/>', KP({ on: 4, wait: 0 })) + part('<rect class="sheet pick" x="' + (PX + 210) + '" y="184" width="358" height="54" rx="9"/>' + k.icon('code', PX + 234, 211) + text(PX + 260, 219.2, 'The text of paydates.py', B), KP({ on: 4, now: ['4@file', '5@file'], wait: '@text' })) + part(text(PX + 214, 272, 'Move the due date to the next') + text(PX + 214, 302, 'working day, with paydates.'), KP({ on: 4, now: [], wait: '@question' }));
    s += t.chip(PX + 16, 346, 420, 'from paydates import roll_forward', { on: 7, now: ['7@right'], wait: '@new' }) + t.chip(PX + 16, 382, 420, 'due = roll_forward(due)', { on: 7, now: ['7@right'], wait: '@code' });
    // 5 and 6: the chances before and after
    s += part('<rect class="sheet" x="' + PX + '" y="432" width="' + PW + '" height="192" rx="12"/>', KP({ on: 5, wait: 0 })) + t.txt(PX + 22, 468, 'Without the file, the best was', { on: 5, wait: '@model' }, { c: 'k' }) + k.odd(PX + 22, 498, 220, '.next', 51, '51%', { on: 5, wait: '@model' });
    s += t.txt(PX + 22, 552, 'With the file in the prompt', { on: 5, wait: '@loop' }, B) + k.odd(PX + 22, 584, 220, '.roll', 99.7, '99.7%', { on: 6, now: ['6@roll'], wait: '@roll' }, NAVY) + part(k.note(PX + PW - 20, 468, 'Real chances', 'end'), KP({ on: 5, wait: '@model' }));
    return { s: s, dy: 2 };
  };
  S[13] = function () {
    var z = [0, 0], s = k.qlist(LX, LY, LW, LH, QS, [{ q: z, ans: z }, { q: z, ans: z }, { q: [0, 0], ans: [2, '@monday'], now: [1] }, { q: z, ans: [6, '@test'], now: [3] }]), ln = function (i) { return 190 + i * 36; };
    s += t.ide(PX, 112, PW, 268, 'due.py', { on: 0, off: 4, now: ['1@code'] });
    [C.k('import') + ' datetime', C.k('from') + ' paydates ' + C.k('import') + ' roll_forward', 'due = datetime.' + C.f('date') + '(' + C.n('2026') + ', ' + C.n('7') + ', ' + C.n('4') + ')', 'due = ' + C.f('roll_forward') + '(due)', C.f('print') + '(due.strftime(' + C.s('"%A, %B %d"') + '))'].forEach(function (q, i) { s += t.src(PX + 12, ln(i), PW - 24, i + 1, q, { on: 0, off: 4, now: i === 2 ? ['2@saturday'] : [] }); });
    s += t.term(PX, 404, PW, 140, 'Terminal', { on: 1, off: 4, now: [], wait: '@run' }) + t.cmd(PX + 12, 472, PW - 24, '$ python due.py', { on: 1, off: 4, wait: '@run' }) + t.cmd(PX + 12, 510, PW - 24, 'Monday, July 06', { on: 2, off: 4, now: ['2@monday'], wait: '@prints' }) + t.tag('July 4, 2026 is a Saturday', PX + PW / 2, 588, { on: 2, off: 4, now: ['2@saturday'], wait: '@saturday' });
    // 4 and 5: four real tries with the file
    var X2 = [PX + 24, PX + 170, PX + 400], R = [0, 1, 1, 0], w = ['name not imported', 'runs', 'runs', 'wrong import'];
    s += part('<rect class="sheet" x="' + PX + '" y="112" width="' + PW + '" height="300" rx="12"/><path d="M' + PX + ',170 H' + (PX + PW) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(X2[0], 150, 'With file', B), KP({ on: 4, wait: 0 })) + t.txt(X2[1], 150, 'Right name?', { on: 4, wait: '@right' }, B) + t.txt(X2[2] - 60, 150, 'Does it run?', { on: 5, wait: 0 }, B);
    [0, 1, 2, 3].forEach(function (i) { var y = 204 + i * 56; s += t.txt(X2[0], y + 8, 'Try ' + (i + 1), { on: 4, wait: L(4, '@four', 0) + i * 200 }) + part(k.tick(X2[1] + 10, y) + text(X2[1] + 34, y + 8, 'Yes'), KP({ on: 4, now: [], wait: L(4, '@right', 0) + i * 150 })) + part((R[i] ? k.tick : k.xmark)(X2[2] - 50, y) + text(X2[2] - 26, y + 8, w[i], R[i] ? {} : { c: 'badt' }), KP({ on: 5, wait: L(5, '@two', 0) + i * 150 })); });
    s += part(k.note(PX + PW, 440, 'Real tries with the small model', 'end'), KP({ on: 4, wait: '@four' }));
    // 6: read, test, send
    [['Read', 'code', '@reads'], ['Test', 'pytest', '@test'], ['Send', 'github', '@sends']].forEach(function (q, i) { var x = PX + i * 206; s += t.block(x, 484, 184, 72, q[0], BLUE[0], BLUE[1], { on: 6, now: ['6' + q[2]], wait: q[2] }, q[1]) + (i ? t.ar('M' + (x - 20) + ',520 h4', [x - 4, 520], { on: 6, wait: q[2] }) : ''); });
    s += part(text(PX + PW / 2, 600, 'Then the team reviews the change', { a: 'middle' }), KP({ on: 6, wait: '@team' }));
    return { s: s, dy: 2 };
  };

  // step 14: three questions, and what to do
  S[14] = function () {
    var s = '', X = 146, W = 470, RX = 748, RW = 436, Y = [120, 270, 470], P = [
      ['Is it in many public texts?', 'Such as how to write a loop', 'Ask directly', 'The model saw it often', 2, '@public', '@loop', 3, '@ask', '@often', GREEN],
      ['Is it private, new or exact?', 'Your own file, or a price', 'Put the text into the prompt', 'Then the model can read it', 4, '@private', '@file', 5, '@put', '@text', NAVY],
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
      ['Run the code', 'Python finds a made-up name', 4, '@run', '@python'],
      ['Ask for a short answer', 'Each token takes time', 5, '@ask', '@each']], [
      ['Trust an answer that sounds sure', 'A wrong answer sounds the same', 6, '@trust', '@wrong'],
      ['Only ask again', 'You get one more guess', 7, '@only', '@guess'],
      ['Use temperature zero for truth', 'It only removes the luck', 8, '@use', '@removes'],
      ['Test for one exact text', 'Test what the code does', 9, '@test', '@test#2']]), dy: 4 };
  };

  // step 16: the loop in one row, the two cases, and the turn of the viewer
  S[16] = function () {
    var s = '', Y = 206, MX = 560;
    s += t.who('Tom', 142, 250, 1.15, { on: 0 });
    s += t.win(212, 126, 226, 170, 'Prompt', 'chat', { on: 0, now: ['2@prompt'] }) + t.block(228, 188, 194, 42, 'File', '#fff', '#8DA3C4', { on: 1, now: ['4@fact', '5@fact'], wait: 200 }, 'code') + t.block(228, 240, 194, 42, 'Question', BLUE[0], BLUE[1], { on: 1, wait: 400 });
    s += t.ar('M448,206 H474', [486, 206], { on: 2, now: ['2@sends'], wait: '@sends' }) + k.model(MX + 20, 200, .82, 'm15', { on: 1, now: ['2@model'], wait: 600 });
    s += t.ar('M664,206 H702', [714, 206], { on: 3, now: ['3@chance'], wait: '@token' }) + part('<rect class="sheet" x="726" y="126" width="200" height="160" rx="12"/>' + text(746, 162, 'Chances', B) + [140, 62, 30].map(function (w, i) { return '<rect x="746" y="' + (182 + i * 32) + '" width="' + w + '" height="20" rx="5" fill="' + (i ? '#A9BBDB' : NAVY) + '"/>'; }).join(''), KP({ on: 1, now: [], wait: 800 }));
    s += t.ar('M936,206 H968', [980, 206], { on: 3, now: ['3@picked'], wait: '@picked' }) + t.block(992, 170, 192, 72, 'One token', OK[0], OK[1], { on: 1, now: ['3@added'], wait: 1000 });
    s += t.ar('M1088,254 C1088,372 760,372 580,340', [568, 337], { on: 3, now: ['3@loop'], wait: '@loop' }, NAVY, { a: 191 }) + t.txt(650, 328, 'Add it, start again', { on: 3, wait: '@starts' });
    s += k.duo(96, 388, 532, 'The fact is in the prompt', 'The model can use it', { on: 4, now: [4], wait: 0 }, '#7FA487', {}, { on: 4, wait: '@use' }) + t.ok(594, 435, { on: 4, wait: '@use' }) + k.duo(652, 388, 532, 'The fact is not in the prompt', 'Likely text, and it can be false', { on: 5, now: [5], wait: 0 }, '#C07F6E', {}, { on: 5, wait: '@likely' }) + t.no(1150, 435, { on: 5, wait: '@false' });
    s += part('<rect x="96" y="508" width="1088" height="122" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 548, 'Your turn', B), KP({ on: 6, wait: 0 })) + k.num(286, 540, 1, { on: 6, wait: '@open' }) + t.txt(314, 548, 'Find a name in your last chat that you did not check', { on: 6, now: [], wait: '@find' }) + k.num(286, 594, 2, { on: 7, wait: 0 }) + t.txt(314, 602, 'Put its file or docs page into the chat, and ask again', { on: 7, wait: '@put' });
    return { s: s, dy: 6, go: { 2: function (mv) { k.pulse('m15', mv, [L(2, '@reads')]); }, 3: function (mv) { k.pulse('m15', mv, [L(3, '@chance'), L(3, '@again')]); } } };
  };
})();
