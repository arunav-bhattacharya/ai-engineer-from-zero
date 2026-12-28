/* Steps 1 to 9: the task of Zoe, one question to a model alone, the office (one time), one call, the prompt, the search, the tool.
   The answers of the model are real: qwen3.5:4b on a laptop (.work/story/w00/kim/run.py and evals.py). */
(function () {
  var k = KIT, S = k.S, h = k.h, t = k.z, part = k.part, text = k.text, draw = k.draw, GREEN = k.GREEN, NAVY = k.NAVY, RED = h.RED, B = h.B, L = h.L, R = h.R, KP = h.KP, C = k.tokd, G = { fill: '#E1ECE2' }, BL = { fill: '#DCE5F4' }, PB = { fill: '#F4E2DD' };

  S[2] = function () {
    var w = k.work, s = t.who('Zoe', 166, 420, 1.7, { on: 0, now: ['1@zoe', '3@zoe'] });
    s += t.card(290, 112, 440, ['Backend developer', 'Her app: BillBird, it pays bills'], { on: 0, off: 2, now: ['1@billbird'] }) + w.issue(290, 106, 440, 230, 'Build a helper', 8, { on: 2, wait: 0, now: ['2@issue'] }, { by: 'this morning', repo: 'billbird / app' }) + w.comment(306, 236, 408, 'support', [['Customers must trust it.', '', { on: 2, now: ['2@trust'], wait: '@build' }]], { on: 2, wait: '@task' });
    s += t.card(290, 354, 440, ['Knows: code, databases, servers', 'New for her: an AI model'], { on: 3, now: ['3@model'], wait: '@knows' }, '#5E9698');
    [['RAG', '@rag', '#5E9698'], ['Agents', '@agents', '#84749B'], ['Evals', '@evals', '#8E9F66']].forEach(function (q, i) {
      var x = 290 + i * 151;
      s += part(h.hl(x, 472, 138, 130) + '<rect class="sheet" x="' + x + '" y="472" width="138" height="130" rx="14"/><rect x="' + (x + 16) + '" y="488" width="44" height="8" rx="4" fill="' + q[2] + '"/>' + text(x + 16, 532, 'Guide', { c: 'k' }), KP({ on: 4, now: ['4' + q[1]], wait: L(4, '@guides') + i * 200 })) + t.txt(x + 16, 572, q[0], { on: 4, wait: q[1] }, { s: h.bold });
    });
    s += h.map(976, 306, h.dash(976 - 74, 274, 148, 64, { on: 0 }, '?'), function () { return { on: 0, empty: 1 }; });
    s += t.tag('Which one first?', 976, 508, { on: 5, now: ['5@first'], wait: '@which' }) + t.tag('One map of the field', 976, 566, { on: 5, now: ['5@map'], wait: '@map' });
    return { s: s };
  };

  S[3] = function () {
    k.dir = 'helper';
    var s = '', X = 96, W = 640, y = function (i) { return 178 + i * 40; }, q = '&gt;&gt;&gt; What is the late fee of the BillBird app?';
    s += t.term(X, 112, W, 366, 'Terminal of Zoe', { on: 0, now: ['1@terminal'] }) + t.typ('ty3', X + 12, y(0), W - 24, '$ ollama run qwen3.5:4b', { on: 1, now: ['1@model'], wait: 0 }, L(1, '@in'), 45) + t.cmd(X + 12, y(1), W - 24, '&gt;&gt;&gt; Send a message (/? for help)', { on: 1, off: 3, now: [], wait: '@laptop' });
    ['"... charges a 1% late fee ..."', '"... does not charge any late fees ..."', '"... an optional late fee of $17 ..."'].forEach(function (r, i) { var a = L(3, '@asks') + i * 1150;
      s += t.cmd(X + 12, y(1 + i * 2), W - 24, q, { on: 3, now: [], wait: a }) + t.cmd(X + 12, y(2 + i * 2), W - 24, r, { on: 3, now: ['3@gets'], wait: a + 480 }) + t.no(X + W - 40, y(2 + i * 2), { on: 4, wait: L(4, '@sounds') + i * 160 });
    });
    s += t.note(X, 510, 'Real answers, qwen3.5:4b. The app is an example.', { on: 3, wait: '@fee' });
    s += k.llm(980, 210, 1.3, 'z2', { on: 0, now: ['2@model', '4@model'] }) + t.txt(980, 364, 'Read a very large amount of text', { on: 2, wait: '@read' }, { a: 'middle' }) + t.txt(980, 398, 'Learned to write text', { on: 2, wait: '@learned' }, { a: 'middle' });
    s += t.paper(790, 418, 394, 120, 'Help page of BillBird', '#5E9698', { on: 4, now: ['4@page'], wait: '@help' }) + t.txt(816, 514, 'The late fee is 12 dollars.', { on: 4, wait: '@page' });
    s += t.block(X, 572, 300, 64, 'The model alone', '#F6E9E3', '#C79C8C', { on: 5, now: ['5@alone'], wait: '@model' }, 'llm') + t.ar('M410,604 H470', [482, 604], { on: 5, wait: '@engineer' }) + t.block(496, 572, 688, 64, 'An AI engineer builds the rest of the product', '#E3EFE3', '#7FA487', { on: 5, now: ['5@engineer'], wait: '@engineer' });
    return k.typed({ s: s }, 5);
  };

  S[4] = function () {
    var x = 690, w = 490, s = h.office(R, { on: 0, now: [] });
    s += h.desk(R, 0, { on: 0, off: '1@sends' }) + h.desk(R, h.W1, { on: 1, off: '2@another', now: ['1@worker'], wait: '@sends' }) + h.desk(R, h.W2, { on: 2, now: ['2@person', '5@worker'], wait: '@another' });
    // the work waits in a pile; at 4.5 a customer stands at the desk; at 4.6 the office puts the task note and the binder on the desk
    s += h.thing('PaperStack', R, 74, 22, 0, { on: 1, wait: '@much', now: ['1@much'] }, {}, 1.3) + h.who(R, 2, -44, h.CU, { on: 5, wait: 0, now: ['5@customer'] }) + h.onDesk('Sheet', R, 8, 0, { on: 6, wait: '@give', now: ['6@give'] }, {}, .5) + h.onDesk('Binder', R, 20, 6, { on: 6, wait: '@all', now: ['6@all'] }, { h: 6 }, .6);
    s += h.ltag('Worker of one day', 270, 606, { on: 1, off: '2@another', now: ['1@worker'], wait: '@worker' }) + h.ltag('Another worker, next day', 240, 606, { on: 2, now: ['2@another'], wait: '@another' });
    s += t.card(x, 118, w, ['Too much work', 'An agency sends a worker each day'], { on: 1, now: ['1@agency'], wait: '@much' }, '#5E9698');
    s += h.paper(x, 240, w, 226, 'The worker of today', '#7F93B2', { on: 3, now: ['3@person'], wait: 0 });
    [['Reads fast, writes well', 1, 3, '@reads'], ['Knows the company', 0, 4, '@company'], ['Knows about yesterday', 0, 4, '@yesterday']].forEach(function (q, i) { var y = 340 + i * 46, o = { on: q[2], wait: q[3] }; s += h.row(x, y, w, q[0], '', Object.assign({ now: [q[2] + q[3]] }, o)) + (q[1] ? t.ok : t.no)(x + w - 44, y - 8, o); });
    s += h.msg(x, 492, ['What is the late fee?'], { on: 5, now: ['5@customer'], wait: '@late' }, BL) + h.tag('Can only guess', x + 380, 515, { on: 5, now: ['5@guess'], wait: '@guess' });
    s += h.tag('The office must give all that is needed', x + w / 2, 590, { on: 6, now: ['6@office'], wait: '@office' });
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 50, H = 69, C1 = 260, C2 = 684, SG = ['llm', 'prompt', 'find', 'tool', 'test', 'log', 'settings'], ST = function (d) { return '<rect class="sheet" x="154" y="-23" width="52" height="46" rx="4"/>' + d; }, ln = function (d, c) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#8793AC') + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'; }, P = [
      [k.ink.portrait(180, 27, .62, 'Max', 1, {}), 'The worker of today', 'The model', 1, '@model', '@partner'],
      [ST(ln('M163,-10 h34 M163,0 h34 M163,10 h20')), 'The task note', 'Prompt: says what to do', 2, '@note', '@prompt'],
      ['<g transform="translate(180 8)">' + draw('Binder', 0, 0, .62, { h: 6 }) + '</g>', 'The binder, at the right page', 'RAG: finds the right text', 3, '@binder', '@rag'],
      [ST('<rect x="163" y="-13" width="9" height="9" fill="none" stroke="#8793AC" stroke-width="2.4"/><rect x="163" y="3" width="9" height="9" fill="none" stroke="#8793AC" stroke-width="2.4"/>' + ln('M180,-8 h18 M180,8 h18')), 'The request form', 'Tool: your code does the work', 4, '@form', '@tool'],
      [ST(ln('M163,-8 l5,5 l8,-9', GREEN) + ln('M183,-7 h14 M183,9 h14') + ln('M164,5 l9,9 m0,-9 l-9,9', RED)), 'The review of the work', 'Evals: tests for the answers', 5, '@review', '@evals'],
      [ST(ln('M163,-13 h34 M163,-4 h34 M163,5 h34 M163,14 h34', '#5E9698')), 'The log book', 'Production: records each step', 6, '@log', '@production'],
      ['<g transform="translate(180 12)">' + draw('Books', 0, 0, .8) + '</g>', 'The training course', 'Fine-tuning: changes the model', 7, '@course', '@tuning']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 7 * H + 4) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C1, Y + 33, 'In the office', B) + text(C2, Y + 33, 'In the software', B), KP({ on: 0 }));
    P.forEach(function (r, i) { var y = Y + HD + 2 + i * H + H / 2;
      if (i) s += t.path('M' + (X + 24) + ',' + (y - H / 2) + ' H' + (X + W - 24), { on: 0 }, '#E3E7EF');
      s += part('<g transform="translate(0 ' + y + ')">' + r[0] + '</g>' + text(C1, y + 8, r[1]), KP({ on: i ? 1 : 0, wait: i ? L(1, '@office') + i * 160 : 0 })) + t.ar('M590,' + y + ' H650', [662, y], { on: r[3], wait: i === 6 ? '@course' : r[4] });
      s += part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (y - 24) + '" width="' + (i ? 480 : 184) + '" height="48" rx="8"/>' + k.known(SG[i], C2 + 14, y, 36) + text(C2 + 44, y + 8, r[2]), KP({ on: r[3], now: [r[3] + r[5]].concat(i ? [] : ['8@model']), wait: i === 6 ? '@fine' : r[5] })); });
    s += t.ltag('Does not learn from a day', 866, Y + HD + 2 + H / 2, { on: 8, now: ['8@model'], wait: '@model' });
    return { s: s };
  };

  S[6] = function () {
    var v = k.studio, s = '', TK = ['Your', 'bill', 'is', 'due', 'on', 'the'], TW = TK.map(function (q) { return Math.round(k.tw2(q, 24, 600)) + 32; }), LX = 112, TX = [], x = LX, SW = 96; TW.forEach(function (q) { TX.push(x + q / 2); x += q + 6; });
    var SX = x + SW / 2, R = x + SW + 16, e = R - 74, TP = { x: (96 + R) / 2, y: 168, rx: -14, ry: -7 }, at = function (cx, more) { return v.on(TP, Object.assign({ x: cx - TP.x, y: 1, z: -14 }, more)); };
    s += v.scene(v.shade('k6f', R - 60, 40, .14) + v.glass('k6w', R - 96, 88, '', { d: 66, r: 22, e: 7 }) + TK.map(function (q, i) { return v.solid('k6t' + i, q, TW[i], 54, 'sky', { d: 38, fs: 24, r: 10 }); }).join('') + v.solid('k6q', '?', SW, 54, 'white', { d: 38, fs: 26, r: 10 }) + v.solid('k6p', '15th', SW, 54, 'blue', { d: 38, fs: 24, r: 10 }), { on: 0 }, 'k6c', [2600, '34% 22%']);
    s += k.llm(1010, 168, 1.2, 'n4', { on: 0, now: ['1@model', '2@model', '4@model'] }) + t.ar('M926,168 H' + (e + 124), [e + 112, 168], { on: 2, wait: '@answer' }, GREEN, { a: 180 });
    s += h.tag('One block = one token', 236, 252, { on: 3, now: ['3@token'], wait: '@token' });
    s += t.paper(96, 296, 610, 258, 'Chance of the next token', '#5E9698', { on: 4, now: ['4@probability'], wait: '@probability' });
    [['15th', .3], ['1st', .2], ['last', .08]].forEach(function (q, i) { var y = 396 + i * 54, o = { on: 4, wait: L(4, '@probability') + 200 + i * 260 }; s += t.txt(192, y + 8, q[0], o, { a: 'end' }) + h.bar(210, y - 17, 1280 * q[1], 34, o, '#A9B5CD') + t.txt(224 + 1280 * q[1], y + 8, Math.round(q[1] * 100) + '%', o); });
    s += h.bar(210, 379, 1280 * .3, 34, { on: 5, wait: '@picked' }) + t.note(96, 590, 'Example numbers', { on: 4, wait: '@probability' });
    [['Run 1', '15th', '@picked'], ['Run 2', '1st', '@another']].forEach(function (q, i) { var y = 372 + i * 60, z = k.words(846, y, ['due on the'], {})[0], o = { on: 5, wait: L(5, q[2]) + 200 }; s += t.txt(760, y + 8, q[0], o) + part(z.s, KP(o)) + h.tag(q[1], z.x + z.w + 52, y, Object.assign({ now: ['5' + q[2]] }, o)); });
    s += t.card(760, 484, 424, ['One question, three answers', '1% fee. No fee. $17 fee.'], { on: 6, now: ['6@three'], wait: '@three' });
    var up = { x: SX, y: 0, o: 0 };
    function rest(n) { v.move('k6f', false, [[0, { x: TP.x, y: 226, z: -60 }]]); v.move('k6w', false, [[0, TP]]); TK.forEach(function (q, i) { v.move('k6t' + i, false, [[0, i < 2 || n > 1 ? at(TX[i]) : up]]); }); v.move('k6q', false, [[0, n > 1 && n < 5 ? at(SX) : up]]); v.move('k6p', false, [[0, n > 4 ? at(SX) : up]]); }
    var go = {}; [0, 1, 3, 6].forEach(function (n) { go[n] = function (m) { rest(n); if (n > 1) return; [0, 1].forEach(function (i) { v.move('k6t' + i, false, [[0, n ? at(TX[i]) : up]]); if (n && m) v.move('k6t' + i, true, v.drop(at(TX[i]), L(1, ['@look', '@call'][i], 0), 460, 36)); }); }; });
    go[2] = function (m) { rest(2); if (!m) return; var a = L(2, '@writes', 0); TK.forEach(function (q, i) { if (i > 1) v.move('k6t' + i, true, v.drop(at(TX[i]), a + (i - 2) * 480, 460, 36)); }); v.move('k6q', true, v.drop(at(SX), a + 4 * 480 + 200, 460, 36)); };
    go[4] = function () { rest(4); };
    go[5] = function (m) { rest(5); if (!m) return; var a = L(5, '@picked', 150); v.move('k6q', true, [[0, at(SX)], [a, at(SX), v.IN], [a + 300, at(SX, { y: -96, z: 40, o: 0 })]]); v.move('k6p', true, v.drop(at(SX), a + 240, 560, 40)); };
    return { s: s, dy: 10, go: go };
  };

  S[7] = function () {
    var s = '', X = 96, W = 404, Z = 806, ZW = 378;
    s += t.win(X, 112, W, 214, 'Call 1', 'request', { on: 0, now: ['1@call'] }) + h.msg(0, 178, ['My name is Zoe.'], { on: 1, wait: '@name' }, { right: X + W - 18 }) + h.msg(X + 18, 246, ['Hello Zoe!'], { on: 1, wait: L(1, '@call') }, G);
    s += t.win(X, 366, W, 214, 'Call 2', 'request', { on: 2, now: ['2@call'], wait: '@call' }) + h.msg(0, 432, ['What is my name?'], { on: 2, now: ['2@what'], wait: '@what' }, { right: X + W - 18 });
    s += k.llm(654, 332, 1.1, 'n5', { on: 0, now: ['4@model', '5@model', '7@model'] }) + t.ar('M508,232 C560,232 556,300 574,300', [586, 300], { on: 1, wait: '@model' }) + t.ar('M508,470 C560,470 556,364 574,364', [586, 364], { on: 2, wait: '@what' });
    s += h.tag('?', X + 50, 526, { on: 3, off: '4@cannot', now: [3], wait: '@guess' }) + h.msg(X + 18, 502, ['I cannot tell you your name.'], { on: 4, now: ['4@cannot'], wait: '@cannot' }, PB);
    s += h.tag('Starts from zero', 654, 480, { on: 5, now: ['5@zero'], wait: '@zero' });
    s += t.win(Z, 112, ZW, 374, 'Call 3: the whole chat', 'request', { on: 6, now: ['6@keeps'], wait: '@code' });
    [['My name is Zoe.', 1], ['Hello Zoe!', 0], ['What is my name?', 1], ['Your name is Zoe.', 0]].forEach(function (q, i) { var o = { on: i < 3 ? 6 : 7, now: i < 3 ? ['6@sends'] : ['7@answers'], wait: i < 3 ? L(6, '@keeps') + i * 250 : '@answers' }; s += h.msg(Z + 18, 178 + i * 74, [q[0]], o, q[1] ? { right: Z + ZW - 18 } : G); });
    s += t.ar('M798,330 H736', [724, 330], { on: 6, wait: '@sends' }, NAVY, { a: 180 });
    s += h.tag('More text costs more', Z + ZW / 2, 530, { on: 8, now: ['8@costs'], wait: '@costs' }) + h.tag('Send only what helps', Z + ZW / 2, 590, { on: 8, now: ['8@helps'], wait: '@only' }) + t.note(X, 622, 'Real answers, shortened', { on: 1, wait: '@call' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 96, W = 700, y = function (i) { return 188 + i * 38; }, n = 0;
    s += t.ide(X, 112, W, 480, 'prompt.md', { on: 3, wait: 0, now: ['3@file', '8@file'] });
    s += t.block(X, 200, 180, 72, 'Your code', '#DCE5F4', '#8DA3C4', { on: 1, off: 3, now: ['1@code'], wait: '@code' }, 'source') + t.ar('M284,236 H332', [344, 236], { on: 1, off: 3, wait: '@sends' }) + t.block(358, 200, 170, 72, 'Prompt', '#E3EFE3', '#7FA487', { on: 0, off: 3, now: ['1@prompt', '2@prompt'] }, 'prompt') + t.ar('M536,236 H584', [596, 236], { on: 1, off: 3, wait: '@sends' }) + t.block(610, 200, 180, 72, 'Model', '#E4DCEB', '#A08FB5', { on: 1, off: 3, now: ['1@model', '2@model'], wait: '@model' }, 'llm');
    [[C.k('Task:'), 'Answer questions about bills', 3, '@task'], ['', 'of the BillBird app.', 3, '@answer'], 0, [C.k('Rules:'), 'Use only the FACTS.', 4, '@rules'], ['', 'Write one or two short sentences.', 4, '@short'], 0, [C.k('Not sure:'), 'If the FACTS do not have', 5, '@what'], ['', 'the answer, say: "I am not sure.', 5, '@sure'], ['', 'Please ask our support team."', 5, '@sure'], 0, [C.k('FACTS:'), '', 6, '@facts']].forEach(function (r, i) {
      if (!r) return; s += t.src(X + 12, y(i), W - 24, i + 1, r[0] + (r[1] ? '<tspan x="' + (X + 12 + 58 + 132) + '">' + r[1] + '</tspan>' : ''), { on: r[2], now: [r[2] + r[3]], wait: r[3] }); });
    s += part('<rect x="' + (X + 202) + '" y="' + (y(10) - 16) + '" width="380" height="32" rx="6" fill="none" stroke="#7A7E85" stroke-width="1.8" stroke-dasharray="6 6"/><text class="onb k" x="' + (X + 392) + '" y="' + (y(10) + 7) + '" text-anchor="middle">still empty</text>', KP({ on: 6, wait: '@empty' }));
    s += t.card(836, 112, 348, ['The first prompt', 'What is the late fee?'], { on: 2, now: ['2@question'], wait: '@first' }, RED) + t.txt(836, 246, 'The model guesses the rest', { on: 2, wait: '@guess' });
    s += k.work.phone(878, 266, 264, { on: 7, now: [], wait: 0 }, { h: 268, name: 0 }) + k.work.chat(878, 266, 264, [{ me: 1, t: 'What is the late fee?', o: { on: 7, wait: '@late' } }, { t: 'I am not sure. Please ask our support team.', o: { on: 7, now: ['7@sure'], wait: '@guess' } }], { at: 52 });
    s += t.block(836, 548, 348, 60, 'prompt.md in Git', '#F0EDE6', '#B9AE9C', { on: 8, now: ['8@git'], wait: '@git' }, 'git') + t.note(836, 638, 'Real answer, qwen3.5:4b', { on: 7, wait: '@sure' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', F = [['fees.md', 'Late fees', '0.71  -0.32  0.15 ...'], ['autopay.md', 'Autopay', '-0.18  0.64  0.09 ...'], ['dates.md', 'Bill dates', '0.22  0.11  -0.57 ...']], v = k.studio, KX = 484, PG = 196, Y = function (i) { return 170 + i * 72; };
    F.forEach(function (q, i) { var y = 142 + i * 72, o = { on: 3, wait: L(3, '@divides') + i * 220 };
      s += t.ar('M304,' + (y + 28) + ' H348', [360, y + 28], o);
      s += t.ar('M602,' + (y + 28) + ' H646', [658, y + 28], { on: 4, wait: L(4, '@list') + i * 220 }) + part('<rect class="hl" x="664" y="' + (y + 2) + '" width="302" height="52" rx="8"/>' + k.mono(676, y + 36, q[2]), KP({ on: 4, now: ['4@numbers'], wait: L(4, '@list') + i * 220 })); });
    s += t.txt(96, 122, 'Help pages', { on: 0 }, B) + t.txt(374, 122, 'Chunks', { on: 3, wait: '@divides' }, B) + t.txt(676, 122, 'Meaning as numbers', { on: 4, wait: '@list' }, B) + h.ltag('Nearest', 980, 170, { on: 5, now: ['5@nearest'], wait: '@nearest' }) + t.note(980, 322, 'Example numbers', { on: 4, wait: '@numbers' });
    s += t.block(980, 214, 204, 72, 'RAG', '#E3EFE3', '#7FA487', { on: 2, now: ['2@rag'], wait: '@rag' }, 'find');
    s += t.txt(96, 410, 'Question', { on: 5, wait: '@question' }, B) + h.msg(96, 426, ['What is the late fee?'], { on: 5, now: ['5@question'], wait: '@question' }, BL);
    s += t.ar('M396,449 H434', [446, 449], { on: 6, wait: '@puts' }) + t.txt(470, 400, 'Prompt', { on: 6, wait: '@puts' }, B) + t.txt(470, 598, 'Facts: the late fee is 12 dollars.', { on: 6, now: [], wait: '@facts' });
    var TP = { x: 680, y: 488, rx: -14, ry: -7 }, at = function (x) { return v.on(TP, { x: x, y: 1, z: -16 }); }, sol = function (id, name, w, hh, c, d) { return v.solid('k9' + id, name, w, hh, c, { d: d || 38, fs: 24, r: 11 }); };
    s += v.scene(F.map(function (q, i) { return sol('p' + i, k.signed('document', q[0]), 196, 50, 'sand') + sol('c' + i, k.signed('chunk', q[1]), 208, 50, 'sky'); }).join(''), { on: 0 }, 'k9s', [2600, '28% 30%']) + v.scene(v.shade('k9f', 460, 44, .14) + v.glass('k9w', 432, 104, '', { d: 74, r: 24, e: 7 }) + sol('r', k.signed('prompt', 'Rules', 22), 106, 66, 'violet', 46) + sol('q', k.signed('question', 'Question', 22), 146, 66, 'sky', 46), { on: 6, wait: '@puts' }, 'k9t', [2600, '53% 67%']) + v.scene(sol('n', k.signed('chunk', 'Late fees', 22), 148, 66, 'blue', 46), { on: 6 }, 'k9u', [2600, '53% 67%']);
    s += t.ltag('Never read this page', 902, 576, { on: 1, off: 2, now: ['1@never'], wait: '@never' }) + k.llm(1010, 450, .72, 'n8', { on: 1, now: ['1@model', '2@model', '7@model', '8@model'], wait: '@model' }) + t.ar('M914,456 H942', [954, 456], { on: 7, wait: '@model' });
    s += h.msg(912, 556, ['The late fee is $12.'], { on: 7, now: ['7@twelve'], wait: '@answers' }, G) + t.ltag('The same model', 96, 512, { on: 8, now: ['8@change'], wait: '@model' }) + t.ltag('Only its text is new', 96, 568, { on: 8, now: ['8@text'], wait: '@only' });
    var pose = function (x, i, z) { return { x: x, y: Y(i), z: z || 0, rx: -12, ry: -9 }; }, gone = { x: 484, y: 0, o: 0 }, NP = at(130);
    function rest(n) { F.forEach(function (q, i) { v.move('k9p' + i, false, [[0, pose(PG, i)]]); v.move('k9c' + i, false, [[0, n < 3 ? gone : pose(KX, i, n > 4 && !i ? 46 : 0)]]); }); v.move('k9f', false, [[0, { x: 690, y: 558, z: -60 }]]); v.move('k9w', false, [[0, TP]]); v.move('k9r', false, [[0, at(-148)]]); v.move('k9q', false, [[0, at(-20)]]); v.move('k9n', false, [[0, n > 5 ? NP : gone]]); }
    var go = {}; [0, 1, 2, 4, 7, 8].forEach(function (n) { go[n] = function (m) { rest(n); if (n === 1 && m) { var a = L(1, '@fee', 0); v.move('k9p0', true, [[0, pose(PG, 0)], [a, pose(PG, 0), v.OUT], [a + 380, pose(PG, 0, 60), v.IO], [a + 1500, pose(PG, 0, 60), v.IO], [a + 1900, pose(PG, 0)]]); } }; });
    go[3] = function (m) { rest(3); if (m) F.forEach(function (q, i) { var a = L(3, '@divides') + i * 220, p = pose(PG, i, -6); v.move('k9c' + i, true, [[0, Object.assign({}, p, { o: 0 })], [a, Object.assign({}, p, { o: 0 }), v.IO], [a + 760, pose(KX, i)]]); }); };
    go[5] = function (m) { rest(5); if (m) { var a = L(5, '@nearest', 100); v.move('k9c0', true, [[0, pose(KX, 0)], [a, pose(KX, 0), v.OUT], [a + 460, pose(KX, 0, 46)]]); } };
    go[6] = function (m) { rest(6); if (!m) return; var a = L(6, '@puts', 0), c = Math.max(a + 900, L(6, '@chunk', 0)), p = pose(KX, 0, 60);
      v.move('k9r', true, v.drop(at(-148), a + 200, 520, 90)); v.move('k9q', true, v.drop(at(-20), a + 420, 520, 90));
      v.move('k9n', true, [[0, Object.assign({}, p, { s: .9, o: 0 })], [c, Object.assign({}, p, { s: .9, o: 0 }), v.IO], [c + 620, { x: 660, y: 330, z: 150, rx: -8, ry: -8, rz: 4 }, v.IN], [c + 1100, NP]]); };
    return { s: s, go: go };
  };

  S[10] = function () {
    var s = '', X = [170, 500, 830, 1100], N = [['Customer', '#F0EDE6', '#B9AE9C', 'person'], ['Code of Zoe', '#DCE5F4', '#8DA3C4', 'source'], ['Model', '#E2D8EC', '#A394B8', 'llm'], ['Database', '#E3EFE3', '#7FA487', 'database']], NW = [160, 206, 148, 166];
    N.forEach(function (n, i) { s += t.path('M' + X[i] + ',170 V636', { on: 0 }, '#D3D8E3') + t.block(X[i] - NW[i] / 2, 112, NW[i], 56, n[0], n[1], n[2], { on: 0, now: [['1@customer'], ['5@code', '6@code'], ['2@model', '4@model', '8@model'], ['7@database']][i] }, n[3]); });
    var go = function (a, b, y, s1, o, back) { var d = b > a ? 1 : -1; return t.ar('M' + (X[a] + d * 6) + ',' + y + ' H' + (X[b] - d * 20), [X[b] - d * 8, y], o, back ? GREEN : NAVY, d > 0 ? {} : { a: 180 }) + part(text((X[a] + X[b]) / 2, y - 12, s1, { a: 'middle' }), KP(o)); };
    s += go(0, 1, 218, 'Did my payment go through?', { on: 1, now: ['1@payment'], wait: '@payment' });
    s += h.tag('No help page knows this', 965, 218, { on: 2, off: 7, now: ['2@page'], wait: '@page' });
    s += go(1, 2, 274, 'Question, tool description', { on: 3, now: ['3@description'], wait: '@model' });
    s += go(2, 1, 330, 'Request: status of P-123', { on: 4, now: ['4@request'], wait: '@replies' }, 1);
    s += h.tag('Cannot run it', 965, 330, { on: 5, off: 7, now: ['5@cannot'], wait: '@cannot' });
    s += t.block(X[1] - 150, 362, 300, 54, 'Check: own payment', '#fff', '#8DA3C4', { on: 6, now: ['6@checks'], wait: '@checks' }) + t.ok(X[1] + 176, 389, { on: 6, wait: '@belongs' });
    s += go(1, 3, 462, '', { on: 7, now: ['7@reads'], wait: '@reads' }) + t.txt(665, 450, 'Status of P-123?', { on: 7, wait: '@reads' }, { a: 'middle' }) + go(3, 1, 516, '', { on: 7, wait: '@database' }, 1) + t.txt(665, 504, 'Paid, October 20', { on: 7, wait: '@database' }, { a: 'middle' });
    s += go(1, 2, 570, 'Result: paid', { on: 7, now: ['7@result'], wait: '@sends' }) + go(2, 0, 624, '', { on: 8, now: ['8@answers'], wait: '@answers' }, 1) + t.txt(335, 612, 'Yes, it went through', { on: 8, wait: '@yes' }, { a: 'middle' });
    return { s: s, dy: 0 };
  };
})();
