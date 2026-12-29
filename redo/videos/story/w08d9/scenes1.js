/* Steps 2 to 5, 8, 9, 11 and 12: the issue, the office, the names, one node, the graph, the copies, the two places, the stop. */
(function () {
  var k = KIT, S = k.S, t = k.h, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = t.C, X = 96, K = C2.k, f = C2.f, q = C2.s;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); };

  // step 2: the issue and the loop
  S[2] = function () {
    var s = '', W = 680, U = W - 24, y = function (i) { return 424 + i * 36; };
    s += w.who('Daniel', 996, 268, 1.85, { on: 0, now: ['1@daniel'] });
    s += w.issue(X, 106, W, 206, 'Customer said yes, nothing was paid', 72, { on: 2, now: ['2@issue'], wait: '@issue' }, { by: 'this morning', repo: 'bill-app / agent' }) + w.txt(X + 26, 282, 'It happened after a deploy.', { on: 2, now: [], wait: '@deploy' });
    s += w.ide(X, 344, W, 268, 'agent.py', { on: 3, now: ['3@code'], wait: '@code' }, 'Python');
    ['messages = []', K('while') + ' True:', '    messages.' + f('append') + '(' + f('next_message') + '())', '    reply = ' + f('model') + '(messages, tools)', '    messages.' + f('append') + '(reply)'].forEach(function (c, i) { s += w.src(X + 12, y(i), U, i + 1, c, { on: 3, now: [['3@list', '4@list', '5@list'], ['3@loop', '4@loop'], ['4@messages'], ['4@model'], []][i], wait: L(3, '@code') + 200 + i * 90 }); });
    s += w.ltag('In memory', 440, 424, { on: 5, now: ['5@memory'], wait: '@memory' });
    s += w.paper(812, 372, 372, 206, 'What is missing', C.red, { on: 5, now: ['6@needs'], wait: '@ends' }) + w.no(848, 470, { on: 6, now: ['6@save'], wait: '@save' }) + w.txt(876, 478, 'Save its work', { on: 6, wait: '@save' }) + w.no(848, 526, { on: 6, wait: '@wait' }) + w.txt(876, 534, 'A wait that survives', { on: 6, wait: '@wait' }) + w.note(X, 640, 'Short form of the code', { on: 3, wait: '@code' });
    return { s: s };
  };

  // step 3: the city office
  S[3] = function () {
    var s = '', Z = 820, V = 364;
    s += t.office() + t.desk(0, { on: 0, now: ['3@desk'] }) + t.desk(1, { on: 0, now: ['3@desk#2'] }) + t.desk(2, { on: 0, now: ['5@boss'] }, { pile: ['#fff'] }) + t.rosa({ on: 0, now: ['2@person'] }) + t.copier({ on: 0, now: ['4@clerk', '4@copy'] }, { sheet: 1 });
    s += t.file(0, { on: 2, off: '3@desk#2', now: ['2@file'], wait: '@file' }) + t.file(1, { on: 3, off: '5@desk', now: ['4@file'], wait: '@desk#2' }) + t.file(2, { on: 5, now: ['5@file'], wait: '@desk' }) + t.copy({ on: 4, wait: '@makes' });
    s += w.tag('File 1207', 330, 626, { on: 2, now: ['2@number'], wait: '@number' }) + w.tag('Signature of the boss: not yet', 640, 626, { on: 5, now: ['5@boss'], wait: '@signature' });
    s += w.tag('Boss', 676, 380, { on: 5, now: [], wait: '@boss' });
    [['A file with a number', 2, '@file', C.plum], ['Each desk adds one page', 3, '@adds', C.blue], ['A clerk makes a copy', 4, '@clerk', C.teal], ['The file waits for the boss', 5, '@stays', C.red]].forEach(function (r, i) { s += w.card(Z, 150 + i * 104, V, [r[0]], { on: r[1], now: [r[1] + r[2]], wait: r[2] }, r[3]); });
    // the copy goes from the file to the copier and stays there
    var a = L(4, '@copy') - 100, TOP = t.TOP; return { s: s, go: { 4: function (mv) { k.fly('cp3', mv, mv ? [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 450, [TOP[0] / 2, TOP[1] / 2 - 26], 1, 'ease-in-out'], [a + 900, TOP, 1]] : [[0, TOP, 1]]); }, 5: function () { k.fly('cp3', false, [[0, TOP, 1]]); } } };
  };

  // step 4: the names
  S[4] = function () {
    var s = w.txt(X + 24, 132, 'In the office', { on: 0 }, B) + w.txt(626, 132, 'In LangGraph', { on: 1, wait: '@langgraph' }, B);
    [['The file', 'State', 'the data that all steps share', 3, '@file', '@state', C.plum], ['A desk', 'Node', 'one step, a function', 4, '@desk', '@node', C.blue], ['The way to the next desk', '#8793AC'], ['The clerk with the copies', '#8793AC'], ['The number of the file', '#8793AC']].forEach(function (r, i) {
      var y = 186 + i * 84, late = i > 1;
      s += w.card(X, y - 30, 400, [r[0]], { on: 0, now: late ? ['2@others'] : ['2@two', r[3] + r[4]] }, late ? r[1] : r[6]);
      if (late) { s += part('<rect class="own" x="610" y="' + (y - 30) + '" width="574" height="60" rx="11" fill="#F5F7FB" stroke="#9AA5B8" stroke-width="2" stroke-dasharray="7 6"/>' + text(634, y + 8, 'its name comes later', { c: 'k' }), KP({ on: 2, now: [], wait: L(2, '@others') + (i - 2) * 160 })); return; }
      s += part('<rect class="own" x="610" y="' + (y - 30) + '" width="574" height="60" rx="11" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="7 6"/>' + text(897, y + 8.2, '?', { a: 'middle', s: w.bold }), KP({ on: 1, off: r[3] + r[5], wait: '@name' }));
      s += w.ar('M510,' + y + ' H584', [596, y], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="604" y="' + (y - 36) + '" width="586" height="72" rx="13"/><rect class="sheet" x="610" y="' + (y - 30) + '" width="574" height="60" rx="11"/>' + text(634, y + 8, r[1], B) + text(832, y + 8, r[2], { c: 'k' }), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] }));
    });
    return { s: s };
  };

  // step 5: one node, one change
  S[5] = function () {
    var s = '', W = 540, U = W - 24, G = { x: 936, y: 352, rx: -10, ry: -10 }, on = function (y) { return k.studio.on(G, { x: 0, y: y, z: -14 }); };
    s += w.ide(X, 122, W, 236, 'graph.py', { on: 0, now: ['1@node'] }, 'Python');
    [K('def') + ' ' + f('approve') + '(state):', '    # ask Rosa for her yes', '    ' + K('return') + ' {' + q('"approved"') + ': True}'].forEach(function (c, i) { s += w.src(X + 12, 212 + i * 46, U, i + 1, c, { on: 0, now: [['2@function', '2@state'], [], ['2@change', '5@returns']][i] }); });
    s += h.duo(X, 400, 258, 'In', 'the state', { on: 2, now: ['2@state'], wait: '@state' }, C.plum) + h.duo(X + 282, 400, 258, 'Out', 'a small change', { on: 2, now: ['2@change'], wait: '@change' }, C.olive);
    s += w.txt(936, 142, 'The state of the chat with Rosa', { on: 3, wait: '@state' }, { a: 'middle', s: w.bold }) + w.ltag('The other fields stay', X, 560, { on: 6, now: ['6@stay'], wait: '@stay' });
    var D = k.blocks('n5', [{ k: 'g', glass: 1, w: 470, h: 346, d: 70, p: G, b: 3, at: L(3, '@state'), way: 'side' }, { k: 'm', t: 'messages: 4', w: 380, h: 80, c: 'sky', fs: 28, d: 40, p: on(-100), b: 4, at: L(4, '@messages'), hop: [[6, L(6, '@messages')]] }, { k: 'r', t: 'route: account', w: 380, h: 80, c: 'violet', fs: 28, d: 40, p: on(0), b: 4, at: L(4, '@label') }, { k: 'e', t: 'approved: false', w: 380, h: 80, c: 'slate', fs: 28, d: 40, p: on(100), b: 4, at: L(4, '@approved'), off: [6, L(6, '@puts', -150), G.x, 500] }, { k: 'a', t: 'approved: true', w: 380, h: 80, c: 'mint', fs: 28, d: 40, p: on(100), b: 6, at: L(6, '@puts'), way: [470, 304] }], { on: 0 }, [2400, '70% 45%']);
    return { s: s + D.s, go: D.all(6) };
  };

  // one sign for each node, in the whole film
  k.ND = { route: 'router', agent: 'agent', tools: 'tool', approve: 'approval', check: 'guardrail' };
  // the five nodes of the agent, and the way of the request
  var N = { route: [196, 254, 'violet'], agent: [520, 254, 'blue'], check: [1064, 254, 'mint'], approve: [520, 484, 'clay'], tools: [880, 484, 'sand'] };
  S[8] = function () {
    var s = '', I = [], b = { route: [2, '@route'], agent: [3, '@agent'], tools: [4, '@tools'], approve: [5, '@approve'], check: [6, '@check'] };
    Object.keys(N).forEach(function (n, i) { var c = N[n][2] === 'clay' ? 'slate' : N[n][2]; I.push({ k: n, t: k.signed(k.ND[n], n, 34), w: 200, h: 88, c: c, fs: 32, d: 56, p: { x: N[n][0], y: N[n][1] }, b: 1, at: L(1, '@follow') + i * 420, hop: [[b[n][0], L(b[n][0], b[n][1])]] }); });
    I.push({ k: 'q', t: 'Rosa’s request', w: 190, h: 50, c: 'white', fs: 23, d: 22, r: 14, p: { x: 0, y: 0 }, b: 99 });
    s += w.ar('M308,254 H390', [402, 254], { on: 3, wait: 0 }) + w.ar('M632,240 H934', [946, 240], { on: 6, wait: '@last' }, GREEN) + w.ar('M520,306 V418', [520, 430], { on: 5, wait: '@edge' }, NAVY, { a: 90 }) + w.ar('M632,484 H750', [762, 484], { on: 6, wait: '@yes' }) + w.ar('M632,268 H906 V416', [906, 428], { on: 4, wait: '@search' }, NAVY, { a: 90 }) + w.ar('M846,430 V292 H646', [634, 292], { on: 4, wait: '@result' }, GREEN, { a: 180 });
    s += w.txt(196, 332, 'label: account', { on: 2, wait: '@account' }, { a: 'middle', c: 'k' }) + w.txt(1006, 494, 'the bill: $84.20', { on: 4, off: '6@pays', wait: '@search' }, { c: 'k' }) + w.txt(1006, 494, '$84.20 is paid', { on: 6, wait: '@pays' }, { s: w.bold }) + w.txt(400, 492, 'needs a yes', { on: 5, wait: '@person' }, { a: 'end', c: 'k' }) + w.txt(1064, 332, 'tests the reply', { on: 6, wait: '@tests' }, { a: 'middle', c: 'k' });
    s += w.ltag('Same prompts, same tools: only the loop is new', X, 618, { on: 7, now: ['7@loop'], wait: '@only' });
    var up = function (n) { return { x: N[n][0], y: 172, z: 40, rx: -13, ry: -8 }; }, dn = function (n) { return { x: N[n][0], y: 566, z: 40, rx: -13, ry: -8 }; }, st = k.studio;
    var to = function (mv, P) { st.move('m6q', mv, P.length ? P : [[0, { x: 0, y: 0, o: 0 }]]); }, hold = function (a) { return function (mv) { to(false, [[0, a]]); }; };
    var go = function (A, seq) { return function (mv) { var K1 = [[0, A]], P = A; seq.forEach(function (z) { K1.push([z[1], P, st.IO], [z[1] + 800, z[0]]); P = z[0]; }); if (mv) to(true, K1); else to(false, [[0, P]]); }; };
    var D = k.blocks('m6', I, { on: 0 }, [2600, '50% 42%']);
    return { s: s + D.s, go: D.all(7, { 2: function (mv) { if (mv) to(true, st.slide(up('route'), L(2, '@first'), 700, -200)); else to(false, [[0, up('route')]]); }, 3: go(up('route'), [[up('agent'), L(3, '@agent', -300)]]), 4: go(up('agent'), [[dn('tools'), L(4, '@tools', -300)], [up('agent'), L(4, '@back')]]), 5: go(up('agent'), [[dn('approve'), L(5, '@edge')]]), 6: go(dn('approve'), [[dn('tools'), L(6, '@tools', -300)], [up('check'), L(6, '@last')]]), 7: hold(up('check')) }) };
  };

  // step 9: the memory of the server at the left, the copies at the right; the restart takes only the memory
  S[9] = function () {
    var s = '', A = { x: 246, y: 336, rx: -13, ry: -8 }, G = { x: 850, y: 336, rx: -13, ry: -8 }, on = function (x) { return k.studio.on(G, { x: x, y: 2, z: -14 }); }, inA = k.studio.on(A, { x: 0, y: 2, z: -14 }), CP = [['route', '@route'], ['agent', '@agent'], ['tools', '@tools'], ['agent', '@agent#2']];
    s += w.txt(X, 190, 'Memory of the server', { on: 0, now: ['1@server', '5@memory'] }, B) + w.txt(542, 190, 'The copies of the checkpointer', { on: 2, now: ['6@copies'], wait: '@checkpointer' }, B);
    s += w.ar('M412,316 H500', [512, 316], { on: 3, wait: '@saves' }) + w.ltag('One copy after each node: a checkpoint', 542, 500, { on: 3, now: ['3@checkpoint'], wait: '@copy#2' });
    s += w.no(X + 14, 500, { on: 5, wait: '@stops' }) + w.txt(X + 40, 508, 'Restart: empty', { on: 5, wait: '@empty' }, { s: w.bold + ';fill:' + BAD });
    s += w.ltag('The clerk with the copies = the checkpointer', X, 580, { on: 2, now: ['2@clerk'], wait: '@clerk' }) + w.ltag('The copies are still there', 700, 580, { on: 6, now: ['6@still'], wait: '@still' }) + w.ltag('Where is Rosa’s request now?', X, 580, { on: 1, off: 2, now: ['1@where'], wait: '@where' });
    var I = [{ k: 'a', glass: 1, w: 296, h: 176, d: 70, p: A, b: 0 }, { k: 'g', glass: 1, w: 640, h: 176, d: 70, p: G, b: 2, at: L(2, '@checkpointer'), way: 'side' }, { k: 's', t: 'The state', w: 196, h: 104, c: 'blue', fs: 32, d: 40, p: inA, b: 0, off: [5, L(5, '@stops'), A.x, A.y], hop: [[1, L(1, '@request')]] }];
    CP.forEach(function (n, i) { I.push({ k: 'c' + i + 'x', t: n[0], w: 132, h: 104, c: i === 3 ? 'mint' : 'sand', fs: 28, d: 40, p: on(-225 + i * 150), b: i ? 4 : 3, at: i ? L(4, n[1], -300) : L(3, '@copy', 200), way: [A.x, A.y], hop: (i ? [] : [[4, L(4, '@route')]]).concat([[6, L(6, '@there') + i * 120]]) }); });
    var D = k.blocks('c7', I, { on: 0 }, [2600, '45% 45%']); return { s: s + D.s, go: D.all(6) };
  };

  // step 11: two places for the copies
  S[11] = function () {
    k.dir = 'bill-app';
    var s = '', W = 532, R = 652, U = W - 24;
    s += w.ltag('Are the copies in a safe place?', X, 186, { on: 0, off: 2, now: ['1@safe'] }) + w.term(X, 110, W, 254, 'Copies in memory', { on: 2, now: ['3@memory'], wait: 0 }) + w.term(R, 110, W, 254, 'Copies in a file', { on: 2, now: ['4@file'], wait: 0 });
    s += w.typ('ty11a', X + 12, 186, U, '$ uv run python -m lg.run', { on: 2, now: ['2@starts', '3@program'], wait: 0 }, L(2, '@daniel') + 150, 42) + w.cmd(X + 12, 226, U, 'Thread 4f2a91c7: 0 saved messages.', { on: 3, now: ['3@zero'], wait: '@finds' }, 1);
    s += w.typ('ty11b', R + 12, 186, U, '$ uv run python -m lg.run \\', { on: 2, now: ['2@starts'], wait: L(2, '@daniel') + 1350 }, L(2, '@daniel') + 1450, 42) + w.typ('ty11c', R + 12, 216, U, '    --sqlite --thread t7', { on: 2, now: ['2@starts'], wait: L(2, '@daniel') + 1450 }, L(2, '@daniel') + 2560, 42);
    s += w.cmd(R + 12, 256, U, 'Thread t7: 4 saved messages.', { on: 4, now: ['4@four'], wait: '@finds' }) + w.cmd(R + 12, 296, U, 'APPROVAL NEEDED: ... 84.2 ...', { on: 4, now: ['4@yes'], wait: '@asks' }) + w.cmd(R + 12, 330, U, 'approve? [y/N]', { on: 4, wait: '@yes' });
    s += w.note(X, 398, 'Both outputs are shortened. The name of the first thread is an example.', { on: 3, wait: 0 });
    s += w.txt(X, 452, 'Where do you keep the copies?', { on: 5, wait: 0 }, B);
    [['Memory', 'Lost at a restart', 5, 0, '#8793AC'], ['A file', 'Your own computer', 5, '@file', C.blue], ['A database', 'Real customers', 6, '@database', C.teal]].forEach(function (r, i) { s += h.duo(X + i * 370, 478, 348, r[0], r[1], { on: r[2], now: r[3] ? [r[2] + r[3]] : [], wait: r[3] }, r[4]); });
    s += w.ltag('Such as Postgres', X + 740, 610, { on: 6, now: ['6@postgres'], wait: '@postgres' });
    return k.typed({ s: s }, 6);
  };

  // step 12: the stop
  S[12] = function () {
    var s = '', W = 660, U = W - 24, PX = 896, PW = 270;
    s += w.ide(X, 106, W, 236, 'graph.py', { on: 0, now: ['2@node'] }, 'Python');
    [K('def') + ' ' + f('approve') + '(state):', '    answer = ' + f('interrupt') + '(' + q('"Pay $84.20?"') + ')', '    ' + K('return') + ' {' + q('"approved"') + ': answer == ' + q('"yes"') + '}'].forEach(function (c, i) { s += w.src(X + 12, 196 + i * 46, U, i + 1, c, { on: 0, now: [['2@node'], ['2@interrupt', '3@stops', '6@interrupt'], []][i] }); });
    s += w.ltag('The graph stops here', X, 386, { on: 3, now: ['3@stops'], wait: '@stops' }) + w.ltag('The state is saved', X + 330, 386, { on: 3, now: ['3@saved'], wait: '@saved' });
    s += w.ide(X, 430, W, 148, 'app.py', { on: 5, now: ['5@sends'], wait: '@taps' }, 'Python') + w.src(X + 12, 518, U, 1, 'graph.' + f('stream') + '(' + f('Command') + '(resume=' + q('"yes"') + '), thread)', { on: 5, now: ['5@thread'], wait: '@sends' });
    s += w.phone(PX, 106, PW, { on: 3, wait: '@stops' }, { name: 'Bill agent' }) + w.chat(PX, 106, PW, [{ t: 'City Power: $84.20. Pay it today?', o: { on: 3, now: ['4@bill', '4@amount'], wait: '@question' } }, { me: 1, t: 'Yes', o: { on: 5, now: ['5@yes'], wait: '@yes' } }]);
    s += w.ltag('Now, or in two days', X + 400, 618, { on: 4, now: ['4@days'], wait: '@now' }) + w.ltag('interrupt returns: yes', X, 618, { on: 6, now: ['6@yes'], wait: '@gives' });
    return { s: s };
  };
})();
