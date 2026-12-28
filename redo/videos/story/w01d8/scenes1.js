/* Steps 1 to 9: the false promise, the one line in the repository, the service desk (one time), the new prompt, its reasons, the context window and its sizes. */
(function () {
  var k = KIT, S = k.S, t = k.g, KP = t.KP, B = t.B, part = k.part, draw = k.draw, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, C = k.tokd, when = k.when, RED = '#C07F6E';
  var msg = function (x, y, L, o, f) { return part(k.msg(x, y, L, f).s, KP(o)); };
  var tag = function (s, x, y, o) { return part(label(x, y, s), o); };

  // step 2
  S[2] = function () {
    var s = '', X = 96, IX = 366, IW = 470, w = k.work; k.dir = 'support-bot';
    s += w.phone(X, 106, 238, { on: 0, now: ['1@app'] }, { name: 'Pay River' }) + w.chat(X, 106, 238, [{ me: 1, t: ['Why was I', 'charged a late', 'fee?'], o: { on: 1, wait: '@company' } }, { t: ['Which company', 'or service are', 'you asking', 'about?'], o: { on: 1, now: ['2@problem'], wait: '@bills' } }]);
    s += t.who('Kate', 1010, 306, 1.75, { on: 0, now: ['1@kate', '3@kate'] });
    s += w.issue(IX, 106, IW, 266, 'The bot does not know us', 58, { on: 2, now: ['2@issue'], wait: 0 }, { repo: 'pay-river / support-bot', by: 'this morning' }) + w.comment(IX + 16, 236, IW - 32, 'support', [['The customer uses', 'our own app', { on: 2, now: [], wait: '@waits' }, '#4C7A57'], ['The bot asks', 'which company?', { on: 2, now: [], wait: '@github' }, '#8E4636']], { on: 2, wait: '@problem' });
    s += t.term(IX, 396, 818, 146, 'Terminal: log of the app', { on: 3, now: ['3@log'], wait: 0 });
    s += t.typ('ty2', IX + 12, 470, 794, '$ grep -c ERROR app.log', { on: 3, now: [], wait: 0 }, when(3, '@looks', 0), 46) + t.cmd(IX + 12, 508, 794, '0', { on: 3, now: ['3@error'], wait: '@no' });
    s += part(label(0, 590, 'Which words does the app send?', null, { left: IX }), KP({ on: 4, now: ['4@words'], wait: '@which' })) + t.note(1184, 580, 'Example', { on: 3, wait: '@log' }, 'end');
    return k.typed({ s: s, dy: 4 }, 4);
  };

  // step 3: one line in the editor, and twenty answers
  S[3] = function () {
    var s = '', X = 96, W = 1088;
    s += t.ide(X, 108, W, 150, 'prompts.py', { on: 0, now: ['1@code', '2@line'] }) + t.src(X + 12, 188, W - 24, 1, 'SYSTEM = ' + C.s('"Answer customer questions."'), { on: 1, now: ['2@answer'], wait: '@prompt' });
    s += t.duo(X, 290, 344, 'No rule about fees', 'The model cannot know it', { on: 3, now: ['3@rules'], wait: '@nothing' }, RED) + t.who('Kate', 176, 560, 1.4, { on: 4, now: ['4@kate'], wait: 0 });
    s += t.win(480, 290, 704, 318, 'The same question, 20 times', 'qwen', { on: 4, now: ['4@model', '4@twenty'], wait: '@model' });
    s += k.w8.one(504, 384);
    s += t.note(1160, 590, 'Real runs of qwen3.5:4b on our computer', { on: 4, wait: '@twenty' }, 'end');
    return { s: s, dy: 4 };
  };

  // step 4: the only two steps with the service desk
  S[4] = function () {
    var s = '', X = 800, V = 384, c4 = t.at(t.R, -48, -46), c0 = t.at(t.R, -122, -70);
    s += t.office(['2@colleague', '5@she', '6@she']);
    s += t.man(104, 14, t.BOSS, { on: 3, now: ['3@boss'], wait: 0 }, { flip: 1 }) + part('<g id="cu4">' + k.halo(c4[0], c4[1], 30 * t.R.f, 14 * t.R.f) + draw('Figure', c4[0], c4[1], t.R.f, t.MAN) + '</g>', KP({ on: 4, now: ['4@man'], wait: 0 }));
    s += part(label(455, 118, 'New colleague', [455, 228]), { on: 2, now: ['2@colleague', '5@she'], wait: '@colleague' }) + part(label(210, 600, 'A customer', c4), { on: 4, now: ['4@man'], wait: '@man' }) + part(label(560, 600, 'Her boss', t.at(t.R, 104, 14)), { on: 3, now: ['3@boss'], wait: '@boss' });
    s += t.duo(X, 118, V, 'Her boss says', 'Answer the customers.', { on: 3, now: ['3@answer'], wait: '@says' }, '#8DA3C4');
    s += t.duo(X, 236, V, 'The customer asks', 'Why must I pay a late fee?', { on: 4, now: ['4@asks'], wait: '@asks' }, '#8E9F66');
    s += t.duo(X, 354, V, 'She does not know', 'The rules of the company', { on: 5, now: ['5@rules'], wait: '@nobody' }, RED);
    s += t.duo(X, 472, V, 'She says', 'Please ask the company', { on: 6, now: ['6@says'], wait: '@says' }, RED, t.BAD);
    // the customer comes in from the open side of the room
    return { s: s, go: { 4: function (mv) { var u = when(4, '@comes', 0); k.fly('cu4', mv, [[0, [c0[0] - c4[0], c0[1] - c4[1]], 0], [Math.max(1, u - 300), [c0[0] - c4[0], c0[1] - c4[1]], 0], [u, [c0[0] - c4[0], c0[1] - c4[1]], 1, 'ease-in-out'], [u + 1000, [0, 0], 1]]); } } };
  };

  S[5] = function () {
    var s = '', X = 780, V = 404, h = t.at(t.R, 104, 14), d = [t.desk(-24, 0), t.desk(-8, -1), t.desk(8, -2)], y = 356, rows = [['Reason', 'late fee', '@reason'], ['Bill number', 'B-1042', '@bill'], ['Amount', '25 dollars', '@amount']];
    s += t.office(['5@she']) + t.man(104, 14, t.BOSS, { on: 0, off: '1@gives', now: ['1@boss'] }, { flip: 1 }) + t.man(104, 14, t.BOSS, { on: 1, off: 5, now: ['1@gives'], wait: '@gives' }, { flip: 1, nr: 4 }) + t.man(104, 14, t.BOSS, { on: 5, off: '6@looks', now: ['6@boss'], wait: 0 }, { flip: 1 }) + t.man(104, 14, t.BOSS, { on: 6, now: ['6@looks'], wait: '@looks' }, { flip: 1, nr: 4 });
    ['2@briefing', '3@page', '4@form'].forEach(function (q, i) { s += part('<g id="sh' + i + '">' + draw('Sheet', d[i][0], d[i][1], .82, {}) + '</g>', KP({ on: 1, now: [], wait: '@gives' })); });
    s += t.duo(X, 104, V, '1. A briefing', 'Her job, and the rules', { on: 2, now: ['2@briefing'], wait: '@briefing' }, '#8DA3C4', 0, { on: 2, wait: '@job' }) + t.duo(X, 216, V, '2. One page', 'The current fees', { on: 3, now: ['3@page'], wait: '@page' }, '#84749B', 0, { on: 3, wait: '@current' });
    s += t.paper(X, 336, V, 262, '3. A form', NAVY, { on: 4, now: ['4@form', '5@form'], wait: '@form' });
    rows.forEach(function (q, i) { var yy = y + 70 + i * 58, bx = X + 176, bw = V - 200; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (yy - 4) + '" width="' + (V - 24) + '" height="54" rx="8"/>' + text(X + 24, yy + 30, q[0]) + '<rect x="' + bx + '" y="' + yy + '" width="' + bw + '" height="44" rx="6" fill="#fff" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 4, now: ['4' + q[2]].concat(i === 1 ? ['6@number'] : []), wait: q[2] })) + t.txt(bx + 14, yy + 30, q[1], { on: 5, wait: when(5, '@read', 0) + i * 250 }, B); });
    s += part(label(455, 118, 'She gives the right fee', [455, 228]), { on: 5, now: ['5@right'], wait: '@right' }) + part(label(530, 612, 'He looks up the number', h), { on: 6, now: ['6@looks'], wait: '@looks' });
    // the boss holds the three papers; each one goes from his hands to the desk at its word
    var off = function (i) { return [h[0] - 27 - d[i][0], h[1] - 72 - (2 - i) * 6 - d[i][1]]; }, go = { 1: function () { [0, 1, 2].forEach(function (i) { k.fly('sh' + i, false, [[0, off(i), 1]]); }); } };
    ['@briefing', '@page', '@form'].forEach(function (q, i) { go[i + 2] = function (mv) { var u = when(i + 2, q, 0); k.fly('sh' + i, mv, [[0, off(i), 1], [Math.max(1, u - 300), off(i), 1, 'ease-in-out'], [u + 500, [0, 0], 1]]); }; });
    go[6] = function (mv) { var u = when(6, '@looks', 0); k.fly('sh2', mv, [[0, [0, 0], 1], [Math.max(1, u - 300), [0, 0], 1, 'ease-in-out'], [u + 500, off(2), 1]]); };      // he takes the form to look up the number
    s += part(label(h[0] - 24, 136, 'Three papers', [h[0] - 24, h[1] - 80]), { on: 1, off: 2, now: ['1@three'], wait: '@three' });
    return { s: s, go: go };
  };

  // step 6: each part gets its place in the app
  S[6] = function () {
    var X = 96, CC = [X + 110, X + 410, X + 700], H = 88, Y = 112, HD = 58, r = function (pic, a, b, c, n, wa, wb, wc) { return [function (y) { return part(pic(y) + text(CC[0], y + 8, a), KP({ on: 1, wait: 0 })); }, [b, { on: n, now: [n + wb], wait: wb }, B], [c, { on: n, wait: wc }]]; };
    var man = function (c, f) { return function (y) { return k.ink.portrait(X + 56, y + 31, .72, c.who, 1, {}); }; }, sheet = function (c, n) { return function (y) { return '<rect x="' + (X + 38) + '" y="' + (y - 24) + '" width="36" height="48" rx="4" fill="#fff" stroke="' + c + '" stroke-width="2"/>' + [0, 1, 2].map(function (i) { return n ? '<rect x="' + (X + 44) + '" y="' + (y - 17 + i * 13) + '" width="24" height="8" rx="2" fill="none" stroke="' + c + '" stroke-width="1.6"/>' : '<path d="M' + (X + 45) + ',' + (y - 12 + i * 11) + ' h22" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round"/>'; }).join(''); }; };
    var s = t.grid(X, Y, 1088, HD, H, CC, [['At the desk', { on: 0 }], ['In the app', { on: 1, wait: '@bot' }], ['What it is', { on: 1, wait: '@part' }]], [
      r(man(t.COL), 'The colleague', 'The model', 'Writes the answer', 2, '@colleague', '@model', '@model+300'),
      r(sheet('#6F87AB'), 'The briefing', 'System prompt', 'Fixed instructions', 3, '@briefing', '@system', '@fixed'),
      r(sheet('#84749B'), 'Papers on her desk', 'Context window', 'All text of one call', 4, '@papers', '@context', '@text'),
      r(sheet(NAVY, 1), 'The form', 'Schema', 'The fields of the reply', 5, '@form', '@schema', '@fields'),
      r(man(t.BOSS), 'He looks it up', 'A check', 'Normal code of the app', 6, '@boss', '@check', '@code')]);
    s += part('<rect x="' + (CC[1] - 22) + '" y="' + (Y - 6) + '" width="280" height="' + (HD + 5 * H + 16) + '" rx="14" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: 7, wait: '@only' }));
    return { s: s, dy: 4 };
  };

  // step 7: the old line goes out, the four parts come in
  S[7] = function () {
    var s = '', X = 96, W = 836, y = function (i) { return 190 + i * 40; }, CX = 956, CW = 228;
    s += t.ide(X, 108, W, 484, 'prompts.py', { on: 0, now: [] });
    s += t.src(X + 12, y(0), W - 24, 1, 'SYSTEM = ' + C.s('"Answer customer questions."'), { on: 0, off: '1@writes', now: ['1@line'] }, 'bad');
    [['SYSTEM = (', 1, '@writes', []], ['  ' + C.s('"You answer questions from customers of PayRiver.'), 2, '@role', ['2@role']], ['  ' + C.s(' Task: answer in two sentences, so that the'), 3, '@task', ['3@task']], ['  ' + C.s(' customer knows what to do next.'), 3, '@customer', ['3@customer']], ['  ' + C.s(' Rules: answer only from the policy below,'), 4, '@rules', ['4@rules']], ['  ' + C.s(' because fees change.'), 4, '@because', ['4@because']], ['  ' + C.s(' If the policy does not answer, say so,'), 6, '@if', ['6@no']], ['  ' + C.s(' and offer a human agent.'), 6, '@offer', ['6@offer']], ['  ' + C.s(' Format: plain text, no lists."'), 7, '@format', ['7@format']], [')', 7, '@lists', []]].forEach(function (l, i) { s += t.src(X + 12, y(i), W - 24, i + 1, l[0], { on: l[1], now: l[3], wait: l[2] }, l[1] > 1 && i < 9 ? 'add' : undefined); });
    [['1. Role', 2, '@role', 108], ['2. Task', 3, '@task', 200], ['3. Rules', 4, '@rules', 292], ['4. Format', 7, '@format', 476]].forEach(function (r) { s += part('<rect class="hl" x="' + (CX - 6) + '" y="' + (r[3] - 6) + '" width="' + (CW + 12) + '" height="82" rx="13"/><rect class="sheet" x="' + CX + '" y="' + r[3] + '" width="' + CW + '" height="70" rx="10"/><path d="M' + CX + ',' + (r[3] + 10) + ' v50" stroke="#8DA3C4" stroke-width="4" stroke-linecap="round"/>' + text(CX + 24, r[3] + 43, r[0], B), KP({ on: r[1], now: [r[1]], wait: r[2] })); });
    s += t.duo(CX, 372, CW, 'Policy', 'Text with fees', { on: 5, now: [5], wait: '@policy' }, '#84749B');
    s += t.note(X, 622, 'From prompt_parts.py, shortened', { on: 2, wait: '@role' });
    return { s: s, dy: 4 };
  };

  // step 8: two rules, and the twenty runs with the new prompt
  S[8] = function () {
    var s = '', X = 96, V = 532, Z = 652, y = 104, H = 262, rr = function (x, i, ok, a, o) { var yy = y + 146 + i * 42; return (ok ? t.ok : t.no)(x + 40, yy - 8, o) + t.txt(x + 64, yy, a, o); };
    s += t.paper(X, y, V, H, 'A rule without a reason', RED, { on: 2, wait: 0, now: ['2@rule'] }) + t.txt(X + 26, y + 98, 'Do not promise refunds.', { on: 2, wait: '@promise' }, B);
    s += rr(X, 0, 1, 'Refunds', { on: 2, wait: '@covers' }) + rr(X, 1, 0, 'Payment dates', { on: 2, wait: '@nothing' }) + rr(X, 2, 0, 'A case that is not in the list', { on: 2, wait: '@nothing+250' });
    s += t.paper(Z, y, V, H, 'A rule with its reason', '#7FA487', { on: 0, now: ['1@reason', '3@reason'] }) + t.txt(Z + 26, y + 98, 'Only from the policy, <tspan style="font-weight:650">because fees change.</tspan>', { on: 1, wait: '@policy' });
    s += rr(Z, 0, 1, 'Refunds', { on: 3, wait: '@helps' }) + rr(Z, 1, 1, 'Payment dates', { on: 3, wait: '@helps+300' }) + rr(Z, 2, 1, 'A case that is not in the list', { on: 3, wait: '@dates' });
    s += t.win(X, 396, 700, 214, 'The new prompt, 20 times', 'qwen', { on: 4, now: ['4@prompt'], wait: '@prompt' }) + k.w8.two(X + 24, 488);
s += k.work.pr(828, 396, 356, 214, 'New prompt', 59, { on: 6, now: ['6@pull'], wait: '@kate' }) + t.txt(852, 492, 'Prompt with rules', { on: 6, wait: '@pull' }, B) + t.txt(852, 534, '<tspan style="font-weight:650;fill:#4C7A57">+ 9 lines</tspan>', { on: 6, wait: '@request' }) + t.txt(852, 576, '<tspan style="font-weight:650;fill:#8E4636">− 1 line</tspan>', { on: 6, wait: '@request+200' });
    return { s: s, dy: 6 };
  };

  // step 9: the context window fills from top to bottom
  S[9] = function () {
    var s = '', X = 640, W = 544, Y = [178, 284, 390, 496], SG = ['prompt', 'document', 'message', 'question'], M = [['System prompt', 'The four parts', 4, '@system', '#8DA3C4'], ['Policy', 'The section about late fees', 4, '@policy', '#84749B'], ['The chat so far', 'The last messages', 5, '@chat', '#8E9F66'], ['The question', 'Why was I charged a late fee?', 5, '@question', NAVY]];
    // what the model sees is a box of glass that your code fills in each call
    var L = when, d = k.d3({ id: 'k9', P: { x: X + W / 2 - 2, y: 360, rx: -7, ry: -13 }, W: W - 16, H: 496, g: { d: 96 }, cam: [2400, '60% 40%'], title: 'Context window: one call', items: M.map(function (m, i) {
      return { k: 'm' + i, t: k.signed(SG[i], m[0]), sub: m[1], w: W - 82, h: 86, c: ['violet', 'sand', 'mint', 'sky'][i], f: { d: 56, r: 16 }, x: 0, y: -150 + i * 101, z: -14, up: 200, path: [[m[2], 'drop', L(m[2], m[3], 200), 760]] }; }).concat([{ k: 'only', t: 'Only the text of this call', w: W - 82, h: 64, c: k.PALE, f: { d: 40, r: 16 }, x: 0, y: 0, z: -14, path: [[1, 'slide', L(1, '@text', 200), 700], [4, 'out', 0]], dx: -260 }]),
      more: { 6: function (mv) { if (mv) k.studio.glow('k9Gr', true, L(6, '@text', 0), 1700); } } });
    s += d.s;
    s += t.block(300, 250, 190, 120, 'Your code', t.SKY[0], t.SKY[1], { on: 1, now: ['1@code', '3@code'], wait: '@code' }, 'code') + t.ar('M502,310 H608', [620, 310], { on: 1, now: ['3@puts'], wait: '@sends' }) + t.mid(560, 294, 'sends', { on: 1, wait: '@sends' });
    s += t.duo(96, 440, 236, 'Database', 'Stays outside', { on: 2, now: ['2@database'], wait: '@database' }, RED) + t.duo(352, 440, 256, 'An earlier chat', 'Is forgotten', { on: 2, now: ['2@earlier'], wait: '@earlier' }, RED);
    s += t.who('Kate', 176, 340, 1.2, { on: 0, now: [] }) ;
    s += t.duo(96, 546, 512, 'Not in this text?', 'Then the model does not know it', { on: 6, now: ['6@fact'], wait: '@fact' }, RED);
    return { s: s, dy: 2, go: d.go };
  };

  // step 10: the section says nothing about refunds
  S[10] = function () {
    var s = '', X = 96, W = 560, Z = 690, V = 494;
    s += t.paper(X, 108, W, 260, 'Section 40 of the policy', '#84749B', { on: 0, now: ['3@section', '4@section'] }) + t.txt(X + 26, 206, 'The late fee is $25.', { on: 0, now: ['1@fee'] }) + t.txt(X + 26, 244, 'It is charged 5 days after the due date.', { on: 0 });
    s += part(k.slot(X + 26, 312, W - 52, 'Refunds: no word about them'), KP({ on: 3, off: '4@adds', wait: '@nothing' })) + part('<rect x="' + (X + 14) + '" y="272" width="' + (W - 28) + '" height="80" rx="8" fill="#EAF1E8"/>' + text(X + 26, 304, 'A customer can ask a human agent for') + text(X + 26, 338, 'a refund of one late fee each year.'), KP({ on: 4, now: ['4@rule', '5@rule'], wait: '@adds' }));
    s += t.win(Z, 108, V, 260, 'First answers, 20 times', 'qwen', { on: 1, wait: '@twenty', now: ['1@answers'] }) + msg(Z + 18, 178, ['Our policy does not allow', 'refunds of this fee.'], { on: 2, now: ['2@refund'], wait: '@policy' }, { fill: '#F6E9E3' }) + t.txt(Z + 24, 308, 'More than half: “no refund”', { on: 2, wait: '@half' }, t.BAD) + t.txt(Z + 24, 346, 'The model filled the gap', { on: 3, wait: '@filled' });
    s += t.ar('M376,380 V400', [376, 412], { on: 5, wait: 0 }, NAVY, { a: 90 }) + t.win(X, 420, 700, 190, 'With the new sentence, 20 times', 'qwen', { on: 5, now: ['5@twenty#2'], wait: 0 }) + t.runs(X + 26, 512, 'vvvvvvvvvvvvvvvvvvvv', 10, { v: [5, '@twenty#2'] }) + t.txt(X + 536, 544, '20 of 20', { on: 5, wait: '@answers' }, t.G);
    s += t.duo(824, 420, 360, 'First', 'Find the missing fact', { on: 6, now: ['6@fact'], wait: '@look' }, NAVY, 0, { on: 6, wait: '@missing' }) + t.duo(824, 528, 360, 'Then', 'Write a longer prompt', { on: 6, now: [], wait: '@before' }, '#8793AC', 0, { on: 6, wait: '@longer' });
    return { s: s, dy: 4 };
  };

  // step 11: the sizes on one scale
  S[11] = function () {
    // one call as a tray of glass: the length of each block is its number of tokens, so the question is only a thin slice
    var s = '', X = 96, L = when, u = .376, P = [['System prompt', 600, 'violet', '@system', '600', 'prompt'], ['Policy, three sections', 1500, 'sand', '@policy', '1,500', 'document'], ['The chat so far', 600, 'mint', '@chat', '600', 'message']], at = -1040 / 2 + 6, H = 138;
    var items = P.map(function (q, i) { var w = q[1] * u; at += w; return { k: 'b' + i, t: '<span style="display:inline-flex;flex-direction:column;align-items:center;gap:7px"><svg width="32" height="32" viewBox="-12 -12 24 24" style="overflow:visible">' + k.known(q[5], 0, 0, 24) + '</svg>' + q[0] + '</span>', sub: q[4], w: w - 6, h: H, c: q[2], f: { d: 60, r: 14 }, x: at - w / 2, y: 24, z: -12, up: 190, path: [[2, 'drop', L(2, q[3], 150), 760]] }; });
    items.push({ k: 'q', t: '', w: 7, h: H, c: 'blue', f: { d: 60, r: 3 }, x: at + 5, y: 24, z: -12, path: [[4, 'drop', L(4, '@ten', 200), 700]] });
    var d = k.d3({ id: 'k11', P: { x: 640, y: 236, rx: -13, ry: 0 }, W: 1064, H: 232, g: { d: 78 }, items: items, title: 'One call: example sizes, in tokens', cam: [2600, '50% 30%'] }); s += d.s;
    s += t.duo(652, 388, 532, 'The question', 'About 10, less than 1%', { on: 3, now: ['3@question', '4@ten'], wait: '@guess' }, NAVY, B, { on: 4, wait: '@ten' }) + part(label(0, 412, '?', null, { left: 1130 }), { on: 3, off: '4@ten', now: ['3@question'], wait: '@many' }) + t.ar('M1146,384 V372', [1146, 362], { on: 4, wait: '@ten' }, NAVY, { a: -90 });
    s += t.duo(X, 388, 532, 'Your code sends the other 99%', 'The answer depends on this part', { on: 5, now: ['5@code'], wait: '@code' }, NAVY, 0, { on: 5, wait: '@depends' }) + t.duo(X, 510, 1088, 'Context engineering', 'What goes into each call, and in what order', { on: 6, now: ['6@context'], wait: '@context' }, '#7FA487', {}, { on: 6, wait: '@context+500' });
    return { s: s, dy: 4, go: d.go };
  };
})();
