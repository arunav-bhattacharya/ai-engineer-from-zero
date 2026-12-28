/* Steps 10 to 17: the code that says no, the layers, the decision record, the old record, the price, how much design, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.w, w4 = k.work, v = k.studio, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, GREEN = k.GREEN, NAVY = k.NAVY, RED = t.RED, ZOE = t.ZOE, bold = 'font-weight:650', B = { s: bold }, L = k.when, KP = k.work.KP, hole = function () { return ''; }, PX = 812, PW = 372, DV = ['chat', 'serve', 'bill'];
  // step 10: the real lines, and the real error that the model gets
  S[10] = function () {
    var s = '', X = 96, W = 1088, F = k.tokd;
    s += w4.ide(X, 108, W, 196, 'helper/payments.py', { on: 0, now: ['1@code'] }) + [['top = min(due - held, MAX_CENTS)', ['1@amount'], 1, 0], [F.k('if not') + ' low <= cents <= top:', ['1@two', '2@compares'], 1, '@two'], ['    ' + F.k('raise') + ' Refused(...)', ['3@error'], 1, L(1, '@two') + 300]].map(function (q, i) { return w4.src(X + 12, 186 + i * 40, W - 24, [85, 89, 90][i], q[0], { on: q[2], now: q[1], wait: q[3] }); }).join('');
    s += w4.term(X, 330, W, 150, 'What the model gets back', { on: 2, wait: '@asks' }) + w4.cmd(X + 12, 408, W - 24, 'billpay_request_payment  BILL-1010  12500.00', { on: 2, now: ['2@asks'], wait: '@asks' }) + w4.cmd(X + 12, 450, W - 24, '<tspan fill="#FFA39A">Error: amount_usd must be from 1.00 to 10000.00 for this bill ...</tspan>', { on: 3, now: ['3@error', '3@amount'], wait: '@error' }, 1);
    s += k.duoI('message', X, 508, 530, 'The customer hears why', 'And what is possible', { on: 4, now: ['4@customer'], wait: '@tell' }, 0, { on: 4, wait: '@next' }) + k.duoI('key', X + 558, 508, 530, 'Least privilege', 'Only the access that it needs', { on: 5, now: ['5@access'], wait: '@rule' }, 0, { on: 5, wait: '@access' });
    return { s: s };
  };
  // step 11: all parts at once: which one broke? Then a tower, one layer after the other, and the traces beside it
  S[11] = function () {
    var s = '', T = { rx: -14, ry: -20 }, N = ['Policy pages', 'Checks', 'Router', 'Payment'], COL = ['slate', 'sky', 'violet', 'mint'], at = [[4, '@first'], [5, '@checks'], [5, '@router'], [6, '@payment']], SG = ['document', 'guardrail', 'router', 'cost'], html = N.map(function (q, i) { return v.solid('l11a' + i, k.signed(SG[i], q, 28), 236, 76, 'slate', { d: 150, r: 14, fs: 29 }) + v.solid('l11b' + i, k.signed(SG[i], q, 32), 300, 78, COL[i], { d: 170, r: 14, fs: 31 }); }).join('') + v.solid('l11t', k.known3('trace', 'Traces', 44), 118, 360, 'slate', { d: 100, r: 16, fs: 27 }), th = [['l11t', [[7, Object.assign({ x: 690, y: 368 }, T), 'slide', L(7, '@traces') - 100, 700]]]], P = [[270, 200], [580, 200], [270, 360], [580, 360]];
    N.forEach(function (q, i) { var a = Object.assign({ x: P[i][0], y: P[i][1] }, T); th.push(['l11a' + i, [[1, a, 'drop', L(1, '@all') + i * 160], [4, 0, 'cut', L(4, '@first') - 260]]], ['l11b' + i, [[at[i][0], Object.assign({ x: 430, y: 510 - i * 92 }, T), 'drop', L(at[i][0], at[i][1]), 700]]]); });
    s += v.scene(html, { on: 0 }, 'l11s', k.cam3) + part(label(0, 500, 'A test fails: which part broke?', null, { left: 270 }), { on: 2, off: 4, now: ['2@part'], wait: '@test' });
    s += [['1  Policy pages', 'The model can read the rules', 4, '@first', '@read'], ['2  Checks, then the router', 'What goes in and out', 5, '@checks', '@router'], ['3  The payment, last', 'A mistake costs the most', 6, '@last', '@mistake'], ['Traces', 'From the first day', 7, '@traces', '@first']].map(function (q, i) { return k.duo(800, 118 + i * 116, 384, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, i === 3 ? NAVY : GREEN, 0, { on: q[2], wait: q[4] }); }).join('');
    return { s: s, go: k.d3(7, th) };
  };
  // step 12: the comment of the teammate, and the real file of the decision
  S[12] = function () {
    var s = '', X = 96, W = 1088, F = k.tokd, R = [['## Context', 4, '@facts', 'k'], ['Haiku 5.5 is cheaper; Sonnet 5.5 is stronger.', 4, L(4, '@facts') + 200, 0], ['## Decision', 4, '@decision', 'k'], ['Start with claude-haiku-5-5.', 4, L(4, '@decision') + 200, 0], ['## Consequences', 4, '@follows', 'k'], ['- Good: about 20x cheaper per turn than Sonnet 5.5.', 5, '@good', 0], ['- Bad: more wrong tool arguments are likely; evals must catch them.', 6, '@bad', 0]];
    s += w4.block(X, 212, 460, 84, 'Haiku: a cheap model', '#DCE5F4', '#8DA3C4', { on: 1, off: 2, now: ['1@haiku'], wait: '@haiku' }, 'llm');
    s += w4.block(X, 112, 700, 60, 'Teammate: why does the agent use Haiku?', '#F1F3F7', '#8793AC', { on: 1, now: ['1@haiku'], wait: '@comment' }) + w4.who('Zoe', 1130, 188, .95, { on: 0, now: ['2@zoe'] }, {}, 0) + part(label(0, 142, 'Who remembers it?', null, { left: 814 }), { on: 2, now: ['2@remembers'], wait: '@nobody' });
    s += w4.ide(X, 212, W, 376, 'helper/docs/adr/0002-agent-model.md', { on: 3, now: ['3@file'], wait: '@decision' }) + R.map(function (q, i) { return w4.src(X + 12, 288 + i * 40, W - 24, i + 1, q[3] ? F.k(q[0]) : q[0], { on: q[1], wait: q[2], now: i === 5 ? ['5@cheaper'] : i === 6 ? ['6@wrong'] : i === 0 ? ['4@facts'] : i === 2 ? ['4@decision'] : i === 4 ? ['4@follows'] : [] }); }).join('') + part(label(0, 620, 'Write the bad side too', null, { left: X }), { on: 7, now: ['7@trusts'], wait: '@only' });
    return { s: s };
  };
  S[13] = function () {
    var A = 96, B = 724, W = 460, s = t.paper(A, 112, W, 290, 'Record 2', '#A394B8', { on: 0, now: ['2@old', '3@old'] }) + t.row(A, 224, W, 'Decision', 'Haiku', { on: 0 }) + t.row(A, 284, W, 'Status', '', { on: 0, now: ['3@replaced'] }) + t.bt(A + W - 24, 284, 'Accepted', { on: 0, off: '3@replaced' }, 'end') + t.txt(A + W - 24, 284, 'Superseded', { on: 3, wait: '@replaced' }, { a: 'end', s: t.BADT }) + t.row(A, 344, W, 'Next', '', { on: 0 }) + t.bt(A + W - 24, 344, 'record 5', { on: 3, now: ['3@links'], wait: '@links' }, 'end');
    s += hole(B, 112, W, 290) + t.paper(B, 112, W, 290, 'Record 5', '#5E9698', { on: 3, now: ['3@new'], wait: '@writes' }) + t.row(B, 224, W, 'Decision', 'Sonnet', { on: 3, wait: '@new' }) + t.row(B, 284, W, 'Status', 'Accepted', { on: 3, wait: '@new' }) + t.row(B, 344, W, 'Before', '', { on: 3, wait: '@new' }) + t.bt(B + W - 24, 344, 'record 2', { on: 3, now: ['3@links'], wait: '@links' }, 'end');
    s += t.h(568, 712, 238, { on: 3, wait: '@links' }) + t.h(712, 568, 338, { on: 3, wait: '@two' });
    s += t.sheet(96, 446, 1088, 146, { on: 0, now: ['1@tests', '4@tried'] }) + t.bt(124, 490, 'Payment tests', { on: 0 }) + k.part('<path d="M330,482 H560 L640,506 L700,556" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>', { on: 1, cls: 'draw keep', wait: '@tests' }) + t.txt(124, 530, 'on Haiku', { on: 0 }) + t.note(124, 568, 'Example', { on: 0 }) + t.bt(748, 526, 'on Sonnet', { on: 1, wait: '@sonnet' }) + k.part('<path d="M890,518 H1146" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-dasharray="12 11" stroke-linecap="round"/>', { on: 1, cls: 'keep', wait: '@sonnet' });
    return { s: s, dy: 8 };
  };
  S[14] = function () {
    var A = 96, W = 600, X = 736, V = 448, s = t.paper(A, 112, W, 260, 'One test run', '#8793AC', { on: 0, now: ['2@agent'] }) + t.note(A + 330, 196, 'each case', { on: 0 }, 'middle') + t.note(A + 500, 196, 'all cases', { on: 0 }, 'middle');
    s += [['Cases', '1', '200', 3, '@two', 3, '@hundred'], ['Tokens in', '6,000', '1.2 million', 3, '@six', 3, '@out'], ['Tokens out', '500', '0.1 million', 3, '@five', 3, '@out']].map(function (q, i) { var y = 242 + i * 50; return t.row(A, y, W, q[0], '', { on: 0, now: [q[3] + q[4]] }) + t.bt(A + 330, y, q[1], { on: q[3], wait: q[4] }, 'middle') + t.bt(A + 500, y, q[2], { on: q[5], wait: i ? L(3, '@out') + 300 : q[6] }, 'middle'); }).join('');
    s += t.paper(A, 396, W, 196, 'Price of one million tokens', '#A394B8', { on: 0, now: ['4@out'] }) + t.note(A + 330, 480, 'in', { on: 0 }, 'middle') + t.note(A + 500, 480, 'out', { on: 0 }, 'middle') + [['Sonnet 5.5', '$2', '$10'], ['Haiku 5.5', '$0.10', '$0.50']].map(function (q, i) { var y = 520 + i * 46; return t.row(A, y, W, q[0], '', { on: 0 }) + t.bt(A + 330, y, q[1], { on: 4, wait: '@out' }, 'middle') + t.bt(A + 500, y, q[2], { on: 4, now: ['4@five'], wait: '@five' }, 'middle'); }).join('');
    s += t.paper(X, 112, V, 480, 'Cost of the run', '#5E9698', { on: 5, now: ['5@costs'], wait: 0 }) + t.desk(ZOE, 960, 360, 2.3, { on: 0, off: 5, now: ['2@zoe', '3@she'] }, 'Zoe') + k.part('<path d="M' + (X + 40) + ',530 H' + (X + V - 40) + '" stroke="#8792A8" stroke-width="2.4"/>', { on: 5, wait: 0, cls: 'keep' }) + t.bt(X + 140, 566, 'Sonnet', { on: 5, wait: 0 }, 'middle') + t.bt(X + 310, 566, 'Haiku', { on: 5, wait: 0 }, 'middle');
    s += k.part('<rect x="' + (X + 90) + '" y="238" width="100" height="291" rx="8" fill="' + NAVY + '"/>', { on: 5, wait: '@costs', cls: 'keep' }) + t.bt(X + 140, 222, '$3.40', { on: 5, now: ['5@dollars'], wait: '@three' }, 'middle') + k.part('<rect x="' + (X + 260) + '" y="514" width="100" height="15" rx="4" fill="' + GREEN + '"/>', { on: 6, wait: '@costs', cls: 'keep' }) + t.bt(X + 310, 498, '$0.17', { on: 6, now: ['6@cents'], wait: '@seventeen' }, 'middle');
    s += part(label(960, 530, 'What does it cost?'), { on: 1, off: 5, now: ['1@cost'], wait: '@cost' });
    return { s: s, dy: 6 };
  };
  S[15] = function () {
    var s = '', X = 146, W = 500, RX = 762, RW = 422, Y = [126, 296, 466];
    s += [['chat', 'A bot', '@bot', 260], ['term', 'An agent', '@agent', 640], ['doc', 'An app with a model', '@app', 1020]].map(function (q, i) { return part(k.dev(DV[i], q[3], 300, 1.4) + label(q[3], 400, q[1]), { on: i ? 1 : 0, off: 2, now: ['1' + q[2]], wait: i ? q[2] : 0 }); }).join('') + part(text(640, 190, 'One page helps for each of them', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2 }));
    [['Does the app only answer?', 'A search, a summary', 'Draw one workflow', 'Then start', 3, 4, '@only', '@answer', '@draw', '@start', GREEN],
      ['Do the steps change?', 'From message to message', 'Add one small agent', 'Few tools and a limit', 5, 6, '@change', '@message', '@add', '@tools', NAVY],
      ['Can it change something?', 'Money or data', 'Each rule in code', 'And a person approves', 7, 8, '@change', '@money', '@write', '@person', NAVY]].forEach(function (r, i) {
      var y = Y[i], f = { on: r[4], now: [r[4]], wait: 0 }, g = { on: r[5], now: [r[5]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 2, wait: '@three+' + i * 250 }) + k.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, { on: r[4], wait: r[7] });
      s += w4.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[5], wait: r[9] });
      if (i < 2) { var z = { on: [5, 7][i], wait: 0 }; s += w4.ar('M' + (X + 60) + ',' + (y + 102) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + 142, 'No', { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 10 };
  };
  S[16] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', [
      ['Draw which part runs where', 'Phone, server, model', 2, '@draw', 2, '@where'], ['One place for each rule', 'A file name, in code', 3, '@rule', 3, '@code'],
      ['Write the bad side too', 'For each choice', 4, '@write', 4, '@choice'], ['Ask a teammate to read it', 'Before the code', 5, '@teammate', 5, '@before']]],
    ['Do not', '#F6E9E3', [
      ['Trust a prompt', 'It cannot stop a payment', 6, '@trust', 6, '@payment'], ['Use an agent for fixed steps', 'A workflow is enough', 7, '@agent', 7, '@same'],
      ['Give the model a key', 'Only the executor has it', 8, '@model', 8, '@key'], ['Build all parts at once', 'Which one broke?', 9, '@build', 9, '@same']]]].forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], { s: bold }), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], { s: bold }), KP({ on: r[2], now: r[4] === r[2] ? [r[2]] : [r[2], r[4]], wait: r[3] })) + part(text(x + 62, y + 82, r[1], { c: 'k' }), KP({ on: r[4], wait: r[5] }));
      });
    });
    return { s: s, dy: 4 };
  };
  // step 17: the plan of the opening with the executor. The large payment stops, a normal one goes through
  S[17] = function () {
    var s = '', G = { x: 640, y: 300, rx: -13, ry: -15 }, b = k.plan('w17', G), html = b.html + v.solid('w17n', '$12,500', 134, 54, 'blue', { d: 60, fs: 27, r: 12 }) + v.solid('w17x', '$12,500', 134, 54, 'clay', { d: 60, fs: 27, r: 12 }) + v.solid('w17m', '$84', 96, 54, 'blue', { d: 60, fs: 27, r: 12 }), th = b.base(), a = L(3, '@stops'), g = L(4, '@goes');
    th.push(['w17n', [[2, b.c(80, b.top, 0)], [3, b.c(94, b.top, 0), 'go', Math.max(0, a - 900), 1100], [3, 0, 'cut', a + 260]]], ['w17x', [[3, b.c(94, b.top, 0), 'in', a + 220], [4, 0, 'cut', 60]]], ['w17m', [[4, b.c(428, -40, 0), 'go', g, 1600, b.c(94, b.top, 0)]]]);
    s += v.scene(html, { on: 0 }, 'w17s', k.cam3) + part(label(0, 126, 'Too large: no', null, { left: 640 }), { on: 3, off: 4, now: ['3@executor'], wait: '@stops' }) + part(label(0, 126, 'A person said yes', null, { left: 860 }), { on: 4, now: ['4@person'], wait: '@person' });
    [['Draw your parts', 'Mark what can change data', 5, '@draw', '@mark'], ['Write the file name', 'Of the code that says no', 6, '@write', '@says'], ['Start the design script', 'It shows what is missing', 7, '@start', '@missing']].forEach(function (q, i) { var x = 96 + i * 372; s += k.duo(x, 512, 344, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, NAVY, 0, { on: q[2], wait: q[4] }); if (i) s += w4.ar('M' + (x - 24) + ',559 H' + (x - 18), [x - 5, 559], { on: q[2], wait: q[3] }); });
    // the payment: the router, the agent at its word, the request at "payment"
    var way = function (mv) { if (!mv) return; var c = function (x, up) { return b.c(x, b.top - (up || 0), 0); }, r = L(2, '@router'), A = L(2, '@agent'), y = L(2, '@payment'), I = v.IO, Q = c(-300); v.move('w17n', true, [[0, Object.assign({}, c(-300, 60), { s: .001 })], [r, Object.assign({}, c(-300, 60), { s: .001 }), v.OUT], [r + 500, Q], [A, Q, I], [A + 600, c(-110)], [y, c(-110), I], [y + 600, c(80)]]); };
    return { s: s, dy: 6, go: k.d3(7, th, { 2: way }) };
  };
})();
