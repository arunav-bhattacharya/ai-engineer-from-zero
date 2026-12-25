/* Steps 1 to 10: the lost request, the loop, the two versions, the office, state and nodes, the thread, the savers. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, C = t.C, RO = k.CAST.Rosa, G2 = '#E1ECE2', RD = 'font-weight:650;fill:#8E4636', OK = 'font-weight:650;fill:#3F6B47';

  S[1] = function () {
    var s = '', X = 236, V = 500, Z = 800, U = 384;
    s += t.person(RO, 150, 330, 1.45, { on: 0, now: ['1@rosa', '5@her'] }, { pose: 'phone' }, 'Rosa') + t.win(X, 104, V, 400, 'Bill agent', 'chat', { on: 0, now: ['1@agent', '2@agent'] });
    s += part(k.msg(X + V - 18, 176, ['Pay my power bill', 'in full today'], { fill: '#DCE5F4', right: X + V - 18 }).s, KP({ on: 1, off: 5, wait: '@pay' })) + part(k.msg(X + 18, 276, ['Pay $84.20 to City Power?', 'approve? [y/N]'], { fill: G2 }).s, KP({ on: 2, off: 5, wait: '@waits' })) + t.tag('It waits for her yes', X + V / 2, 404, { on: 2, off: 5, now: ['2@yes'], wait: '@yes' });
    s += t.txt(X + V / 2, 306, 'No request, no message', { on: 5, wait: L(5, '@gone') }, { a: 'middle', s: RD });
    s += t.card(Z, 118, U, ['The server', 'runs the agent'], { on: 0, off: 3, now: [] }, C.blue) + t.card(Z, 118, U, ['The server restarts', 'all programs start again'], { on: 3, ng: 1, now: [3], wait: '@restarts' }, C.red);
    s += t.paper(Z, 260, U, 220, 'Chat in memory', C.plum, { on: 4, now: ['4@memory'], wait: '@chat' }) + t.txt(Z + 26, 372, 'Pay my power bill', { on: 4, off: 5, wait: '@memory' }) + t.txt(Z + 26, 410, 'approve? [y/N]', { on: 4, off: 5, wait: '@memory' }) + t.txt(Z + 26, 372, 'Nothing is left', { on: 5, now: [], wait: '@gone' }, { s: RD }) + t.no(Z + 340, 364, { on: 5, wait: '@gone' });
    s += t.card(X, 540, V, ['Keep the payment', 'through a restart'], { on: 6, now: ['6@keep', 7], wait: '@keep' }, NAVY) + t.card(Z, 540, U, ['Pay it', 'exactly one time'], { on: 6, now: ['6@exactly', 7], wait: '@exactly' }, NAVY);
    return { s: s };
  };

  S[2] = function () {
    var s = '', X = 96, V = 600, Z = 760, U = 424;
    s += t.win(X, 104, V, 470, 'One Python process', 'chat', { on: 0, now: ['1@loop'] }) + t.net(X + 130, 226, .72, 'n2', { on: 0, now: ['1@agent'] }, 'Model') + t.nd(X + 380, 200, 'Tools', { on: 0, now: ['1@loop'] }, C.teal) + t.ar('M318,216 H456', [468, 216], { on: 1, wait: '@loop' }) + t.ar('M468,246 H330', [318, 246], { on: 1, wait: '@loop' }, NAVY, { a: 180 });
    s += t.paper(X + 40, 370, V - 80, 176, 'The chat: a list in memory', C.plum, { on: 1, now: ['1@list', '2@list'], wait: '@chat' }) + t.txt(X + 66, 470, 'Pay my power bill in full today', { on: 1, off: 2, wait: '@list' }) + t.txt(X + 66, 510, 'approve? [y/N]', { on: 1, off: 2, wait: '@list' });
    s += t.txt(X + V / 2, 490, 'The list is gone', { on: 2, wait: L(2, '@list') }, { a: 'middle', s: RD }) + t.tag('The process ends', X + V / 2, 612, { on: 2, now: [2], wait: '@process' });
    s += t.txt(Z, 146, 'Hard to add to this loop', { on: 3, wait: '@three' }, B) + t.card(Z, 176, U, ['1. The chat survives', 'a restart'], { on: 4, now: [4], wait: '@chat' }, C.plum) + t.card(Z, 312, U, ['2. A stop waits for a person', 'for minutes or for days'], { on: 5, now: [5], wait: '@stop' }, C.red) + t.card(Z, 448, U, ['3. The screen shows', 'each step'], { on: 6, now: [6], wait: '@screen' }, C.teal);
    return { s: s };
  };

  S[3] = function () {
    var s = '', X = 96, V = 520, Z = 664, c = ['Pay my power bill', 'approve? [y/N]'];
    s += t.card(X, 112, 340, ['LangGraph', 'a Python library'], { on: 0, now: ['1@graph'] }, NAVY) + ['Step', 'Step', 'Step'].map(function (q, i) { return t.nd(520 + i * 247, 124, q, { on: 2, now: ['2@steps', '2@graph'], wait: L(2, '@graph') + i * 160 }, [C.blue, C.teal, C.olive][i]); }).join('') + t.ar('M698,155 H753', [764, 155], { on: 2, now: ['2@rules'], wait: '@rules' }) + t.ar('M945,155 H1000', [1011, 155], { on: 2, wait: '@rules' }) + t.txt(852, 220, 'A rule picks the next step', { on: 2, wait: '@rules' }, { a: 'middle' });
    s += [['Survive a restart', 'the chat stays', C.teal], ['Wait for a person', 'minutes or days', C.red], ['Show each step', 'on the screen', C.blue]].map(function (q, i) { return t.card(X + i * 372, 330, 344, [q[0], q[1]], { on: 1, off: 3, now: ['1@three'], wait: L(1, '@three') + i * 160 }, q[2]); }).join('');
    [[X, 'The loop', C.grey], [Z, 'The graph', NAVY]].forEach(function (q, i) {
      s += t.paper(q[0], 254, V, 330, q[1], q[2], { on: 3, now: [i ? '5@graph' : '4@loop'], wait: '@both' }) + t.txt(q[0] + 26, 356, c[0], { on: 3, wait: '@payment' }) + t.txt(q[0] + 26, 394, 'approve? [y/N]', { on: 3, wait: '@waited' }) + part('<path d="M' + (q[0] + 24) + ',426 H' + (q[0] + V - 24) + '" stroke="' + C.red + '" stroke-width="2.4" stroke-dasharray="8 7"/>' + label(q[0] + V - 100, 426, 'Restart'), { on: 3, now: ['3@started'], wait: '@started' });
    });
    s += t.srow(X, 500, V, 'bad', '0 messages', { on: 4, now: ['4@nothing', 6], wait: '@nothing' }) + t.srow(Z, 500, V, 'ok', '6 messages', { on: 5, now: ['5@chat'], wait: '@chat' }) + t.srow(Z, 550, V, 'ok', 'It still waits for her yes', { on: 5, now: ['5@waited'], wait: '@waited' });
    s += t.tag('Gone with the process', X + V / 2, 620, { on: 6, now: [6], wait: '@memory' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 830, V = 354, st = [['A desk adds a page', 'a node', 3, '@desk', C.blue], ['A clerk keeps a copy', 'the checkpointer', 4, '@copies', C.teal], ['The number of the file', 'the thread', 2, '@number', C.plum], ['The boss must sign', 'the stop for a yes', 5, '@boss', C.red]];
    s += t.office() + t.copier({ on: 0, now: ['4@copies', '4@copy', '6@copy'] }, { sheet: 1 }) + t.desk(0, { on: 0, now: ['3@desk'] }) + t.desk(1, { on: 0, now: ['3@desk#2'] }) + t.desk(2, { on: 0, now: ['5@boss'] }, { pile: ['#fff'] }) + t.rosa({ on: 0, now: ['1@rosa', '2@she'] });
    s += t.file(0, { on: 2, off: 3, now: ['2@file'], wait: '@file' }) + t.file(1, { on: 3, off: 5, now: ['3@file'], wait: '@desk' }) + t.file(2, { on: 5, now: ['5@file'], wait: '@desk' });
    s += t.tag('Rosa', 250, 624, { on: 0, now: ['1@rosa', '2@she'] }) + t.tag('File 1207', 400, 624, { on: 2, now: ['2@number', '3@file'], wait: '@number' }) + t.tag('Boss', 660, 624, { on: 5, now: ['5@boss'], wait: '@boss' });
    s += part(text(X, 146, 'In the office', B), KP({ on: 2, wait: '@file' })) + [2, 0, 1, 3].map(function (j, i) { var q = st[j]; return t.card(X, 162 + i * 109, V, [q[0], q[1]], { on: q[2], now: [q[2] + q[3], 7], wait: q[3] }, q[4]); }).join('');
    s += t.tag('Closed for the night', 1007, 624, { on: 6, now: ['6@night'], wait: '@night' });
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 96, V = 420, Z = 580;
    s += t.paper(X, 104, V, 300, '1. The state', C.plum, { on: 0, now: ['2@state', '2@data'] }) + t.row(X, 212, V, 'messages', '4', { on: 3, now: ['3@messages'], wait: '@messages' }) + t.row(X, 266, V, 'route', 'account', { on: 3, wait: L(3, '@messages') + 250 }) + t.row(X, 320, V, 'approved', 'True', { on: 3, now: ['3@yes'], wait: '@yes' }) + t.note(X + 24, 372, 'All steps share it', { on: 2, wait: '@share' });
    s += t.txt(Z, 142, '2. The nodes', { on: 1, wait: '@three' }, B) + t.nd(Z, 170, 'agent', { on: 4, now: ['4@nodes', '5@node'], wait: '@nodes' }) + t.card(Z + 220, 148, 384, ['def agent_node(state)', 'one step, a plain function'], { on: 5, now: ['5@function'], wait: '@step' }, C.blue);
    s += t.txt(Z, 306, '3. The edges', { on: 1, wait: L(1, '@three') + 200 }, B);
    [['approve', 'asks for a payment', C.red], ['tools', 'asks for another tool', C.teal], ['check', 'asks for no tool', C.olive]].forEach(function (q, i) { var y = 336 + i * 92; s += t.card(Z, y, 330, [q[1]], { on: 6, now: ['6@rules'], wait: L(6, '@rules') + i * 300 }, q[2]) + t.ar('M' + (Z + 342) + ',' + (y + 31) + ' H' + (Z + 414), [Z + 426, y + 31], { on: 6, wait: L(6, '@next') + i * 200 }) + t.nd(Z + 434, y, q[0], { on: 6, now: ['6@node'], wait: L(6, '@node') + i * 200 }, q[2]); });
    s += t.person(RO, 170, 560, 1.05, { on: 3, now: ['3@rosa'], wait: '@rosa' }, { pose: 'phone' }, 'Rosa') + t.msg(236, 494, ['approve? [y/N]', 'y'], { on: 3, wait: '@yes' }, { fill: '#DCE5F4' });
    return { s: s };
  };

  // the graph of the page
  var graph = t.graph = function (o) {
    var s = '';
    s += t.nd(300, 170, 'route', o.route) + t.nd(560, 170, 'agent', o.agent, NAVY) + t.nd(560, 420, 'approve', o.approve, C.red) + t.nd(900, 420, 'tools', o.tools, C.teal) + t.nd(900, 170, 'check', o.check, C.olive);
    s += t.ar('M478,201 H542', [554, 201], o.a1 || o.agent) + t.ar('M645,240 V402', [645, 414], o.approve, NAVY, { a: 90 }) + t.ar('M738,451 H882', [894, 451], o.approve) + t.ar('M738,186 H882', [894, 186], o.check);
    s += t.ar('M750,220 H820 V350 H985 V402', [985, 414], o.tools, NAVY, { a: 90 }) + t.ar('M760,220 H750', [738, 220], o.tools, NAVY, { a: 180 });
    return s;
  };
  S[6] = function () {
    var s = '', nt = function (x, y, a, o) { return part(text(x, y, a, { a: 'middle' }), KP(o)); };
    s += t.person(RO, 150, 236, 1.2, { on: 0, now: ['1@rosa'] }, { pose: 'phone' }, 'Rosa') + t.ar('M204,201 H282', [294, 201], { on: 1, wait: '@message' }) + graph({ route: { on: 1, now: ['1@node'], wait: '@node' }, agent: { on: 2, now: ['2@node'], wait: '@agent' }, tools: { on: 3, now: ['3@node'], wait: '@tools' }, approve: { on: 4, now: ['4@node'], wait: '@approve' }, check: { on: 5, now: ['5@node'], wait: '@last' } });
    s += nt(385, 270, 'puts a label', { on: 1, wait: '@label' }) + nt(645, 150, 'calls the model', { on: 2, wait: '@calls' }) + nt(985, 520, 'runs what the model asks for', { on: 3, wait: '@runs' }) + nt(645, 520, 'waits for a person', { on: 4, wait: '@waits' }) + nt(985, 150, 'checks the reply', { on: 5, wait: '@checks' });
    s += t.msg(96, 380, ['Pay my power bill', 'in full today'], { on: 0, now: ['1@message'] }, { fill: '#DCE5F4' }) + t.tag('Label: account', 230, 500, { on: 1, now: ['1@label'], wait: '@label' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 96, Z = 640;
    s += ['Prompts', 'Tools', 'Checks'].map(function (q, i) { return t.card(X, 112 + i * 84, 300, [q], { on: 0, now: ['1@' + q.toLowerCase()] }, [C.plum, C.teal, C.olive][i]) + t.ok(X + 268, 142 + i * 84, { on: 1, wait: L(1, '@stay') + i * 150 }); }).join('') + t.txt(X, 382, 'They stay the same', { on: 1, wait: '@same' });
    s += t.nd(500, 196, 'while True:', { on: 0, now: ['2@loop'] }, C.grey, 200) + t.ar('M710,227 H778', [790, 227], { on: 2, wait: '@moves' }) + t.txt(600, 170, 'Your loop', { on: 0 }, { a: 'middle' }) + t.paper(804, 112, 380, 226, 'The graph', NAVY, { on: 2, now: ['2@graph'], wait: '@moves' }) + t.nd(830, 216, 'agent', { on: 2, wait: L(2, '@graph') }, C.blue, 130) + t.nd(1028, 216, 'tools', { on: 2, wait: L(2, '@graph') + 200 }, C.teal, 130) + t.ar('M968,234 H1008', [1020, 234], { on: 2, wait: L(2, '@graph') + 300 }) + t.ar('M1020,262 H980', [968, 262], { on: 2, wait: L(2, '@graph') + 300 }, NAVY, { a: 180 });
    s += t.nd(X, 470, 'approve', { on: 3, now: ['3@node'], wait: '@node' }, C.red) + t.ar('M274,501 H332', [344, 501], { on: 3, wait: '@returns' }) + t.card(356, 470, 300, ['{"approved": True}'], { on: 3, now: ['3@change'], wait: '@change' }, C.red) + t.ar('M668,501 H786', [798, 501], { on: 3, wait: '@change' });
    s += t.paper(804, 412, 380, 212, 'State', C.plum, { on: 3, wait: '@change' }) + t.row(804, 520, 380, 'messages', 'same', { on: 3, wait: '@change' }) + t.row(804, 572, 380, 'approved', 'True', { on: 3, now: ['3@change'], wait: '@change' }) + t.txt(X, 588, 'An edge picks the next node: tools', { on: 3, now: ['3@picks'], wait: '@edge' }, B);
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 96, N = ['route', 'agent', 'check'], CC = [C.blue, NAVY, C.olive], Z = 800, U = 384;
    s += N.map(function (q, i) { return t.nd(X + i * 232, 118, q, { on: 0, now: ['1@step'] }, CC[i]) + (i ? t.ar('M' + (X + i * 232 - 54) + ',149 H' + (X + i * 232 - 20), [X + i * 232 - 8, 149], { on: 0 }) : '') + t.ar('M' + (X + i * 232 + 85) + ',190 V238', [X + i * 232 + 85, 250], { on: 1, wait: L(1, '@saves') + i * 250 }, NAVY, { a: 90 }) + part(k.page(X + i * 232 + 85, 306, 1.35), KP({ on: 1, now: ['1@state'], wait: L(1, '@state') + i * 250 })); }).join('') + t.txt(X + 317, 384, 'A copy of the state after each step', { on: 1, wait: '@state' }, { a: 'middle' });
    s += t.paper(Z, 104, U, 300, 'Checkpointer', C.teal, { on: 2, now: ['2@checkpointer'], wait: '@part' }) + t.ar('M716,306 H776', [788, 306], { on: 2, wait: '@checkpointer' }) + t.row(Z, 212, U, 'Thread', 't7', { on: 3, now: ['3@name', '3@thread'], wait: '@name' }) + t.srow(Z, 268, U, C.plum, 'copy after route', { on: 3, wait: L(3, '@saves') + 900 }) + t.srow(Z, 316, U, C.plum, 'copy after agent', { on: 3, wait: L(3, '@saves') + 1100 }) + t.srow(Z, 364, U, C.plum, 'copy after check', { on: 3, wait: L(3, '@saves') + 1300 });
    s += t.person(RO, 150, 550, 1.15, { on: 4, now: ['4@rosa'], wait: '@rosa' }, { pose: 'phone' }, 'Rosa') + t.msg(226, 482, ['Yes, pay it'], { on: 4, now: ['4@message'], wait: '@message' }, { fill: '#DCE5F4' }) + t.txt(226, 576, 'Only the new message', { on: 4, wait: '@only' }) + t.ar('M400,505 H546', [558, 505], { on: 4, wait: '@sends' });
    s += t.card(570, 466, 170, ['Graph'], { on: 4, wait: '@code' }, NAVY) + t.ar('M992,412 V505 H770', [758, 505], { on: 5, wait: '@loads' }, NAVY, { a: 180 }) + t.ltag('The saved messages', 800, 550, { on: 5, now: ['5@rest'], wait: '@rest' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', V = 340, D = [['In memory', 'InMemorySaver', 'A restart loses it', 'A first try', 2, '@memory', '@restart', C.grey, 'bad'], ['In a file', 'SqliteSaver', 'The chat survives', 'Development', 3, '@file', '@file', C.teal, 'ok'], ['In a database', 'PostgresSaver', 'The chat survives', 'Real customers', 4, '@postgres', '@database', NAVY, 'ok']];
    s += t.tag('Where does the checkpointer save?', 640, 128, { on: 0, now: [1] }) + D.map(function (q, i) {
      var x = 96 + i * 374, m = x + V / 2, ic = i === 0 ? '<rect x="' + (m - 44) + '" y="236" width="88" height="66" rx="8" fill="#DCE2EC" stroke="#8793AC" stroke-width="2"/>' + [0, 1, 2, 3].map(function (j) { return '<path d="M' + (m - 30 + j * 20) + ',302 v12 M' + (m - 30 + j * 20) + ',236 v-12" stroke="#8793AC" stroke-width="4" stroke-linecap="round"/>'; }).join('') + '<rect x="' + (m - 24) + '" y="254" width="48" height="30" rx="4" fill="#fff"/>' : i === 1 ? k.page(m, 270, 1.7) : [0, 1, 2].map(function (j) { var y = 300 - j * 27; return '<path d="M' + (m - 46) + ',' + (y - 22) + ' v22 a46,14 0 0 0 92,0 v-22" fill="#C9D5E8" stroke="' + NAVY + '" stroke-width="2"/><ellipse cx="' + m + '" cy="' + (y - 22) + '" rx="46" ry="14" fill="#E6ECF6" stroke="' + NAVY + '" stroke-width="2"/>'; }).join('');
      return t.paper(x, 166, V, 400, q[0], q[7], { on: q[4], now: [q[4] + q[5]], wait: 0 }) + part('<g transform="translate(0,30)">' + ic + '</g>', KP({ on: q[4], wait: q[5] })) + t.txt(m, 402, q[1], { on: q[4], wait: q[5] }, { a: 'middle' }) + t.srow(x - 8, 466, V + 16, q[8], q[2], { on: q[4], now: i ? [] : ['2@loses'], wait: q[6] }) + t.tag(q[3], m, 520, { on: q[4], now: [q[4] + (i === 0 ? '@first' : i === 1 ? '@development' : '@customers')], wait: i === 0 ? '@first' : i === 1 ? '@development' : '@real' });
    }).join('');
    return { s: s };
  };

  S[10] = function () {
    var s = '', X = 96, V = 420, Z = 580, U = 604;
    s += t.paper(X, 104, V, 366, 'Thread t7: old copies', C.teal, { on: 0, now: ['1@copies'] }) + part([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return k.page(X + 60 + (i % 5) * 74, 240 + Math.floor(i / 5) * 92, 1.1); }).join(''), KP({ on: 0, now: [] })) + t.txt(X + 24, 420, 'Nothing removes them', { on: 1, wait: '@nothing' }, B) + t.card(X, 510, V, ['delete_thread(thread_id)', 'your code must call it'], { on: 1, now: ['1@delete'], wait: '@delete' }, C.red);
    s += t.nd(Z, 118, 'route', { on: 2, now: ['2@step', '3@node'], wait: '@step' }) + t.card(Z + 260, 104, U - 260, ['Reads only', 'the new message'], { on: 3, now: ['3@message'], wait: '@reads' }, C.blue) + t.ar('M' + (Z + 250) + ',149 H' + (Z + 190), [Z + 178, 149], { on: 3, wait: '@reads' }, NAVY, { a: 180 });
    s += t.msg(Z + 114, 246, ['Yes'], { on: 4, now: ['4@yes'], wait: '@bare' }, { fill: '#DCE5F4' }) + t.ar('M' + (Z + 196) + ',269 H' + (Z + 246), [Z + 258, 269], { on: 4, wait: '@greeting' }) + t.card(Z + 270, 226, U - 270, ['Direct path', 'a greeting, no payment'], { on: 4, now: ['4@greeting'], wait: '@greeting' }, C.red);
    s += t.msg(Z + 48, 372, ['Yes, pay it'], { on: 4, now: ['4@pay'], wait: '@yes#2' }, { fill: '#DCE5F4' }) + t.ar('M' + (Z + 196) + ',395 H' + (Z + 246), [Z + 258, 395], { on: 4, wait: '@went' }) + t.card(Z + 270, 352, U - 270, ['Account path', 'the right way'], { on: 4, now: ['4@right'], wait: '@went' }, GREEN);
    s += t.card(Z, 510, 290, ['Memory', 'for a first try'], { on: 5, now: ['5@memory'], wait: '@memory' }, C.grey) + t.card(Z + 314, 510, 290, ['A database', 'for customers'], { on: 5, now: ['5@database'], wait: '@database' }, NAVY);
    return { s: s };
  };
})();
