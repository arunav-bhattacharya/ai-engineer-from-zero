/* Steps 2 to 9: the wrong alarm, three questions, the recipe card, the same steps for a prompt, the file with the builder, the template and its slots */
(function () {
  var k = KIT, S = k.S, h = k.h, w = k.work, d = k.dn, v = k.studio, KP = w.KP, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = h.B, C = k.tokd, R = h.R, RED = h.RED, NONE = { x: 0, y: 0, o: 0 };
  var BR = { s: 'font-weight:650;fill:#8E4636' }, GR = { s: 'font-weight:650;fill:#4C7A57' };

  // step 2: the ticket, the reply, the log, the settings page
  S[2] = function () {
    var s = '', X = 584, W = 600, y = function (i) { return 178 + i * 31; }, J = function (a, b, c) { return C.p('"' + a + '"') + ': ' + C.s('"' + b + '"') + (c ? ',' : ''); };
    s += w.who('Sam', 150, 330, 1.5, { on: 0, now: ['1@sam', '6@sam'] }) + w.phone(252, 104, 290, { on: 0, now: ['1@customer'] }, { h: 300, name: 'Support' }) + w.chat(252, 104, 290, [{ me: 1, t: 'I cannot log in to the app at all.', o: { on: 1, now: ['2@ticket'], wait: '@wrote' } }]);
    s += w.ide(X, 112, W, 226, 'The reply of the model', { on: 3, now: ['3@model'], wait: '@model' }) + w.src(X + 8, y(0), W - 16, 1, '{', { on: 3, wait: '@fields' }) + w.src(X + 8, y(1), W - 16, 2, '  ' + J('issue', 'Unable to log into app at all', 1), { on: 3, now: ['3@issue'], wait: '@issue' }) + w.src(X + 8, y(2), W - 16, 3, '  ' + J('amount', 'unknown', 1), { on: 3, now: ['3@amount', '4@unknown'], wait: '@amount' });
    s += w.src(X + 8, y(3), W - 16, 4, '  ' + J('reference', 'app'), { on: 3, now: ['3@number'], off: '4@app', wait: '@payment', cls: 'code dark plain' }) + w.src(X + 8, y(3), W - 16, 4, '  ' + J('reference', 'app'), { on: 4, now: ['4@app'], wait: '@app' }, 'del') + w.src(X + 8, y(4), W - 16, 5, '}', { on: 3, wait: '@fields' });
    s += w.term(X, 366, W, 112, 'Log of the app, an example', { on: 5, now: ['5@log'], wait: '@log' }) + w.cmd(X + 8, 428, W - 16, 'alarm written   form: ok', { on: 5, wait: '@calls' }) + w.cmd(X + 8, 458, W - 16, 'errors: 0', { on: 5, now: ['5@error'], wait: '@error' });
    s += w.win(252, 504, 932, 126, 'Settings: the prompt for alarms', 'settings', { on: 6, now: ['6@settings'], wait: '@prompt' }) + w.txt(276, 602, 'Write an alarm from this ticket ...', { on: 6, wait: '@text' }) + w.txt(1132, 602, 'History: none', { on: 6, wait: '@history' }, { a: 'end', s: BR.s });
    return { s: s, dy: -4 };
  };

  // step 3: for code there is an answer, for the prompt there is none
  S[3] = function () {
    var s = d.table(96, 112, 1088, [124, 508, 846], ['', 'For code', 'For this prompt'], [
      [['Which text made this?', 1, '@which', B], ['The commit in git', 4, '@code', GR], ['The log does not say it', 1, '@not', BR]],
      [['What else did it break?', 2, '@what', B], ['Tests run each time', 4, '@answer', GR], ['Nobody ran a test', 2, '@nobody', BR]],
      [['What was the old text?', 3, '@what', B], ['git keeps each version', 4, '@questions', GR], ['The page keeps no copy', 3, '@keeps', BR]]], { h: 92 });
    s += w.who('Sam', 150, 576, 1.2, { on: 0, now: ['1@sam'] }) + d.duo(300, 492, 884, 'A prompt changes the app, like code', 'So it gets a version, a test and a history too', { on: 5, now: ['5@prompt'], wait: '@prompt' }, NAVY, { on: 5, wait: '@same' });
    return { s: s };
  };

  // step 4: one card on the fridge
  S[4] = function () {
    var s = h.kitchen(['1@sam', '3@he'], null, { on: '3@so', off: 4 }), X = 740, W = 430, Y = 112, f = 470;
    s += h.fr(3, { on: 0 }) + h.recipe(X, Y, W, 0, RED, { on: 1, now: ['1@recipe'], wait: '@card' }) + h.row(X, Y + 152, W, 'Water', '300 g', { on: 1, off: '3@writes', wait: '@card' }) + h.row(X, Y + 152, W, 'Water', '350 g', { on: 3, now: ['3@water'], wait: '@writes' });
    s += h.onT('DoughBowl', -18, 0, { on: 1, wait: '@dough' }) + h.food('Loaf', X + 70, f, 2, { on: 2, now: ['3@bread', '4@bread'], wait: '@bread' }, 'Bread') + h.food('Rolls', X + 214, f, 2, { on: 2, wait: '@rolls' }, 'Rolls') + h.food('DoughPizza', X + 358, f, 2, { on: 2, off: '4@but', wait: '@pizza' }) + h.txt(X + 358, f + 58, 'Pizza', { on: 2, wait: '@pizza' }, { a: 'middle' }) + h.pic('DoughPizza', X + 358, f, 2, { on: 4, now: ['4@pizza'], wait: L(4, '@but') + 350 }, { bad: 1 }, 24);
    s += h.txt(X + 70, f + 92, 'too dry', { on: 3, off: '4@good', wait: '@dry' }, { a: 'middle', s: BR.s }) + h.txt(X + 70, f + 92, 'good', { on: 4, wait: L(4, '@good') + 300 }, { a: 'middle', s: GR.s }) + h.txt(X + 358, f + 92, 'sticks', { on: 4, wait: '@sticks' }, { a: 'middle', s: BR.s });
    s += h.tag('Sam', 216, 610, { on: 0, now: ['1@sam', '3@he'] }) + h.ltag('Old amount: gone', X, 610, { on: 5, now: ['5@gone'], wait: '@old' }) + h.note(X + W, 378, 'Example numbers', { on: 1, wait: '@card' }, 'end');
    return { s: s };
  };

  // step 5: a second card, and all three from one dough
  S[5] = function () {
    var s = h.kitchen(['1@sam', '2@he', '3@he'], null, { on: '4@card' }), X = 720, W = 226, Z = 962, f = 440, at = [X + 74, X + 234, X + 394];
    var wr = function (x, no, val, o, n) { return h.paper(x, 116, W, 190, 'Card ' + no, no === 3 ? RED : h.TEAL, Object.assign({}, o, { now: n })) + h.row(x, 216, W, 'Water', val, o) + h.row(x, 266, W, 'Salt', '10 g', o); };
    s += h.fr(3, { on: 0, off: '4@goes' }) + h.fr(4, { on: 4, wait: L(4, '@goes') + 400 }) + h.onT('Sheet', 16, 0, { on: 2, off: '4@goes', wait: '@makes' }, { k: .55 }) + h.onT('DoughBowl', -18, 0, { on: 3, wait: '@bakes' });
    s += wr(X, 3, '300 g', { on: 0 }, ['1@three', '4@three#2']) + wr(Z, 4, '350 g', { on: 2, wait: '@second' }, ['2@four', '3@four', '4@four']) + h.tag('Sam', 216, 610, { on: 0, now: ['1@sam', '2@he', '3@he'] });
    s += h.note(X, 340, 'Example numbers', { on: 0 }) + [['Loaf', 'Bread', '@bread'], ['Rolls', 'Rolls', '@rolls'], ['DoughPizza', 'Pizza', '@pizza']].map(function (q, i) { return h.food(q[0], at[i], f, 1.9, { on: 3, now: ['3' + q[2]], wait: q[2] }, q[1]) + h.ok(at[i] + 52, f - 34, { on: 4, wait: L(4, '@good') + i * 160 }); }).join('');
    s += h.card(Z, 532, 226, ['Card 4', 'on the fridge'], { on: 4, now: ['4@fridge'], wait: '@fridge' }, GREEN) + h.card(X, 532, 226, ['Card 3', 'in the drawer'], { on: 4, now: ['4@drawer'], wait: '@drawer' }, RED);
    return { s: s };
  };

  // step 6: each part of the kitchen gets its partner
  S[6] = function () {
    var s = '', Y = 112, H = 128, P = [['Card on the fridge', 'Sam cooks with it', 'The live version', 'The app sends this prompt', 1, '@card', '@live'], ['The second card', 'It has the number four', 'A new version', 'A copy with its own number', 2, '@second', '@version'], ['Bread, rolls and pizza', 'All three from one dough', 'The golden set', 'Saved cases, run after each change', 3, '@bread', '@golden'], ['The drawer', 'The old card stays there', 'Your repo', 'git keeps each old text', 4, '@drawer', '@repo']];
    P.forEach(function (p, i) { var y = Y + i * H; s += d.duo(96, y, 440, p[0], p[1], { on: i ? p[4] : 0, now: [p[4] + p[5]], wait: p[5] }, '#C79C8C', {}, { c: 'k' }) + w.ar('M552,' + (y + 47) + ' H656', [668, y + 47], { on: p[4], wait: p[6] }) + k.duoI(['prompt', 'prompt', 'test', 'branch'][i], 684, y, 500, p[2], p[3], { on: p[4], now: [p[4] + p[6]], wait: p[6] }); });
    return { s: s };
  };

  // step 7: the file, and the builder that joins the rules and the ticket
  S[7] = function () {
    var s = '', X = 96, W = 616, y = function (i) { return 182 + i * 34; }, GX = 926, P = { x: GX, y: 298, rx: -10, ry: -15 };
    var code = [['VERSION = ' + C.n('3'), '2@version', 2], ['SYSTEM = ' + C.s('"""You are a support analyst ...'), '2@text', 2], [C.s('Use only facts in the ticket. ...'), '4@rules', 2], [C.s('Write "unknown" for any missing fact.'), '1@rule', 2], [C.s('Reply with JSON only ..."""'), '', 2], [C.k('def') + ' ' + C.f('build') + '(ticket):', '2@builder', 2], ['    ' + C.k('if') + ' ' + C.k('not') + ' ticket.strip():', '5@empty', 5], ['        ' + C.k('raise') + ' ValueError(' + C.s('"ticket is empty"') + ')', '5@stops', 5], ['    ' + C.k('return') + ' SYSTEM, [{' + C.s('"content"') + ': user, ...}]', '3@returns', 3]];
    s += w.ide(X, 112, W, 394, 'prompts/ticket_summary.py', { on: 0, now: ['1@file'] }); code.forEach(function (c, i) { s += w.src(X + 8, y(i), W - 16, i + 1, c[0], { on: 0, now: c[1] ? [c[1]] : [] }); });
    s += w.note(X, 536, 'Shortened. The full file is on the page', { on: 2, wait: '@file' });
    // a frame of glass with room for the two parts
    s += w.txt(GX, 126, 'The finished prompt', { on: 3, wait: '@finished' }, { a: 'middle', s: h.B.s });
    s += v.scene(v.shade('b7u', 420, 60, .16) + v.solid('b7r', 'Fixed rules', 292, 150, 'violet', { d: 50, fs: 27, sub: 'version 3' }) + v.solid('b7t', k.signed('ticket', 'The ticket', 30), 292, 88, 'sky', { d: 50, fs: 27 }) + v.solid('b7e', 'empty', 200, 60, 'clay', { d: 34, fs: 28 }) + v.glass('b7w', 336, 292, '', { d: 74, r: 26, e: 8 }), { on: 2, wait: 0 }, 'b7c', [2600, '75% 40%']);
    s += w.ltag('first', 1112, 250, { on: 4, now: ['4@first'], wait: '@first' }) + w.ltag('last', 1112, 376, { on: 4, now: ['4@last'], wait: '@last' });
    s += w.chip(744, 522, 440, 'ValueError: ticket is empty', { on: 5, off: 6, wait: '@stops' }) + w.chip(744, 506, 440, 'ValueError: ticket is empty', { on: 6, wait: 0 }) + w.pr(744, 540, 440, 104, 'A clearer rule', 41, { on: 6, now: ['6@pull'], wait: '@visible' }) + w.txt(768, 626, 'ticket_summary.py', { on: 6, wait: '@visible' }) + w.txt(1160, 626, '1 line changed', { on: 6, wait: '@visible' }, { a: 'end', s: GR.s });
    var at = function (y, m) { return v.on(P, Object.assign({ x: 0, y: y, z: -14 }, m)); }, RY = -56, TY = 74, OUT = { x: 846, y: 474, z: 30, rx: 0, ry: 0, rz: 0, s: .72 };
    function rest(n) { v.move('b7w', false, [[0, n >= 2 ? P : NONE]]); v.move('b7u', false, [[0, n >= 2 ? { x: GX, y: 474 } : NONE]]); v.move('b7r', false, [[0, n >= 2 ? at(RY) : NONE]]); v.move('b7t', false, [[0, n >= 3 ? at(TY) : NONE]]); v.move('b7e', false, [[0, n === 5 ? OUT : NONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); },
      2: function (mv) { rest(2); if (!mv) return; v.move('b7w', true, [[0, Object.assign({}, P, { ry: -50, z: -160, o: 0 })], [300, Object.assign({}, P, { ry: -50, z: -160, o: 0 }), v.OUT], [1300, P]]); v.move('b7u', true, [[0, { x: GX, y: 474, o: 0 }], [700, { x: GX, y: 474, o: 0 }], [1300, { x: GX, y: 474 }]]); v.move('b7r', true, v.drop(at(RY), Math.max(1200, L(2, '@text', 0)), 640, 170)); },
      3: function (mv) { rest(3); v.move('b7t', mv, v.slide(at(TY), Math.max(20, L(3, '@ticket', 0)), 700, 260)); },
      4: function (mv) { rest(4); if (mv) [['b7r', RY, '@rules'], ['b7t', TY, '@ticket']].forEach(function (q) { var a = Math.max(20, L(4, q[2], 0)), p = at(q[1]); v.move(q[0], true, [[0, p], [a, p, v.OUT], [a + 240, at(q[1], { z: 30 }), v.IO], [a + 600, p]]); }); },
      // an empty ticket hits the glass and stays outside
      5: function (mv) { rest(5); if (!mv) return; var a = Math.max(20, L(5, '@empty', 0)), e = v.on(P, { x: -40, y: TY, z: 96 }); v.move('b7e', true, [[0, { x: 690, y: 330, z: 200, o: 0 }], [a, { x: 690, y: 330, z: 200, o: 0 }], [a + 120, { x: 720, y: 330, z: 190 }, v.IN], [a + 560, e, v.OUT], [a + 760, Object.assign({}, e, { x: e.x - 60, y: e.y - 6 }), v.IN], [a + 1200, OUT]]); v.glow('b7wr', mv, a + 540, 900); },
      6: function (mv) { rest(6); if (mv) { var o = Object.assign({}, OUT); v.move('b7e', true, [[0, o], [360, Object.assign({}, o, { o: 0 })]]); } } } };
  };

  // the template: a solid plate with two slots. Its words, the slots, and what falls into them
  var PL = { x: 390, y: 316, rx: -16, ry: -10 }, SL = { t: [54, -22, 420, 66], l: [-20, 82, 190, 60] };
  function plate(id) {
    var hole = function (q, n, m) { return '<div class="a" style="left:' + (290 + q[0] - q[2] / 2) + 'px;top:' + (150 + q[1] - q[3] / 2) + 'px;width:' + q[2] + 'px;height:' + q[3] + 'px;border-radius:14px;background:linear-gradient(180deg,#C9D6EC,#E3EBF8);box-shadow:inset 0 3px 6px rgba(60,85,140,.28);display:flex;align-items:center;justify-content:center;font-size:23px;font-weight:600;color:#5B6C8F"><div id="' + id + m + '"><span class="t">' + n + '</span></div></div>'; }, tx = function (x, y, s) { return '<div class="a t" style="left:' + x + 'px;top:' + y + 'px;font-size:25px;font-weight:600;color:#1B2438;white-space:nowrap">' + s + '</div>'; };
    return v.solid(id, '', 580, 300, 'white', { d: 40, r: 24 }).replace(/<\/div>$/, '<div class="a" style="inset:0;border-radius:24px;box-shadow:inset 0 0 0 1.4px rgba(120,146,192,.55)"></div>' + tx(28, 24, 'Write an alarm from this ticket.') + tx(28, 112, 'Ticket') + tx(28, 216, 'Reply in') + hole(SL.t, '{ticket}', 'n') + hole(SL.l, '{language}', 'm') + '</div>');
  }
  var name = function (id, on) { v.move(id, false, [[0, { x: 0, y: 0, o: on ? 1 : 0 }]]); };      // the name of a slot goes away when its value is there
  var inP = function (q, m) { return v.on(PL, Object.assign({ x: q[0], y: q[1], z: 8 }, m)); };

  // step 8: one pass, and not two
  S[8] = function () {
    var s = '', X = 730, W = 454;
    s += w.txt(96, 126, 'A prompt template', { on: 1, now: [], wait: '@file' }, B);
    s += v.scene(v.shade('b8u', 620, 60, .16) + plate('b8p') + v.solid('b8t', 'I typed {account_number}', SL.t[2] - 14, SL.t[3] - 10, 'sky', { d: 18, fs: 24 }) + v.solid('b8l', 'English', SL.l[2] - 14, SL.l[3] - 10, 'mint', { d: 18, fs: 24 }) + v.solid('b8x', 'I typed 4471-2093', SL.t[2] - 14, SL.t[3] - 10, 'clay', { d: 18, fs: 24 }), { on: 0 }, 'b8c', [2600, '30% 42%']);
    s += d.duo(X, 112, W, 'A slot is a name in braces', 'Your code fills it for each call', { on: 2, now: ['2@slot'], wait: '@slot' }, '#8DA3C4', { on: 2, wait: '@fills' }) + d.duo(X, 232, W, 'The customer typed a slot name', 'It is only text, and it must stay text', { on: 3, now: ['3@customer'], wait: '@customer' }, '#8DA3C4');
    s += d.duo(X, 368, W, 'Two passes', 'A real account number comes in', { on: 4, now: ['4@two'], wait: '@two' }, '#C07F6E', { on: 4, wait: '@real' }) + w.no(X + W - 32, 402, { on: 4, wait: '@real' });
    s += d.duo(X, 488, W, 'One pass', 'The words of the customer stay', { on: 5, now: ['5@one'], wait: '@one' }, '#7FA487', { on: 5, wait: '@words' }) + w.ok(X + W - 32, 522, { on: 5, wait: '@stay' }) + w.note(96, 622, 'Example account number', { on: 4, wait: '@real' });
    function rest(n) { v.move('b8p', false, [[0, PL]]); name('b8pn', n < 3); name('b8pm', n < 2); v.move('b8u', false, [[0, { x: 390, y: 500 }]]); v.move('b8l', false, [[0, n >= 2 ? inP(SL.l) : NONE]]); v.move('b8t', false, [[0, n === 3 || n >= 5 ? inP(SL.t) : NONE]]); v.move('b8x', false, [[0, n === 4 ? inP(SL.t) : NONE]]); }
    return { s: s, go: { 0: function () { rest(0); },
      1: function (mv) { rest(1); v.move('b8p', mv, [[0, Object.assign({}, PL, { ry: -44, z: -140 }), v.OUT], [1300, PL]]); },
      2: function (mv) { rest(2); v.move('b8l', mv, v.drop(inP(SL.l), Math.max(20, L(2, '@language', 0)), 620, 170)); },
      3: function (mv) { rest(3); v.move('b8t', mv, v.drop(inP(SL.t), Math.max(20, L(3, '@types', 0)), 660, 180)); },
      4: function (mv) { rest(4); if (!mv) return; var p = inP(SL.t), a = Math.max(40, L(4, '@second', 0)), way = [[0, p], [a, p, v.OUT], [a + 300, inP(SL.t, { z: 70 }), v.IO], [a + 760, p]]; v.move('b8t', true, way); v.tint('b8t', 'b8x', way, a + 120, 300); },
      5: function (mv) { rest(5); if (!mv) return; var p = inP(SL.t), a = Math.max(40, L(5, '@one', 0)), way = [[0, p], [a, p, v.OUT], [a + 300, inP(SL.t, { z: 70 }), v.IO], [a + 760, p]]; v.move('b8x', true, way); v.tint('b8x', 'b8t', way, a + 120, 300); } } };
  };

  // step 9: a hole in the prompt
  S[9] = function () {
    k.dir = 'app';
    var s = '', X = 760, W = 424;
    s += v.scene(v.shade('b9u', 620, 60, .16) + plate('b9p') + '<div class="a" id="b9h" style="left:' + -SL.l[2] / 2 + 'px;top:' + -SL.l[3] / 2 + 'px;width:' + SL.l[2] + 'px;height:' + SL.l[3] + 'px;border-radius:14px;border:4px solid #CF6D57;box-sizing:border-box"></div>' + v.solid('b9t', 'I cannot log in', SL.t[2] - 14, SL.t[3] - 10, 'sky', { d: 18, fs: 24 }), { on: 0 }, 'b9c', [2600, '30% 42%']);
    s += w.txt(96, 126, 'One slot has no value', { on: 1, now: [], wait: '@forgets' }, BR);
    s += w.ar('M700,250 H850', [862, 250], { on: 2, wait: '@gets' }, RED) + k.llm(930, 250, 1, 'n9', { on: 2, now: ['2@model'], wait: '@model' }) + w.ltag('No error', 1032, 250, { on: 2, now: ['2@error'], wait: '@error' });
    s += w.term(X, 392, W, 146, 'Terminal', { on: 3, now: ['3@code'], wait: '@code' }) + w.typ('ty9', X + 8, 456, W - 16, '$ python fill_template.py', { on: 3, wait: '@code' }, L(3, '@look', 0), 45) + w.cmd(X + 8, 488, W - 16, 'ValueError: unfilled', { on: 4, now: ['4@stops'], wait: '@stops' }, 1) + w.cmd(X + 8, 518, W - 16, "slots: ['language']", { on: 4, now: ['4@language'], wait: '@names' }, 1);
    s += d.duo(96, 532, 580, 'Look for empty slots before the call', 'A loud error is better than a strange prompt', { on: 3, now: ['3@empty', '5@loud'], wait: '@empty' }, '#7FA487', { on: 4, wait: '@stops' }) + w.note(X, 572, 'The last line of the real error', { on: 4, wait: '@names' });
    var hp = inP(SL.l, { z: 10 });
    function rest(n) { v.move('b9p', false, [[0, PL]]); name('b9pn', false); name('b9pm', true); v.move('b9u', false, [[0, { x: 390, y: 490 }]]); v.move('b9t', false, [[0, inP(SL.t)]]); v.move('b9h', false, [[0, n >= 1 ? hp : NONE]]); }
    return k.typed({ s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) { var a = Math.max(20, L(1, '@forgets', 0)); v.move('b9h', true, [[0, inP(SL.l, { z: 90, s: 1.3, o: 0 })], [a, inP(SL.l, { z: 90, s: 1.3, o: 0 }), v.OUT], [a + 500, hp]]); } }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function (mv) { rest(4); if (mv) { var a = Math.max(20, L(4, '@language', 0)); v.move('b9h', true, [[0, hp], [a, hp, v.OUT], [a + 260, inP(SL.l, { z: 40, s: 1.12 }), v.IO], [a + 700, hp]]); } }, 5: function () { rest(5); } } }, 5);
  };
})();
