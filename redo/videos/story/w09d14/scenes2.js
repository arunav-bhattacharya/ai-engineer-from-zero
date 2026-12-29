/* Steps 14 to 19: the full job in four questions, when to check, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.v9, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  var LX = 85, LW = 452, LY = 112, RH = 104, QS = [['Where does the check go?', 'Before the first step', 'python'], ['Who gives the number?', 'The customer', 'chat'], ['What if a step is silent?', 'Limit, and read first', 'serve'], ['How does it stay repaired?', 'One test for each problem', 'pytest']];
  function list(rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (4 * RH + 14) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 7 + i * RH; s += i ? part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '';
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 38) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 46.4, i + 1, { a: 'middle', s: w.bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += part(text(LX + 62, y + 46, QS[i][0], B) + k.icon(QS[i][2], LX + LW - 28, y + 37), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.a) s += part(text(LX + 62, y + 80, QS[i][1], { c: 'k' }) + k.tick(LX + LW - 29, y + 72), KP({ on: r.a[0], wait: r.a[1] })); });
    return s;
  }
  var DONE = { q: z, a: z };

  // step 14: the check stands before the run
  S[14] = function () {
    var s = list([{ now: ['1@where'], q: [1, '@where'], a: [2, '@before'].slice(0, 0).concat([2, '@between']) }, { now: ['5@who'], q: [5, '@who'], a: [5, '@customer'] }, {}, {}]), l = function (y, i, a, o, c) { return w.src(PX + 12, y, PW - 24, i, a, o, c); };
    s += w.ide(PX, 106, PW, 196, 'assistant.py', { on: 0 }, 'the bill app') + l(180, 21, 'plan = ask_model(request)', { on: 0, now: ['2@model'] }) + l(216, 22, 'steps = check(plan, TOOLS)', { on: 2, now: ['2@between', '2@full'], wait: '@goes' }, 'add') + l(252, 23, C.k('for') + ' step ' + C.k('in') + ' steps: run(step)', { on: 0, now: ['2@first'] });
    s += w.ide(PX, 322, PW, 158, 'check.py', { on: 3, now: [], wait: 0 }, 'one function') + l(396, 40, 'problems = gaps + unknown + circles + costs', { on: 3, now: ['3@collects'], wait: '@collects' }) + l(434, 41, C.k('if') + ' problems: ' + C.k('raise') + ' PlanRejected(problems)', { on: 3, now: ['3@error'], wait: '@raises' });
    s += w.card(PX, 500, 302, ['20 plans, 20 stops', 'Before the first step'], { on: 4, now: ['4@twenty', '4@stops'], wait: '@twenty' }, GREEN) + w.card(PX + 316, 500, 302, ['Which new account?', 'Then the plan runs'], { on: 5, now: ['5@asks', '6@input', '6@runs'], wait: '@asks' }, NAVY);
    s += part(label(0, 590, 'No gap: it runs to its end', null, { left: LX }), { on: 6, now: ['6@gap', '6@end'], wait: '@gap' });
    return { s: s, dy: 2 };
  };

  // step 15: five blocks run from the left to the right. The balance is silent, two times
  S[15] = function () {
    var s = list([DONE, DONE, { now: ['1@answer'], q: [1, '@what'], a: [4, '@reads'] }, {}]), N = ['Bill', 'Old', 'Cancel', 'Balance', 'Pay'], x = function (i) { return 622 + i * 126; }, Y = 300, P = function (i, m) { return Object.assign({ x: x(i), y: Y, rx: -10, ry: -9 }, m); }, OLD = { x: 875, y: 176, rx: -10, ry: -9 }, SLOT = [0, 1, 3, 2, 4];
    s += part(label(875, 392, 'Limit: 0.5 seconds'), { on: 2, off: 4, now: ['2@limit'], wait: '@limit' }) + part(label(875, 392, 'First read, then change'), { on: 4, now: ['4@reads', '4@first'], wait: '@rule' });
    s += w.card(PX, 440, 302, ['Order of the model', 'The old payment is gone'], { on: 3, now: ['3@gone'], wait: '@gone' }, BAD) + w.card(PX + 316, 440, 302, ['Read first', 'The old payment is there'], { on: 5, now: ['5@old', '5@there'], wait: '@old' }, GREEN);
    s += w.card(PX, 548, 302, ['Payment silent?', 'Look at the bank first'], { on: 6, now: ['6@payment', '6@bank'], wait: '@payment' }, NAVY) + w.card(PX + 316, 548, 302, ['Cancel last', 'After the new payment'], { on: 7, now: ['7@cancel', '7@wait'], wait: '@cancel' }, GREEN);
    s += v.scene(N.map(function (q, i) { return v.solid('j13' + i, q, 112, 76, 'sky', { d: 30, fs: 25 }) + v.solid('k13' + i, q, 112, 76, i === 2 || i === 3 ? 'clay' : 'mint', { d: 30, fs: 25 }); }).join('') + v.solid('o13', 'Old payment', 200, 64, 'mint', { d: 36, fs: 26 }) + v.solid('x13', 'Old payment', 200, 64, 'clay', { d: 36, fs: 26 }), { on: 0 }, 'q13c', d.CAM);
    // at: the place of each block; run: the blocks that already ran
    var set = function (n) { var sl = n >= 7 ? [0, 1, 4, 2, 3] : n >= 4 ? SLOT : [0, 1, 2, 3, 4], ran = n === 3 ? [0, 1, 2, 3] : n >= 5 ? [0, 1, 3] : []; N.forEach(function (q, i) { put('j13' + i, ran.indexOf(i) < 0, P(sl[i])); put('k13' + i, ran.indexOf(i) >= 0, P(sl[i])); }); put('o13', n !== 3, OLD); put('x13', n === 3, OLD); };
    var turn = function (i, slot, a) { var A = P(slot); d.swap('j13' + i, 'k13' + i, [[0, A], [a, A, v.IO], [a + 190, P(slot, { y: Y - 18 }), v.IO], [a + 430, A]], a + 190); };
    return { s: s, dy: 2, go: d.go(7, set, {
      1: function () { N.forEach(function (q, i) { v.move('j13' + i, true, v.drop(P(i), 150 + i * 120, 440, 110)); }); v.move('o13', true, v.drop(OLD, 850, 440, 110)); },
      3: function () { var a = 100; [0, 1, 2].forEach(function (i) { turn(i, i, a + i * 380); }); turn(3, 3, Math.max(a + 1300, L(3, '@balance', 0))); var b = a + 2 * 380 + 260; d.swap('o13', 'x13', [[0, OLD], [b, OLD, v.IO], [b + 220, Object.assign({}, OLD, { y: OLD.y - 16 }), v.IN], [b + 560, OLD]], b + 200); },
      4: function () { var a = L(4, '@rule', 0); v.move('j132', true, [[0, P(2)], [a, P(2), v.IO], [a + 450, P(2.5, { z: -70 }), v.IO], [a + 950, P(3)]]); v.move('j133', true, [[0, P(3)], [a, P(3), v.IO], [a + 450, P(2.5, { z: 90, y: Y - 26 }), v.IO], [a + 950, P(2)]]); },
      7: function () { var a = L(7, '@wait', 0); v.move('j132', true, [[0, P(3)], [a, P(3), v.IO], [a + 450, P(3.5, { z: -70 }), v.IO], [a + 950, P(4)]]); v.move('j134', true, [[0, P(4)], [a, P(4), v.IO], [a + 450, P(3.5, { z: 90, y: Y - 26 }), v.IO], [a + 950, P(3)]]); },
      5: function () { [0, 1].forEach(function (i) { turn(i, i, 100 + i * 380); }); turn(3, 2, Math.max(1000, L(5, '@silent', 0))); }
    }) };
  };

  // step 16: seven cases, the pull request
  S[16] = function () {
    k.dir = 'bill-app';
    var s = list([DONE, DONE, DONE, { now: ['1@how'], q: [1, '@how'], a: [2, '@test'] }]), l = function (y, a, o) { return w.cmd(PX + 12, y, PW - 24, a, o); }, R = ['PASS  cycle', 'PASS  unknown step', 'PASS  unbound input', 'PASS  excess cost'];
    s += w.term(PX, 106, PW, 274, 'Terminal, output shortened', { on: 2, now: ['2@writes'], wait: '@writes' }) + l(170, '$ uv run python -m \\', { on: 2, wait: '@writes' }) + l(202, '    flow.selfcheck flow.check', { on: 2, wait: '@writes' }) + R.map(function (q, i) { return l(234 + i * 30, q, { on: 2, now: ['2@problem'], wait: L(2, '@problem', 0) + i * 160 }); }).join('') + l(355, 'flow.check: 7 of 7 cases pass', { on: 3, now: ['3@stop'], wait: '@stop' });
    // the state of the pull request: Open, then Merged at "goes live"
    var pill = function (q, c, n, o) { var x = PX + PW - 16 - n; return part('<g class="own"><rect x="' + x + '" y="400" width="' + n + '" height="32" rx="16" fill="' + c + '"/>' + k.real.pull(x + 20, 416, '#fff') + '<text x="' + (x + 36) + '" y="423" style="font-size:20px;font-weight:600;fill:#fff">' + q + '</text></g>', KP(o)); };
    s += w.pr(PX, 388, PW, 184, 'Check the full plan first', 415, { on: 4, now: ['4@pull'], wait: '@pull' }).replace(/<rect [^>]*height="32" rx="16"[^>]*>[\s\S]*?Open<\/text>/, '') + w.row(PX, 474, PW, 'Tests', '7 of 7', { on: 4, now: ['4@shows'], wait: '@shows' }, w.G) + w.row(PX, 512, PW, 'Time of the check', 'under 1 ms', { on: 5, now: ['5@millisecond'], wait: '@no' }, w.G) + pill('Open', '#1F883D', 100, { on: 4, off: '6@live', wait: '@pull' }) + pill('Merged', '#8250DF', 122, { on: 6, wait: '@live' }) + w.approved(PX + 20, 549, 'Nina approved these changes', { on: 6, wait: '@live' });
    s += part(label(0, 602, 'Which account? Then: paid', null, { left: LX }), { on: 6, now: ['6@question', '6@payment'], wait: '@question' }) + part(label(0, 602, 'No tool gets a call', null, { left: PX }), { on: 3, now: ['3@call'], wait: '@before' });
    return { s: s, dy: 0 };
  };

  // step 17: four questions, each with its answer
  S[17] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, H = 122;
    [['Can a step delete, pay or send?', 'It has no way back', 'Check the full plan first', 'Before the first step', 2, '@delete', '@check', GREEN], ['Does a deploy stop the old version?', 'A workflow is a plan too', 'Check its values first', 'Then turn the old one off', 3, '@deploy', '@values', GREEN], ['Does the plan only read?', 'Nothing gets lost', 'Check at each step', 'This is enough', 4, '@only', '@enough', NAVY], ['Is the order always the same?', 'The same steps each time', 'Write it in code', 'No plan from a model', 5, '@same', '@write', NAVY]].forEach(function (r, i) {
      var y = 112 + i * H, b = i ? 1 : 0, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += num(112, y + 47, i + 1, { on: b, now: [], wait: i * 350 }) + k.e5(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 350 }, BLUE) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[7]) + k.e5(RX, y, RW, r[2], r[3], g, r[7]);
    });
    return { s: s, dy: 8 };
  };

  // step 18: two columns. Each rule has its reason under it
  S[18] = function () {
    var s = '', W = 532, X = [85, 652], Y = 116, HD = 56, H = 138, D = [['Do', '#E3EFE3', [['Check the full plan first', 'A later check comes too late', 2, '@check', '@later'], ['Put the steps that read first', 'They can stop, nothing is lost', 3, '@put', '@stop'], ['Give each step a time limit', 'The error names the silent step', 4, '@time', '@error']]],
      ['Do not', '#F6E9E3', [['Trust the order in the text', 'The references show the order', 5, '@trust', '@references'], ['Let the model invent a number', 'Ask the person who knows it', 6, '@invent', '@ask'], ['Run a saved plan with no check', 'A tool can change', 7, '@saved', '@change']]]];
    D.forEach(function (c, j) {
      var x = X[j], b = j ? 5 : 0;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: b, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H;
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: b, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 12) + '" width="' + (W - 20) + '" height="' + (H - 24) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 52) : k.tick(x + 35, y + 52)) + text(x + 62, y + 60, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 96, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    });
    return { s: s, dy: 6 };
  };

  // step 19: the dominoes of the opening. The check goes along the row first, then they fall, up to the last one
  S[19] = function () {
    // the plan as a straight row: the check reads it, the steps that only read go first, and then the steps run one after the other
    var s = '', N = ['Find bill', 'Find old', 'Cancel', 'Balance', 'Pay', 'Receipt'], SL = [0, 1, 4, 2, 3, 5], P = function (i, m) { return Object.assign({ x: 172 + i * 187, y: 380, rx: -10, ry: -6 }, m); };
    s += w.card(85, 112, 236, ['The model', 'writes a plan'], { on: 2, now: ['2@model', '2@plan'], wait: '@model' }, VIO) + part(label(0, 236, 'The check reads it', null, { left: 85 }), { on: 2, now: ['2@check'], wait: '@check' });
    s += w.card(850, 112, 334, ['Gap, circle or price?', 'Back to model or customer'], { on: 3, now: ['3@gap', '3@back'], wait: '@gap' }, BAD) + w.card(850, 218, 334, ['A good plan starts', 'Steps that read go first'], { on: 4, now: ['4@good', '4@read'], wait: '@good' }, GREEN);
    s += w.who('Victor', 150, 590, 1.35, { on: 0, now: [] }, {}, 0) + w.paper(246, 432, 938, 200, 'Your turn', NAVY, { on: 5, wait: '@now' });
    [['1', 'Take a plan', 'for example a deploy', 5, '@take'], ['2', 'Mark one step', 'with no way back', 6, '@mark'], ['3', 'Ask at later steps', 'where is it from?', 7, '@ask']].forEach(function (q, i) { var x = 284 + i * 302; s += num(x, 536, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="508" width="260" height="90" rx="9"/>' + text(x + 28, 544, q[1], B) + text(x + 28, 580, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    s += v.scene(N.map(function (q, i) { return v.solid('j17' + i, q, 160, 60, 'sky', { d: 30, fs: 24 }) + v.solid('k17' + i, q, 160, 60, 'mint', { d: 30, fs: 24 }); }).join(''), { on: 0 }, 'q17c', d.CAM);
    return { s: s, dy: 2, go: d.go(7, function (n) { N.forEach(function (q, i) { put('j17' + i, n < 4, P(i)); put('k17' + i, n >= 4, P(SL[i])); }); }, {
      1: function () { N.forEach(function (q, i) { v.move('j17' + i, true, v.drop(P(i), 150 + i * 120, 440, 110)); }); },
      2: function () { var a = L(2, '@check', 0); N.forEach(function (q, i) { hop('j17' + i, P(i), a + i * 170); }); },
      4: function () { var a = L(4, '@good', 0); N.forEach(function (q, i) { var A = P(i), Z = P(SL[i]), up = i === 2 ? -70 : 80, b = a + 1150 + SL[i] * 330;
        d.swap('j17' + i, 'k17' + i, [[0, A], [a, A, v.IO]].concat(SL[i] === i ? [[a + 900, Z, v.IO]] : [[a + 400, P((i + SL[i]) / 2, { z: up }), v.IO], [a + 900, Z, v.IO]]).concat([[b, Z, v.IO], [b + 160, Object.assign({}, Z, { y: Z.y - 14 }), v.IO], [b + 380, Z]]), b + 160); }); }
    }) };
  };
})();
