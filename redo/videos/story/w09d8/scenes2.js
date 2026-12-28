/* Steps 10 to 16 */
(function () {
  var k = KIT, S = k.S, t = k.h, v = k.studio, w = k.work, d = k.d3, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, RED = t.RED, B = w.B, KP = w.KP, C = k.tokd, SAM = k.CAST.Sam, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  var bold = 'font-weight:650', hop = function (id, p, a) { v.move(id, true, [[0, p], [a, p, v.OUT], [a + 260, Object.assign({}, p, { y: p.y - 12, z: (p.z || 0) + 56 }), v.IO], [a + 880, p]]); };
  // lines of code: [text, beat, word, words that light it]
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }

  // step 10: the chat as a stack of solid messages; each turn sends all of it
  S[10] = function () {
    var s = '', M = [['Request', 'slate'], ['Clerk', 'violet'], ['Planner', 'sky'], ['Clerk', 'violet']], T = ['Turn 1: clerk', 'Turn 2: planner', 'Turn 3: clerk'], html = '', X = 364, W = 146, y = function (r) { return 176 + r * 92; }, pos = function (r, i) { return { x: X + i * (W + 6), y: y(r), rx: -16, ry: -6 }; }, r, i;
    for (r = 0; r < 3; r++) for (i = 0; i <= r; i++) html += v.solid('m' + r + i + 'z', M[i][0], W, 58, M[i][1], { d: 36, fs: 24 });
    html += v.solid('mxa', 'Group chat', 210, 52, 'sky', { d: 34, fs: 23 }) + v.solid('mxb', 'CrewAI: its own words too', 440, 52, 'sand', { d: 34, fs: 23 });
    s += w.ltag('The price of a team', 96, 176, { on: 1, off: 2, now: ['1@price'], wait: '@team' }) + w.ltag('All the text that the model reads', 96, 268, { on: 1, off: 2, now: ['1@text'], wait: '@text' });
    s += v.scene(html, { on: 0 }, 'mz10', [2600, '40% 40%']) + T.map(function (q, j) { return w.txt(96, y(j) + 8, q, { on: j + 2 < 4 ? j + 2 : 4, wait: ['@one', '@two', '@turn'][j] }, B); }).join('') + [0, 1, 2].map(function (j) { return w.ar('M' + (X + j * 152 + 96) + ',' + y(j) + ' H' + (872), [884, y(j)], { on: j + 2, wait: ['@reads', '@reads', '@reads'][j] }, NAVY); }).join('');
    s += k.llm(980, y(1), .8, 'n10', { on: 1, now: ['2@reads', '3@reads', '4@reads'], wait: 0 });
    s += w.txt(96, 486, 'Text for the model', { on: 5, wait: '@adds' }, B) + w.txt(840, 520, 'about 2 times as much', { on: 5, wait: '@twice' }, w.BAD) + w.tag('You pay for each word', 330, 606, { on: 6, now: ['6@pay'], wait: '@pay' }) + w.tag('Not in your code', 640, 606, { on: 6, now: ['6@not'], wait: '@not' }) + w.note(1184, 640, 'Offline test with a fake model server', { on: 5, wait: '@test' }, 'end');
    var XA = { x: 430, y: 470, rx: -14, ry: -5 }, XB = { x: 545, y: 540, rx: -14, ry: -5 };
    function rest(n) { for (var a = 0; a < 3; a++) for (var b = 0; b <= a; b++) v.move('m' + a + b + 'z', false, [[0, n > a + 1 ? pos(a, b) : GONE]]); v.move('mxa', false, [[0, n > 4 ? XA : GONE]]); v.move('mxb', false, [[0, n > 4 ? XB : GONE]]); }
    var turn = function (n) { var a = n - 2, c = n === 4 ? L(4, '@next', 0) : L(n, '@reads', 0) - 300; for (var b = 0; b <= a; b++) { if (b < a) { var A = pos(a - 1, b); v.move('m' + a + b + 'z', true, [[0, Object.assign({}, A, { o: 0 })], [c, Object.assign({}, A, { o: 0 })], [c + 60, Object.assign({}, A, { z: 20 }), v.IO], [c + 620, pos(a, b)]]); } else v.move('m' + a + b + 'z', true, v.slide(pos(a, b), c + (a ? 560 : 0), 560, 200)); } };
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) turn(2); }, 3: function (mv) { rest(3); if (mv) turn(3); }, 4: function (mv) { rest(4); if (mv) turn(4); }, 5: function (mv) { rest(5); if (mv) { v.move('mxa', true, v.slide(XA, L(5, '@adds', 0), 600, -200)); v.move('mxb', true, v.slide(XB, L(5, '@twice', 0), 700, -200)); } }, 6: function () { rest(6); } } };
  };

  // step 11: the clerk that never stops (real texts of the test with a fake model server)
  S[11] = function () {
    var s = '', X = 96, W = 1088;
    s += d.duo(X, 180, W, 'In our run, the clerk found the bill', 'What if an agent does not stop?', { on: 1, off: 2, now: ['1@clerk', '1@stop'], wait: 200 }, '#8DA3C4', { c: 'k' }, { on: 1, off: 2, wait: '@what' }) + w.term(X, 108, W, 380, 'The clerk that does not stop', { on: 2, now: [], wait: 0 }) + [0, 1, 2, 3].map(function (i) { return w.cmd(X + 12, 182 + i * 36, W - 24, 'call ' + (i + 1) + ': billpay_find_bills', { on: 2, now: ['2@each'], wait: L(2, '@calls', 0) + i * 300 }); }).join('');
    s += part('<path d="M' + (X + 24) + ',308 H' + (X + W - 24) + '" stroke="#FF8E7A" stroke-width="2.6" stroke-dasharray="10 8"/>', { on: 3, cls: 'code dark', wait: '@limit' }) + w.tag('Step cap: 4', X + W - 110, 254, { on: 3, now: ['3@cap'], wait: '@cap' });
    s += w.cmd(X + 12, 344, W - 24, 'CrewAI: "… you MUST give your absolute best final answer."', { on: 4, now: ['4@best'], wait: '@tells' }) + w.cmd(X + 12, 380, W - 24, 'errors: 0', { on: 4, now: ['4@error'], wait: '@error' }) + w.cmd(X + 12, 434, W - 24, '<tspan fill="#FFA39A">proposal: bill_id = NONE</tspan>', { on: 5, now: ['5@none'], wait: '@proposed' }, 1);
    s += d.duo(X, 516, 532, 'Money for model calls', 'The limit protects it', { on: 6, now: ['6@calls'], wait: '@protects' }, '#7FA487', { c: 'k' }, { on: 6, wait: '@protects' }) + d.duo(652, 516, 532, 'Money of the customer', 'The limit does not protect it', { on: 6, now: ['6@customer'], wait: '@not' }, '#C79C8C', { c: 'badt' }, { on: 6, wait: '@not' });
    s += w.note(X, 640, 'Test with a fake model server, shortened', { on: 2, wait: '@fake' });
    return { s: s };
  };

  // step 12: three gates, and the wrong proposal falls at the first one
  S[12] = function () {
    var s = '', GX = [500, 740, 980], Y = 262, gate = function (i) { return { x: GX[i], y: Y, rx: -8, ry: -14 }; }, at = function (x, y) { return { x: x, y: y || Y, z: 26, rx: -8, ry: -14 }; }, ST = at(200, 210), ST2 = at(200, 322), FALL = { x: 500, y: 450, z: 40, rx: -8, ry: -14 };
    s += v.scene(GX.map(function (x, i) { return v.shade('p2s' + i, 190, 40, .14) + v.glass('p2g' + i, 210, 190, '', { d: 60, r: 32, e: 11 }); }).join('') + v.solid('p2a', 'BILL-1001', 176, 70, 'blue', { d: 30, fs: 25, sub: '$84.20' }) + v.solid('p2n', 'NONE', 176, 70, 'slate', { d: 30, fs: 25, sub: 'no amount' }) + v.solid('p2x', 'NONE', 176, 70, 'clay', { d: 30, fs: 25, sub: 'no amount' }), { on: 0 }, 'p2z', [2600, '50% 38%']);
    s += w.txt(112, 140, 'Proposals of the team', { on: 0 }, B) + [['The check in code', 3, '@checks', 'guardrail'], ['A person says yes', 5, '@yes', 'approval'], ['Your code pays', 6, '@pays', 'cost']].map(function (q, i) { return w.tag(q[0], GX[i], 392, { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + part(k.known(q[3], GX[i], 134, 40), KP({ on: q[1], wait: q[2] })); }).join('');
    s += w.ltag('Agents: tools that only read', 96, 566, { on: 1, now: ['1@read'], wait: '@read' }) + w.ltag('The team proposes', 96, 616, { on: 2, now: ['2@proposes'], wait: '@proposes' });
    s += [['A bill of this customer?', '@customer'], ['Is it open?', '@open'], ['Is the amount right?', '@amount']].map(function (q, i) { return part('<circle cx="696" cy="' + (506 + i * 44) + '" r="11" fill="#fff" stroke="#A7B0C2" stroke-width="1.8"/>', KP({ on: 3, off: i ? 5 : '4@stops', wait: q[1] })) + (i ? '' : w.no(696, 506, { on: 4, off: 5, wait: '@stops' })) + w.ok(696, 506 + i * 44, { on: 5, wait: 150 + i * 200 }) + w.txt(724, 514 + i * 44, q[0], { on: 3, wait: q[1] }); }).join('') + w.tag('The same values', 980, 440, { on: 6, now: ['6@same'], wait: '@same' }) + w.tag('Stops here', 500, 530, { on: 4, now: ['4@stops'], wait: '@stops' });
    function rest(n) { GX.forEach(function (x, i) { v.move('p2g' + i, false, [[0, gate(i)]]); v.move('p2s' + i, false, [[0, { x: x, y: 372, z: -80 }]]); }); v.move('p2a', false, [[0, n < 2 ? GONE : n < 4 ? ST : n === 4 ? at(GX[0]) : at(GX[n - 4])]]); v.move('p2n', false, [[0, n > 1 && n < 4 ? ST2 : GONE]]); v.move('p2x', false, [[0, n > 3 ? FALL : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) { v.move('p2a', true, v.slide(ST, L(2, '@proposes', 0), 600, -160)); v.move('p2n', true, v.slide(ST2, L(2, '@proposes', 0) + 260, 600, -160)); } }, 3: function (mv) { rest(3); v.glow('p2g0r', mv, L(3, '@checks', 0), 1500); },
      4: function (mv) { rest(4); if (mv) { var a = L(4, '@none', -500), g = at(GX[0]), way = [[0, ST2], [a, ST2, v.IO], [a + 700, g]].concat(v.fall(g, FALL, a + 1000, 900).slice(1)); v.move('p2n', true, way); v.move('p2x', true, way); v.tint('p2n', 'p2x', way, a + 760, 240); v.move('p2a', true, [[0, ST], [a + 2100, ST, v.IO], [a + 2900, g]]); } },
      5: function (mv) { rest(5); if (mv) { var a = L(5, '@sees', 0); v.move('p2a', true, [[0, at(GX[0])], [a, at(GX[0]), v.IO], [a + 800, at(GX[1])]]); v.glow('p2g1r', true, L(5, '@yes', 0), 1200); } }, 6: function (mv) { rest(6); if (mv) { var a = L(6, '@yes', 0); v.move('p2a', true, [[0, at(GX[1])], [a, at(GX[1]), v.IO], [a + 800, at(GX[2])]]); v.glow('p2g2r', true, a + 500, 1200); } } } };
  };

  // step 13: the three builds side by side
  S[13] = function () {
    var s = '', X = 96, Y = 108, H = 66, CX = [430, 560, 770], R = [['His own loop', '1', '3', 'only his own', 2, '@loop', '@three'], ['CrewAI crew', '2', '3', 'his, and CrewAI text', 3, '@crew', '@three'], ['Group chat', '2', '3', 'his, and the full chat', 3, '@group', '@group+400']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="1088" height="' + (64 + R.length * H) + '" rx="14"/>' + text(130, Y + 40, 'The build', B) + text(CX[0], Y + 40, 'Agents', { a: 'middle', s: bold }) + text(CX[1], Y + 40, 'Calls', { a: 'middle', s: bold }) + text(CX[2] - 100, Y + 40, 'Text that the model reads', B), KP({ on: 0 }));
    s += R.map(function (r, i) { var y = Y + 60 + i * H + H / 2; return part('<path d="M120,' + (y - H / 2) + ' H1160" stroke="#E3E7EF" stroke-width="1.6"/><rect class="hl" x="108" y="' + (y - 27) + '" width="1064" height="54" rx="10"/>' + text(130, y + 8, r[0], B), KP({ on: 1, now: [r[4] + r[5]], wait: k.when(1, '@three', 0) + i * 260 })) + part(text(CX[0], y + 8, r[1], { a: 'middle' }), KP({ on: r[4], wait: r[5] })) + part(text(CX[1], y + 8, r[2], { a: 'middle', s: bold }), KP({ on: r[4], wait: r[6] })) + part(text(CX[2] - 100, y + 8, r[3]), KP({ on: 4, wait: '@adds' })); }).join('');
    s += w.tag('No call saved', 230, 420, { on: 4, now: ['4@saved'], wait: '@saved' }) + d.duo(400, 392, 784, 'A wrong answer?', 'Read two prompts, and the text of the framework', { on: 5, now: ['5@wrong'], wait: '@wrong' }, '#C79C8C', { c: 'k' }, { on: 5, wait: '@read' });
    s += w.issue(X, 502, 700, 132, 'Build it with several agents', 231, { on: 6, now: ['6@issue'], wait: '@keeps' }, { by: 'one agent, 3 calls', repo: 'billbird / assistant' }) + w.tag('He keeps one agent', 980, 566, { on: 6, now: ['6@one'], wait: '@one' });
    return { s: s };
  };

  // step 14: the choice
  S[14] = function () {
    var s = d.when([['Does a step need the last one?', 'As in a payment', 'Yes', 'One agent', 'With tools', 2, 2, '@result', '@one', '@tools', 'No'], ['Parts at the same time?', 'And code can check each one', 'Yes', 'A team', 'Example: 30 statements', 3, 3, '@code', '@team', '@team']], { n: 2, nw: 200 }) + k.person('Sam', 640, 420, 2.2, { on: 0, off: 2 }) + w.tag('One agent, or a team?', 850, 230, { on: 1, off: 2, now: ['1@choice'], wait: '@team' }), P = [['CrewAI', 'roles and tasks', 'violet', 6, '@crewai'], ['Agent Framework', 'turns in one chat', 'sky', 6, '@framework'], ['LangGraph', 'a graph of steps', 'mint', 7, '@langgraph']], pos = function (i) { return { x: 270 + i * 370, y: 510, rx: -14, ry: -5 }; };
    s += w.txt(96, 420, 'What do you want to control?', { on: 5, wait: '@control' }, B) + v.scene(P.map(function (q, i) { return v.solid('c4' + i, q[0], 326, 104, q[2], { d: 44, fs: 28, r: 16, sub: q[1] }); }).join(''), { on: 0 }, 'c4z', [2600, '50% 70%']) + w.tag('One agent for each, code checks the sums', 640, 372, { on: 4, now: ['4@each'], wait: '@example' });
    function rest(n) { P.forEach(function (q, i) { v.move('c4' + i, false, [[0, n >= q[3] ? pos(i) : GONE]]); }); }
    var come = function (n) { P.forEach(function (q, i) { if (q[3] === n) v.move('c4' + i, true, v.drop(pos(i), L(n, q[4], 0), 620, 110)); }); };
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function (mv) { rest(6); if (mv) come(6); }, 7: function (mv) { rest(7); if (mv) come(7); } } };
  };

  // step 15: dos and don'ts
  S[15] = function () {
    return { s: d.dos([['Build it with one agent first', 'And count its calls', 1, '@one', '@count'], ['Set two limits', 'For each agent, and the full run', 2, '@limit', '@each'], ['Check each result in code', 'A limit can force an answer', 3, '@check', '@force'], ['Only the last agent ends the chat', 'No other word can end it', 4, '@last', '@other']],
      [['Give an agent a tool that pays', 'Also when the framework asks', 5, '@tool', '@framework'], ['Believe the call counter', 'Test it with the log of the model', 6, '@believe', '@log'], ['Copy an old example', 'Does the library still live?', 7, '@copy', '@library']]) };
  };

  // step 16: the whole picture, and your turn
  S[16] = function () {
    var s = '', P = { x: 300, y: 218, rx: -12, ry: 6 }, N = [['a', k.signed('agent', 'Clerk', 28), 'violet'], ['b', k.signed('agent', 'Planner', 28), 'sky']], X = [-88, 88], pos = function (i) { return v.on(P, { x: X[i], y: 4, z: -26 }); };
    s += w.txt(130, 112, 'Framework: order, space, end', { on: 2, now: [], wait: '@framework' }, B) + v.scene(v.glass('z6w', 410, 142, '', { d: 74, r: 28, e: 9 }) + N.map(function (n) { return v.solid('z6' + n[0], n[1], 164, 78, n[2], { d: 40, fs: 26 }); }).join(''), { on: 0 }, 'z6z', [2600, '25% 28%']);
    s += w.ar('M526,206 H592', [604, 206], { on: 3, wait: '@proposes' }, NAVY) + [['Check', d.WARM, 616, '@checks', 'guardrail'], ['A yes', d.GIT, 812, '@yes', 'approval'], ['Pay', d.LOC, 1008, '@pays', 'cost']].map(function (q, i) { return w.block(q[2], 174, 156, 64, q[0], q[1][0], q[1][1], { on: 3, now: ['3' + q[3]], wait: q[3] }, q[4]) + (i ? w.ar('M' + (q[2] - 34) + ',206 H' + (q[2] - 20), [q[2] - 8, 206], { on: 3, wait: q[3] }, NAVY) : ''); }).join('') + w.txt(616, 280, 'your own code', { on: 3, wait: '@code' }, { c: 'k' });
    s += part('<rect class="sheet" x="96" y="336" width="1088" height="236" rx="14"/>' + text(124, 378, 'Your turn: the crew of this lesson', B), KP({ on: 4, wait: 0 })) + [['Set its limit to 1', 4, '@limit'], ['Read the proposal: does your check stop it?', 5, '@read'], ['Do the job with one agent, and count the calls', 6, '@same']].map(function (q, i) { return d.num(140, 424 + i * 48, i + 1, { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + w.txt(170, 432 + i * 48, q[0], { on: q[1], wait: q[2] }); }).join('');
    function rest(n) { v.move('z6w', false, [[0, P]]); N.forEach(function (q, i) { v.move('z6' + q[0], false, [[0, n > 0 ? pos(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) N.forEach(function (q, i) { v.move('z6' + q[0], true, v.drop(pos(i), L(1, '@picture', 0) + i * 300, 600, 40)); }); }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };
})();
