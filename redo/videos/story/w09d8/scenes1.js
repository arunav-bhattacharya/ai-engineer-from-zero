/* Steps 2 to 9 */
(function () {
  var k = KIT, S = k.S, t = k.h, v = k.studio, w = k.work, d = k.d3, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, RED = t.RED, B = w.B, KP = w.KP, C = k.tokd, SAM = k.CAST.Sam, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  var bold = 'font-weight:650', hop = function (id, p, a) { v.move(id, true, [[0, p], [a, p, v.OUT], [a + 260, Object.assign({}, p, { y: p.y - 12, z: (p.z || 0) + 56 }), v.IO], [a + 880, p]]); };
  // lines of code: [text, beat, word, words that light it]
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }
  t.H1 = { top: '#8E9F66', topD: '#728251', hair: '#C9A26B', cut: 'short', skin: '#EBC7A6', skinD: '#D2A983', pants: '#465069', pantsD: '#394259' };
  t.H2 = { top: '#C48C7D', topD: '#A87265', hair: '#2F2A2E', cut: 'bob', skin: '#C99873', skinD: '#AE7F5C', pants: '#5A6884', pantsD: '#465069' };
  t.LEAD = { top: '#A394B8', topD: '#84749B', hair: '#8A8F9B', cut: 'bun', wears: 'blazer', skin: '#E3B999', skinD: '#C99B7C', pants: '#465069', pantsD: '#394259' };
  var R = t.R = { x: 392, y: 396, f: 1.62, n: 'PartyHall', U: 104, V: 62, o: {} };

  // step 2: the issue, the agent of today, the plan
  S[2] = function () {
    var s = '', X = 96, R = 652, W = 532, box = function (x, y, a, b, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="264" height="92" rx="18"/><rect x="' + x + '" y="' + y + '" width="252" height="80" rx="14" fill="' + c + '"/>' + k.known('agent', x + 38, y + 40, 46) + text(x + 72, y + 35, a, { s: bold }) + text(x + 72, y + 64, b, { c: 'k' }), KP(o)); };
    s += k.person('Sam', 170, 250, 1.5, { on: 0, now: ['1@sam', '3@sam'] }) + w.txt(300, 146, 'Today: one agent', { on: 1, wait: '@one' }, B) + box(300, 170, 'Assistant', 'finds and pays', '#E3EFE3', { on: 1, now: ['1@assistant'], wait: '@assistant' });
    s += w.issue(R, 110, W, 132, 'Build it with several agents', 231, { on: 2, now: ['2@version'], wait: '@team' }, { by: 'use a framework', repo: 'billbird / assistant' });
    s += w.txt(X, 360, 'The plan of Sam: a team', { on: 3, wait: '@plan' }, B) + box(X, 388, 'Clerk', 'finds the bill', '#E9E2F1', { on: 3, now: ['3@clerk'], wait: '@clerk' }) + w.ar('M358,428 H398', [410, 428], { on: 4, wait: '@reads' }, NAVY) + box(422, 388, 'Planner', 'proposes to pay', '#DCE5F4', { on: 4, now: ['4@planner'], wait: '@planner' });
    s += part(k.logo('crewai', 760, 428, 40) + text(796, 437, 'CrewAI', B), KP({ on: 5, now: [], wait: '@two' })) + w.txt(930, 437, 'Agent Framework', { on: 5, wait: '@frameworks' }, B) + w.tag('And the one agent of today', 940, 512, { on: 5, now: ['5@compares'], wait: '@compares' });
    return { s: s };
  };

  // step 3: by hand, or a box that takes four parts
  S[3] = function () {
    var s = '', P = { x: 640, y: 420, rx: -12, ry: -4 }, N = [['a', k.signed('agent', 'Agents', 32), 'violet', '@agents', 3, 'with instructions'], ['b', 'Shared space', 'sand', '@space', 4, 'each sees the work'], ['c', 'Who is next', 'sky', '@next', 5, 'a rule'], ['d', 'The end', 'mint', '@end', 5, 'a rule']], X = [-318, -106, 106, 318], pos = function (i) { return v.on(P, { x: X[i], y: 6, z: -28 }); };
    s += w.ltag('By hand', 96, 128, { on: 1, now: ['1@hand'], wait: '@sam' }) + w.block(230, 100, 150, 56, 'Clerk', d.GIT[0], d.GIT[1], { on: 1, now: ['2@clerk'], wait: '@two' }, 'agent') + w.ar('M390,128 H506', [518, 128], { on: 2, wait: '@puts' }, NAVY) + w.block(530, 100, 310, 56, 'Prompt of the planner', d.LOC[0], d.LOC[1], { on: 2, now: ['2@prompt'], wait: '@puts' }, 'prompt');
    s += w.ltag('Framework', 96, 236, { on: 3, now: ['3@framework'], wait: '@framework' }) + v.scene(v.shade('f3f', 900, 90, .14) + v.glass('f3w', 900, 216, '', { d: 96, r: 34, e: 10 }) + N.map(function (n) { return v.solid('f3' + n[0], n[1], 196, 130, n[2], { d: 50, fs: 27, r: 16, sub: n[5] }); }).join(''), { on: 3, wait: 0 }, 'f3z', [2600, '50% 56%']);
    s += w.tag('The same model calls', 420, 592, { on: 6, now: ['6@same'], wait: '@same' }) + w.tag('It decides when, and with which text', 780, 592, { on: 6, now: ['6@decides'], wait: '@decides' });
    function rest(n) { v.move('f3f', false, [[0, { x: 640, y: 546, z: -80 }]]); v.move('f3w', false, [[0, P]]); N.forEach(function (q, i) { v.move('f3' + q[0], false, [[0, n >= q[4] ? pos(i) : GONE]]); }); }
    var come = function (n) { N.forEach(function (q, i) { if (q[4] === n) v.move('f3' + q[0], true, v.drop(pos(i), L(n, q[3], 0), 640, 140)); }); };
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) come(3); }, 4: function (mv) { rest(4); if (mv) come(4); }, 5: function (mv) { rest(5); if (mv) come(5); }, 6: function () { rest(6); } } };
  };

  // step 4: the board, the meeting, the cash box
  S[4] = function () {
    var X = 760, s = t.room(R, { on: 0 }) + t.thing(R, 'TicketBoard', 0, 0, 0, { on: 2, off: '3@finishes', now: ['2@board', '2@ticket'], wait: '@board' }, { m: 3 }) + t.thing(R, 'TicketBoard', 0, 0, 0, { on: 3, now: ['3@ticket'], wait: '@finishes' }, { m: 3, done: 1 }) + t.thing(R, 'HallClock', 0, 0, 0, { on: 5, now: ['5@clock'], wait: '@clock' }, { a: 200 });
    s += '<g id="sam4">' + t.who(R, 88, -46, SAM, { on: 0, off: '6@opens', now: ['1@sam', '6@sam'] }, { flip: 1 }) + t.who(R, 88, -46, SAM, { on: 6, now: ['6@opens'], wait: '@opens' }, { flip: 1, pose: 'type' }) + '</g>' + t.who(R, -62, 22, t.H1, { on: 2, off: '3@gives', now: ['2@helper', '3@helper'], wait: '@helper' }, {}) + t.who(R, -62, 22, t.H1, { on: 3, off: '4@second', now: ['3@gives'], wait: '@gives' }, { pose: 'type' }) + t.who(R, -10, 22, t.H2, { on: 2, off: '4@second', now: ['3@next'], wait: '@helper' }, { flip: 1 });
    // the result, a small sheet: from the first helper to the next one
    var p1 = t.at(R, -44, 18, 50), p2 = t.at(R, -24, 16, 47);
    s += '<g id="res4">' + part('<ellipse class="halo" cx="' + p2[0] + '" cy="' + p2[1] + '" rx="34" ry="19"/>' + draw('Sheet', p2[0], p2[1], R.f, { s: .4, f: '#DDEBDA', c: '#5E8B6A' }), KP({ on: 3, off: '4@second', now: ['3@gives'], wait: '@gives' })) + '</g>';
    s += t.thing(R, 'MeetTable', -28, -12, 0, { on: 4, now: ['4@meeting', '4@table', '6@helpers'], wait: '@second' }, { who: [t.H1, t.H2] }, 60) + t.who(R, 78, 26, t.LEAD, { on: 4, now: ['4@leader'], wait: '@leader' }, { flip: 1 });
    s += w.tag('“You are next”', 590, 262, { on: 4, off: 5, now: ['4@speaks'], wait: '@speaks' });
    s += t.tag('Sam', 470, 610, { on: 0, now: ['1@sam', '6@sam'] });
    s += t.card(X, 112, 424, ['Way 1: a board', 'one ticket for each helper'], { on: 2, now: ['2@first'], wait: '@first' }, '#8DA3C4') + w.txt(X + 26, 240, 'The result goes to the next one', { on: 3, wait: '@result' }) + t.card(X, 276, 424, ['Way 2: a meeting', 'a leader and a clock'], { on: 4, now: ['4@second'], wait: '@second' }, '#84749B') + w.txt(X + 26, 404, 'The clock ends it, finished or not', { on: 5, wait: '@ends' });
    // both helpers write; Sam goes to the end of the table and opens the box
    s += [[-60, '@write', 0], [-28, '@write', 250]].map(function (q) { var e = t.at(R, q[0], -14, 28.5); return part(t.pencil(e[0], e[1], 44, 14), KP({ on: 6, now: ['6@note'], wait: L(6, q[1], 0) + q[2] })); }).join('') + t.thing(R, 'CashBox', 10, -12, 28, { on: 6, now: ['6@opens'], wait: '@opens' }, { open: 1 }, 26);
    s += t.card(X, 452, 424, ['Helpers: a note', 'Sam: the cash box'], { on: 6, now: ['6@note'], wait: '@note' }, '#C48C7D');
    var d1 = [p1[0] - p2[0], p1[1] - p2[1]], e1 = t.at(R, 70, -34), e0 = t.at(R, 88, -46), d2 = [e1[0] - e0[0], e1[1] - e0[1]], E = 'ease-in-out', go = {}; [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function () { k.fly('sam4', false, [[0, [0, 0], 1]]); }; });
    go[3] = function (mv) { k.fly('sam4', false, [[0, [0, 0], 1]]); var a = L(3, '@gives', 0) + 350; k.fly('res4', mv, [[0, d1, 1], [a, d1, 1, E], [a + 900, [0, 0], 1]]); };
    go[6] = function (mv) { var a = L(6, '@sam', 0); k.fly('sam4', mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 700, d2, 1]]); };
    return { s: s, go: go };
  };

  // step 5: the pairs
  S[5] = function () {
    return { s: d.table(96, 104, 1088, [132, 470], ['At the party', 'In the code'], [
      [['The board', 1, '@board'], ['A crew, in CrewAI', 1, '@crew']], [['The meeting', 2, '@meeting'], ['A group chat, in Agent Framework', 2, '@group']], [['The leader', 3, '@leader'], ['The rule for the next speaker', 3, '@rule']],
      [['The clock', 3, '@clock'], ['The rule for the end', 3, '@end']], [['The note, the cash box', 4, '@note'], ['A proposal, and your own code', 4, '@code']], [['People remember', 5, '@people'], ['An agent reads the full chat each time', 5, '@agent']]], { H: 78, HD: 56 }) };
  };

  // step 6: the crew in code (shortened from w09/billpay_crew.py)
  S[6] = function () {
    var s = '', X = 96, W = 760, f = C.f, q = C.s, T = [['clerk = ' + f('Agent') + '(role=' + q('"Bills clerk"') + ', goal=…)', 1, '@role', ['1@role']], ['planner = ' + f('Agent') + '(role=' + q('"Payment planner"') + ', goal=…)', 1, '@goal', ['1@role']], ['', 0], ['find = ' + f('Task') + '(' + q('"Find the bills …"') + ', agent=clerk)', 2, '@one', ['2@clerk']], ['propose = ' + f('Task') + '(' + q('"Propose one …"') + ', agent=planner,', 3, '@two', ['3@planner']], ['               context=[find])', 3, '@context', ['3@context', '4@result']], ['', 0], ['crew = ' + f('Crew') + '(agents=[…], tasks=[find, propose])', 5, '@crew', ['5@crew']], ['crew.' + f('kickoff') + '()', 5, '@starts', ['5@starts']]];
    s += w.ide(X, 110, W, 402, 'billpay_crew.py', { on: 0 }, 'Python') + code(X, 188, W, T, 36) + part(k.logo('crewai', 916, 142, 44) + text(954, 151, 'CrewAI', B), KP({ on: 1, wait: 0 }));
    s += w.block(884, 190, 300, 64, 'Task 1: the clerk', d.GIT[0], d.GIT[1], { on: 2, now: ['2@one'], wait: '@one' }) + w.block(884, 356, 300, 64, 'Task 2: the planner', d.LOC[0], d.LOC[1], { on: 3, now: ['3@two'], wait: '@two' }) + w.ar('M1034,262 V328', [1034, 340], { on: 4, wait: '@puts' }, NAVY, { a: 90 }) + w.txt(1052, 312, 'the result', { on: 4, wait: '@result' }, { c: 'k' });
    s += w.note(X, 548, 'Shortened from the code of the lesson', { on: 1, wait: '@role' });
    return { s: s };
  };

  // step 7: the real run
  S[7] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 1088;
    s += w.term(X, 108, W, 254, 'Terminal', { on: 1, now: [], wait: 0 }) + w.typ('ty7', X + 12, 182, W - 24, '$ uv run --project envs/crewai python -m billpay_crew', { on: 1, now: [], wait: 0 }, L(1, '@ran', 0) - 100, 42) + w.cmd(X + 12, 220, W - 24, 'billpay_find_bills("power")  -> BILL-1001, City Power, $84.20', { on: 2, now: ['2@tool'], wait: '@tool' });
    s += w.cmd(X + 12, 258, W - 24, "proposal: {'bill_id': 'BILL-1001', 'amount_usd': 84.2, …}", { on: 3, now: ['3@proposed'], wait: '@proposed' }) + w.cmd(X + 12, 296, W - 24, 'model calls: 3', { on: 3, now: ['3@three'], wait: '@three' }) + w.cmd(X + 12, 334, W - 24, 'Pay $84.20 for BILL-1001? yes/no:', { on: 3, now: [], wait: '@calls' });
    s += w.note(X + W, 392, 'Real run of a small model, shortened', { on: 1, wait: '@ran' }, 'end') + w.txt(X, 440, 'Two decisions', { on: 4, wait: 0 }, B);
    s += d.duo(X, 466, 532, 'Memory', 'It makes more model calls', { on: 4, now: ['4@memory'], wait: '@memory' }, '#84749B', { c: 'k' }, { on: 4, wait: '@more' }) + d.duo(652, 466, 532, 'Usage data to the makers', 'CREWAI_DISABLE_TELEMETRY=true', { on: 5, now: ['5@data'], wait: '@data' }, '#8DA3C4', { c: 'k' }, { on: 5, wait: '@switch' });
    return k.typed({ s: s }, 5);
  };

  // step 8: the group chat in code (shortened from w09/billpay_groupchat.py)
  S[8] = function () {
    var s = '', X = 96, W = 700, f = C.f, T = [['chat = ' + f('GroupChatBuilder') + '(', 1, '@group', ['1@group', '1@conversation']], ['    participants=[clerk, planner],', 2, '@agent', ['2@agent']], ['    selection_func=next_speaker,', 3, '@first', ['3@speaker']], ['    termination_condition=planner_done,', 4, '@ends', ['4@ends', '5@rule']], ['    max_rounds=' + C.n('4') + ',', 4, '@four', ['4@four']], [').' + f('build') + '()', 1, '@chat', []]], M = [['Request', 'Pay my power bill', '#EEF1F7', 1, '@conversation'], ['Clerk', 'BILL-1001, $84.20', '#E9E2F1', 2, '@adds'], ['Planner', '{"bill_id": "BILL-1001", …}', '#DCE5F4', 4, '@proposal']];
    s += w.ide(X, 110, W, 290, 'billpay_groupchat.py', { on: 0 }, 'Python') + code(X, 188, W, T, 36) + w.txt(828, 146, 'One conversation', { on: 1, wait: '@one' }, B);
    s += M.map(function (m, i) { var y = 168 + i * 84; return part('<rect class="hl" x="822" y="' + (y - 6) + '" width="368" height="88" rx="18"/><rect x="828" y="' + y + '" width="356" height="76" rx="14" fill="' + m[2] + '"/>' + text(850, y + 32, m[0], B) + text(850, y + 60, m[1], { c: 'k' }), KP({ on: m[3], now: [], wait: m[4] })); }).join('');
    s += d.duo(X, 440, 532, 'Rule 1: who speaks next', 'The clerk, then the planner', { on: 3, now: ['3@first'], wait: '@first' }, '#84749B', { c: 'k' }, { on: 3, wait: '@clerk' }) + d.duo(652, 440, 532, 'Rule 2: when it ends', 'A proposal of the planner, or 4 turns', { on: 4, now: ['4@second', '5@only'], wait: '@second' }, '#5E9698', { c: 'k' }, { on: 4, wait: '@proposal' });
    s += w.tag('3 model calls too', 640, 596, { on: 6, now: ['6@three'], wait: '@three' }) + w.note(X, 636, 'Shortened from the code of the lesson', { on: 1, wait: '@conversation' });
    return { s: s };
  };

  // step 9: three names
  S[9] = function () {
    return { s: d.table(96, 104, 1088, [132, 470], ['The library', 'Its state, December 2026'], [
      [['AutoGen', 1, '@autogen'], ['No new features, the code is archived', 2, '@new']], [['Agent Framework', 3, '@agent'], ['The next one of Microsoft: start here', 3, '@start']], [['AG2', 4, '@third'], ['A copy of AutoGen, by volunteers', 4, '@volunteers']]], { H: 96, HD: 58 }) + w.tag('Before you copy: the name, and the last release', 640, 520, { on: 5, now: ['5@name', '5@last'], wait: '@name' }) };
  };
})();
