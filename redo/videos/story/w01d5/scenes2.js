/* Steps 10 to 17: the name, the loop in code, the limit, the no in the code, agent or plain code, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, g = k.hw, w = k.work, KP = w.KP, C2 = k.tokd, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, blk = k.blk, IN = k.tones.IN, GR = k.tones.GR, WH = k.tones.WH, X = 96;
  var dots = function (x, y, n, z, c) { for (var i = 0, s = ''; i < n; i++) s += '<rect x="' + (x + i * (z + 8)) + '" y="' + (y - z / 2) + '" width="' + z + '" height="' + z + '" rx="7" fill="' + (i === n - 1 ? '#E3EFE3' : '#DCE5F4') + '" stroke="' + (i === n - 1 ? '#7FA487' : '#8DA3C4') + '" stroke-width="1.6"/>' + text(x + i * (z + 8) + z / 2, y + 8, i + 1, { a: 'middle' }); return s; };

  // step 10: the name, and where a developer meets it
  S[10] = function () {
    var s = '', T = ['run_tests', 'read_file', 'edit_file', 'run_tests', 'Answer'];
    s += T.map(function (q, i) { return part(text(X + i * 222 + 8, 120, 'Turn ' + (i + 1), { c: 'k' }), KP({ on: 1, wait: L(1, '@five', 0) + i * 280 })) + (i ? w.ar('M' + (X + i * 222 - 38) + ',175 H' + (X + i * 222 - 18), [X + i * 222 - 6, 175], { on: 1, wait: L(1, '@five', 0) + i * 280 }) : ''); }).join('');
    s += part('<rect class="hl" x="' + (X - 8) + '" y="226" width="560" height="48" rx="8"/>' + text(X, 258, 'The same job, again', B) + dots(X + 236, 250, 8, 32), KP({ on: 2, now: ['2@eight'], wait: '@again' })) + part(dots(X + 640, 250, 4, 32), KP({ on: 2, wait: '@four' })) + w.txt(X + 590, 258, 'and', { on: 2, wait: '@four' }, { c: 'k' }) + w.ltag('No fixed order', X + 860, 250, { on: 3, now: ['3@nobody'], wait: '@order' });
    s += part('<rect x="' + X + '" y="304" width="1088" height="74" rx="14" fill="#F3F6FC" stroke="' + NAVY + '" stroke-width="1.8"/>' + text(X + 28, 350, 'Agent', B) + text(X + 130, 350, '= a model that uses tools in a loop, until the job is done'), KP({ on: 4, wait: '@model' })) + part('<rect class="ring" x="' + (X - 6) + '" y="298" width="1100" height="86" rx="18"/>', { on: 4, off: 5, now: ['4@agent'], cls: 'plain keep', wait: '@agent' });
    s += w.claude(X, 410, 344, 208, { on: 5, now: ['5@claude'], wait: '@use' }, { cwd: '~/bill-app' }) + w.win(X + 372, 410, 344, 208, 'Editor: VS Code', 'vscode', { on: 5, now: ['5@copilot'], wait: '@use' }) + part(k.logo('copilot', X + 418, 510, 40) + text(X + 454, 518, 'Copilot', B), KP({ on: 5, wait: '@copilot' }));
    s += w.did(X + 12, 550, 320, 'Search', 'late_fee', { on: 6, now: ['6@search'], wait: '@search' }) + w.did(X + 12, 588, 320, 'Bash', 'git diff', { on: 6, now: ['6@git'], wait: '@git' }) + w.txt(X + 396, 574, '+ search the code, use git', { on: 6, wait: '@search' });
    s += w.win(X + 744, 410, 344, 208, 'Your own app', 'chat', { on: 7, now: ['7@own'], wait: '@put' }) + w.txt(X + 768, 518, 'Support chat', { on: 7, wait: '@app' }, B) + w.txt(X + 768, 574, 'for your customers', { on: 7, wait: '@customers' });
    var D = k.blocks('t10', T.map(function (q, i) { return { k: i, t: k.SG[q] ? k.signed(k.SG[q], q) : q, w: 176, h: 56, c: i === 4 ? 'mint' : 'sky', d: 40, p: { x: X + i * 222 + 90, y: 175 }, b: 1, at: L(1, '@five', 0) + i * 280, up: 12, hop: [[3, L(3, '@result', 0) + i * 160], [4, L(4, '@loop', 0) + i * 130]] }; }), { on: 0 }, [2600, '45% 25%']);
    return { s: s + D.s, go: D.all(7) };
  };

  // step 11: a new job with other tools, the same loop, and one run
  S[11] = function () {
    var s = '', W = 560, U = W - 24, y = function (i) { return 190 + i * 38; }, R = 684, RW = 500, q = k.msg(R + 20, 174, ['Why did my last payment', 'not go through?']);
    s += w.ide(X, 108, W, 370, 'support_agent.py', { on: 0, now: ['1@loop', '3@loop'] }, 'Python');
    [[C2.k('for') + ' turn ' + C2.k('in') + ' ' + C2.f('range') + '(MAX_TURNS):', ['1@loop']], ['    reply = ' + C2.f('ask_model') + '(messages, tools)', ['4@sends']], ['    ' + C2.k('if not') + ' reply.tool_calls:', ['5@if']], ['        ' + C2.k('return') + ' reply.text', ['5@answer']], ['    messages.' + C2.f('append') + '(reply)', []], ['    ' + C2.k('for') + ' call ' + C2.k('in') + ' reply.tool_calls:', []], ['        messages.' + C2.f('append') + '(' + C2.f('run') + '(call))', ['6@runs', '6@adds']]].forEach(function (r, i) { s += w.src(X + 12, y(i), U, i + 1, r[0], { on: 0, now: r[1] }); });
    s += w.ltag('The same loop', X, 520, { on: 3, off: 4, now: ['3@loop'], wait: '@same' }) + w.ltag('All messages + the labels', X, 520, { on: 4, off: 5, now: ['4@messages'], wait: '@messages' }) + w.ltag('No tool call: the loop stops', X, 520, { on: 5, off: 6, now: ['5@stops'], wait: '@stops' }) + w.ltag('Run the tool, add the result', X, 520, { on: 6, now: ['6@adds'], wait: '@runs' }) + w.note(X, 612, 'Short form of the code. The run is real.', { on: 1 });
    // two jobs with the same loop: the red build is done, the support chat is new
    var job = function (yy, t, icon, o, no) { return w.win(R, yy, RW, 214, t, icon, o) + w.txt(R + 24, yy + 98, 'Tools', no, { c: 'k' }); }, tl = function (yy, i, n, W2, c, o) { return blk(R + 24 + [0, 230, 0][i], yy + [114, 114, 164][i] - 4, W2, 42, n, c, o, k.SG[n]); };
    s += job(108, 'The red build', 'pipeline', { on: 0, off: 7, now: ['2@red'] }, { on: 0, off: 7 }) + w.ok(R + 292, 191, { on: 2, off: 7, wait: '@repaired' }) + w.txt(R + 316, 199, 'repaired', { on: 2, off: 7, wait: '@repaired' }, { s: 'font-weight:650;fill:' + GREEN }) + ['run_tests', 'read_file', 'edit_file'].map(function (n, i) { return tl(108, i, n, 208, IN, { on: 0, off: 7 }); }).join('');
    s += job(344, 'The support chat', 'message', { on: 1, off: 7, now: ['1@support', '2@customers'], wait: '@support' }, { on: 3, off: 7, wait: '@tools' }) + w.txt(R + 24, 344 + 98, 'In the same bill app', { on: 1, off: '3@tools', now: [], wait: '@bill' }) + w.txt(R + 24, 344 + 140, 'New job: help the customers', { on: 2, off: '3@tools', now: [], wait: '@new' }, B) + ['list_payments', '', 'get_payment_status'].map(function (n, i) { return n ? tl(344, i, n, i ? 300 : 236, IN, { on: 3, off: 7, now: i ? [] : ['3@payments'], wait: L(3, '@list', 0) + i * 200 }) : ''; }).join('');
    // the run
    s += w.win(R, 108, RW, 170, 'Bill app: support chat', 'message', { on: 7, now: ['7@customer'], wait: 0 }) + part(q.s, KP({ on: 7, wait: '@why' }));
    s += [['Turn 1', 'list_payments', 'The last one is P-1003', 8, '@first', '@last'], ['Turn 2', 'get_payment_status', 'failed: card expired', 9, '@second', '@failed'], ['Turn 3', 'Answer', 'Your card has expired', 10, '@third', '@answer']].map(function (r, i) { var yy = 300 + i * 108; return w.txt(R, yy + 54, r[0], { on: r[3], wait: r[4] }, B) + k.duoI(k.SG[r[1]] || 'answer', R + 92, yy, RW - 92, r[1], r[2], { on: r[3], wait: r[4] }, 0, { on: r[3], wait: r[5] }); }).join('');
    return { s: s, dy: 2 };
  };

  // step 12: what a long loop costs, and the limit
  S[12] = function () {
    var s = '', V = [430, 706, 890, 1064, 1154], Z = 440 / 1154, y = function (i) { return 176 + i * 54; }, R = 790, i, m;
    s += w.txt(X, 134, 'Tokens in each turn: you pay for them', { on: 0, now: ['1@pay'] }, B) + V.map(function (v, i) { var o = i === 0 ? { on: 3, now: ['3@four'], wait: '@four' } : i === 4 ? { on: 4, now: ['4@one'], wait: '@one' } : { on: 3, now: [], wait: L(3, '@four', 0) + 500 + i * 300 }; return w.txt(X, y(i) + 8, 'Turn ' + (i + 1), { on: 0 }) + part('<rect x="' + (X + 88) + '" y="' + (y(i) - 18) + '" width="540" height="36" rx="5" fill="#F3F5F9"/>', KP({ on: 0 })) + part('<rect class="hl" x="' + (X + 80) + '" y="' + (y(i) - 25) + '" width="' + (v * Z + 90) + '" height="50" rx="8"/><rect x="' + (X + 88) + '" y="' + (y(i) - 18) + '" width="' + v * Z + '" height="36" rx="5" fill="' + (i === 4 ? '#8DA3C4' : '#C9D6EC') + '"/>' + text(X + 100 + v * Z, y(i) + 8, i === 4 ? '1,154' : i === 3 ? '1,064' : v, B), KP(o)); }).join('') + w.note(X, 440, 'Real run: the red build of Nina', { on: 2 });
    // each turn sends the old messages too: one square is one message
    s += w.ltag('Token: a small piece of a word', R, 440, { on: 1, now: ['1@tokens'], wait: '@tokens' }) + w.txt(R, 134, 'Messages that it sends', { on: 2, wait: '@sends' }, B);
    for (i = 0; i < 5; i++) { for (m = 0, s += ''; m < 2 * i + 1; m++) s += part('<rect x="' + (R + m * 42) + '" y="' + (y(i) - 17) + '" width="34" height="34" rx="7" fill="' + ['#A394B8', '#4B7BD0', '#6FAE8C'][m ? m % 2 ? 1 : 2 : 0] + '"/>', KP({ on: 2, wait: L(2, '@messages', 0) + i * 260 + (m > 2 * i - 2 ? 120 : 0) })); }
    s += w.txt(R + 48, y(0) + 8, 'the job', { on: 2, wait: '@messages' }, { c: 'k' }) + w.txt(R + 132, y(1) + 8, '+ request, result', { on: 2, wait: L(2, '@messages', 0) + 500 }, { c: 'k' });
    s += w.paper(X, 474, 560, 146, 'Confused model', '#C07F6E', { on: 5, now: [], wait: '@confused' }) + part(['run_tests', 'run_tests', 'run_tests'].map(function (q, i) { return '<rect x="' + (X + 22 + i * 156) + '" y="546" width="142" height="48" rx="9" fill="#fff" stroke="#C07F6E" stroke-width="1.6"/>' + text(X + 93 + i * 156, 578, q, { a: 'middle' }); }).join('') + text(X + 500, 578, '…', { a: 'middle' }), KP({ on: 5, now: ['5@same'], wait: '@same' }));
    s += w.ide(686, 474, 498, 146, 'support_agent.py', { on: 6, now: ['6@counts'], wait: 0 }) + w.src(698, 562, 474, 1, 'MAX_TURNS = ' + C2.n('5'), { on: 6, now: ['6@limit'], wait: '@counts' });
    return { s: s };
  };

  // step 13: one hundred jobs, five steps. The dots that an error took lie at the right, step by step
  S[13] = function () {
    var N = k.nums, C = N.C, s = '', P = 183, cx = function (i) { return X + 24 + i * P; }, CW = 88, NY = 232, V = [100, 90, 81, 73, 66, 59], g = [], i, d = { x: X + 16, y: 316, p: 38 };
    var W5 = [[4, '@ninety'], [6, '@eighty'], [8, '@seventy'], [8, '@sixty'], [9, '@fifty']], E = [[4, '@ten'], [6, '@nine'], [8, '@seventy'], [8, '@sixty'], [9, '@fifty']], G = [[5, 0], [7, 0], [8, '@sixty'], [9, 0], 0];
    // the steps in a row, and the jobs that are still right after each one
    s += part('<rect class="sheet" x="' + X + '" y="104" width="1088" height="170" rx="12"/>', KP({ on: 0 })) + w.txt(cx(0) + CW / 2, 144, 'Start', { on: 0 }, { a: 'middle', s: w.bold });
    for (i = 1; i < 6; i++) {
      s += w.txt(cx(i) + CW / 2, 144, 'Step ' + i, { on: 0, now: [] }, { a: 'middle', s: w.bold }) + w.txt(cx(i) + CW / 2, 182, 'Error?', { on: 1, off: '2@ninety', wait: L(1, '@places', 0) + i * 140 }, { a: 'middle', s: 'fill:' + BAD }) + w.txt(cx(i) + CW / 2, 182, '90% right', { on: 2, now: ['2@ninety'], wait: L(2, '@ninety', 0) + i * 100 }, { a: 'middle' });
      s += w.txt(cx(i) - (P - CW) / 2, NY + 8, '× 0.9', { on: 7, now: ['7@multiply'], wait: L(7, '@multiply', 0) + i * 160 }, { a: 'middle', s: w.bold });
    }
    V.forEach(function (v, i) { var q = i ? W5[i - 1] : [3, '@one']; s += part('<rect class="hl" x="' + (cx(i) - 6) + '" y="' + (NY - 28) + '" width="' + (CW + 12) + '" height="56" rx="13"/>' + N.chip(cx(i), NY, CW, v, C.blue, 44), KP({ on: q[0], now: [q[0] + q[1]].concat(i === 1 ? ['5@ninety'] : []), wait: q[1] })); });
    s += part('<rect class="own" x="' + cx(2) + '" y="' + (NY - 21) + '" width="' + CW + '" height="42" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(cx(2) + CW / 2, NY + 8.2, '?', { a: 'middle', s: w.bold }), KP({ on: 5, off: '6@eighty', wait: '@how' }));
    // the field: 20 columns with 5 dots. Group 0 to 4 = lost in this step, group 5 = right at the end
    for (i = 0; i < 100; i++) { var u = i < V[5] ? 5 : i < V[4] ? 4 : i < V[3] ? 3 : i < V[2] ? 2 : i < V[1] ? 1 : 0, px = d.x + Math.floor(i / 5) * d.p, py = d.y + i % 5 * d.p; g[u] = g[u] || ['', '', '']; g[u][0] += '<circle cx="' + px + '" cy="' + py + '" r="14" fill="' + C.blue + '"/>'; g[u][1] += '<circle cx="' + px + '" cy="' + py + '" r="14" fill="' + C.clay + '"/><path d="M' + (px - 5) + ',' + (py - 5) + ' l10,10 m0,-10 l-10,10" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>'; g[u][2] += '<circle cx="' + px + '" cy="' + py + '" r="13" fill="#F9EFEB" stroke="#D9A595" stroke-width="1.6"/>'; }
    var tries = ''; for (i = 0; i < 10; i++) tries += '<rect x="' + (X + 190 + i * 52) + '" y="330" width="44" height="44" rx="9" fill="#fff" stroke="' + (i < 9 ? '#7FA487' : '#C07F6E') + '" stroke-width="1.6"/>' + (i < 9 ? k.tick : k.xmark)(X + 212 + i * 52, 352);
    s += part(text(X, 360, 'Ten tries', B) + tries, KP({ on: 2, off: '3@one', wait: '@right' })) + w.txt(X + 730, 360, '9 right, 1 error', { on: 2, off: '3@one', wait: '@ninety' });
    var K = function (o) { return Object.assign(KP(o), { cls: 'keep' }); };
    s += part(g[5][0], K({ on: 3, wait: '@one' }));
    E.forEach(function (e, u) { var end = G[u] ? { off: G[u][1] ? G[u][0] + G[u][1] : G[u][0] } : {}; s += part(g[u][0], K({ on: 3, off: e[0] + e[1], wait: '@one' })) + part(g[u][1], K(Object.assign({ on: e[0], wait: e[1] }, end))) + (G[u] ? part(g[u][2], K({ on: G[u][0], wait: G[u][1] || 0 })) : ''); });
    // beside the field: step one and step two as a subtraction
    var line = function (y, t, a, b, c, oa, ob, oc) { return w.txt(888, y - 34, t, oa, { c: 'k' }) + N.eq(888, y, [{ v: a, w: 70, c: C.blue, o: oa }, '−', { v: b, w: 56, c: C.clay, o: ob }, '=', { v: c, w: 70, c: C.blue, o: oc }]); };
    s += w.txt(966, 316, 'one tenth of 100', { on: 4, wait: '@ten' }, { c: 'k' }) + w.txt(966, 412, 'one tenth of 90', { on: 5, wait: '@tenth' }, { c: 'k' });
    s += line(350, 'Step 1:', 100, 10, 90, { on: 4, now: [], wait: '@step' }, { on: 4, now: ['4@ten'], wait: '@ten' }, { on: 4, now: ['4@ninety'], wait: '@ninety' });
    s += line(446, 'Step 2:', 90, 9, 81, { on: 5, now: ['5@ninety'], wait: '@step' }, { on: 6, now: ['6@nine'], wait: '@nine' }, { on: 6, now: ['6@eighty'], wait: '@eighty' });
    s += w.ltag('Each step: × 0.9', X, 540, { on: 7, now: ['7@multiply'], wait: '@keeps' }) + w.ltag('Only 59 of 100 jobs have no error', 330, 540, { on: 9, now: ['9@fifty'], wait: '@only' });
    s += w.txt(X, 606, 'In this example, nobody repairs an error.', { on: 10, wait: '@nobody' }) + w.ltag('A real agent can test its own work', 640, 598, { on: 10, now: ['10@real'], wait: '@real' }) + w.note(1184, 548, 'Example numbers, rounded', { on: 2 }, 'end');
    return { s: s };
  };

  // step 14: a rule in the text, a check in the code
  S[14] = function () {
    var s = '', i, a = '', b = '', q = k.msg(116, 340, ['Refund $5,000 on P-1002.', 'It is my payment.']);
    s += w.win(X, 108, 452, 330, 'Bill app: support chat', 'chat', { on: 0, now: ['1@chat', '2@app'] }) + w.txt(X + 24, 202, 'New tool', { on: 1, wait: '@tool' }, { c: 'k' }) + blk(X + 140, 172, 288, 48, 'refund_payment', IN, { on: 1, now: ['1@refund'], wait: '@tool' }, k.SG.refund_payment) + w.txt(X + 24, 264, 'Instructions', { on: 2, wait: '@instructions' }, { c: 'k' }) + w.txt(X + 24, 298, 'Never refund another customer.', { on: 2, now: ['2@never'], wait: '@never' }, B) + part(q.s, KP({ on: 3, wait: '@refund' }));
    s += w.ar('M560,250 H600', [612, 250], { on: 4, wait: '@model' }) + k.llm(712, 240, 1.01, 'm12', { on: 0, now: ['4@model', '5@model'] }) + part(k.xmark(X + 342, 344) + text(X + 362, 352, 'false', { s: 'fill:' + BAD }), KP({ on: 4, wait: '@true' })) + w.ar('M804,250 H844', [856, 250], { on: 4, wait: '@asks' }) + w.txt(712, 390, 'asks for it', { on: 4, wait: '@asks' }, { a: 'middle' });
    s += w.ide(872, 108, 312, 330, 'tools.py', { on: 0, now: [] }) + w.src(884, 200, 288, 1, C2.k('if') + ' owner != user:', { on: 6, now: ['6@compares', '7@check'], wait: '@line' }) + w.src(884, 238, 288, 2, '  ' + C2.k('return') + ' ' + C2.s('"denied"'), { on: 6, now: ['6@no'], wait: '@compares' }) + w.src(884, 276, 288, 3, C2.f('refund') + '(payment)', { on: 1, wait: '@money' });
    for (i = 0; i < 20; i++) { var x = 350 + i * 36; a += '<rect x="' + (x - 13) + '" y="475" width="26" height="26" rx="6" fill="' + (i < 15 ? '#8DA3C4' : '#EEF0F4') + '" stroke="' + (i < 15 ? '#6E86AB' : '#C3CAD8') + '" stroke-width="1.3"/>'; if (i < 15) b += '<rect x="' + (x - 13) + '" y="529" width="26" height="26" rx="6" fill="#E3EFE3" stroke="#7FA487" stroke-width="1.3"/>' + k.xmark(x, 542); }
    s += part('<rect class="hl" x="84" y="464" width="1106" height="48" rx="8"/>' + text(X, 496, 'The model asks') + a + text(1174, 496, '15 of 20', { a: 'end', s: 'font-weight:650' }), KP({ on: 5, now: ['5@fifteen'], wait: '@twenty' })) + part('<rect class="hl" x="84" y="518" width="1106" height="48" rx="8"/>' + text(X, 550, 'The code says no') + b + text(1174, 550, '15 of 15', { a: 'end', s: 'font-weight:650' }), KP({ on: 6, now: ['6@no'], wait: '@no' }));
    s += w.ltag('In the text: a request', X, 606, { on: 7, now: ['7@request'], wait: '@request' }) + w.ltag('In the code: a real stop', X + 280, 606, { on: 7, now: ['7@stop'], wait: '@check' }) + part(k.logo('claude', 716, 606, 34) + text(746, 614, 'Claude Code checks its rules in code'), KP({ on: 8, now: ['8@claude'], wait: '@claude' })) + w.note(1184, 640, 'Real test with a small model', { on: 5, off: 8 }, 'end');
    return { s: s };
  };

  // step 15: which one
  S[15] = function () {
    return { s: g.ask3([['Is one answer enough?', 'No data, no action', 'Yes', 'One call to the model', 'Make a text shorter', 2, 3, '@data', '@call', '@example'],
      ['Can you write down all the steps?', 'Before the work starts', 'Yes', 'Workflow: plain code', 'Cheaper, and easier to test', 4, 5, '@before', '@plain', '@cheaper'],
      ['Does a result decide the next step?', 'The red build', 'Yes', 'Agent', 'A loop, tools and a limit', 7, 8, '@red', '@use', '@agent']], '@each') + w.ltag('Payment P-1003: look it up, no loop', 752, 430, { on: 6, off: 7, now: ['6@payment', '6@loop'], wait: '@payment' }), dy: 4 };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: g.dos([['Start with tools that only read', 'They cannot break anything', 2, '@start', '@cannot'], ['Let it check its own work', 'For example with your tests', 3, '@give', '@tests'], ['Read each change', 'Before you merge it', 4, '@read', '@before'], ['A person says yes', 'When you cannot undo it', 5, '@person', '@undo']],
      [['Run a loop with no limit', 'Each turn costs money', 6, '@loop', '@costs'], ['Rules about money only as text', 'Put the check in your code', 7, '@rule', '@only'], ['One tool that can do everything', 'Give each tool one job', 8, '@tool', '@everything'], ['Trust the input of a tool call', 'A model can invent an ID', 9, '@trust', '@invent']]), dy: 4 };
  };

  // step 17: the whole picture
  S[17] = function () {
    var s = '', LN = function (x, y, q, o) { return w.txt(x, y, q, o, { c: 'k' }); };
    s += blk(X, 190, 150, 64, 'The job', WH, { on: 0, now: [] }) + w.ar('M256,222 H314', [326, 222], { on: 0 }) + k.llm(424, 212, 1.03, 'm15', { on: 0, now: ['1@model'] }) + w.ar('M520,192 H684', [696, 192], { on: 1, wait: '@asks' }) + w.ar('M696,246 H532', [520, 246], { on: 1, wait: '@result' }, GREEN, { a: 180 });
    s += blk(710, 184, 190, 74, 'Your code', IN, { on: 0, now: ['1@code'] }, 'source') + w.ar('M910,222 H972', [984, 222], { on: 1, wait: '@work' }) + blk(998, 184, 186, 74, 'Tools', GR, { on: 0, now: ['1@work'] }, 'tool') + w.ar('M424,142 V130', [424, 118], { on: 2, wait: '@answer' }, GREEN, { a: -90 }) + w.ltag('The answer', 252, 124, { on: 2, now: ['2@answer'], wait: '@answer' });
    s += w.tag('Limit of turns', 805, 306, { on: 2, now: ['2@limit'], wait: '@limit' }) + w.tag('A check before each action', 1000, 372, { on: 3, now: ['3@no'], wait: '@action' });
    s += w.paper(X, 420, 1088, 196, 'Your turn, with a coding agent', NAVY, { on: 4, now: [], wait: 0 });
    [['A small project', 'One test fails', 4, '@small', '@fails'], ['Give it the job', 'Read each tool call', 5, '@give', '@read'], ['Change the job', 'Do the steps change?', 6, '@change', '@steps']].forEach(function (q, i) { var x = 124 + i * 354; s += g.num(x + 14, 526, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, 534, q[0], { on: q[2], wait: q[3] }, B) + LN(x + 44, 570, q[1], { on: q[2], wait: q[4] }); });
    // the two cards of the opening go round: the request to your code, the result back to the model
    var D = k.blocks('o16', [{ k: 'a', t: k.signed('request', 'Tool call', 24), w: 144, h: 44, c: 'sky', d: 30, p: { x: 606, y: 160 }, b: 1, at: L(1, '@asks', 0), way: [470, 180], hop: [[2, L(2, '@loop', 0)], [3, L(3, '@action', 0)]] }, { k: 'r', t: 'Result', w: 144, h: 44, c: 'mint', d: 30, p: { x: 606, y: 290 }, b: 1, at: L(1, '@result', 0), way: [760, 250], hop: [[2, L(2, '@loop', 0) + 300]] }], { on: 0 }, [2600, '47% 30%']);
    return { s: s + D.s, dy: 2, go: D.all(6) };
  };
})();
