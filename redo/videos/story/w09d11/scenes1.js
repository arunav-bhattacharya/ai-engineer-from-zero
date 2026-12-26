/* Steps 2 to 9: the issue, the bathroom, the names, the card, the first message, the states, the wait, the new import. */
(function () {
  var k = KIT, S = k.S, t = k.t, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, K = C2.k, f = C2.f, q = C2.s;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E';

  // step 2: the issue, the import, the address
  S[2] = function () {
    var s = '', W = 680, U = W - 24;
    s += w.who('Daniel', 996, 270, 1.85, { on: 0, now: ['1@daniel'] });
    s += w.issue(X, 106, W, 200, 'Questions about fees get no answer', 81, { on: 3, now: ['3@issue'], wait: '@issue' }, { by: 'this morning', repo: 'bill-app / chat' });
    s += w.txt(X + 20, 272, 'Kate: “The help service is not available.”', { on: 3, wait: '@fees' });
    s += w.block(X, 416, 190, 74, 'Coordinator', '#DCE5F4', '#8DA3C4', { on: 2, off: '4@code', now: ['2@coordinator'], wait: '@agent' }) + w.ar('M296,440 C350,440 350,400 398,400', [410, 400], { on: 2, off: '4@code', wait: '@gives' }) + w.ar('M296,466 C350,466 350,506 398,506', [410, 506], { on: 2, off: '4@code', wait: '@gives' }) + w.block(422, 366, 200, 68, 'Billing agent', '#EEF2FA', '#8DA3C4', { on: 2, off: '4@code', now: [], wait: '@gives' }) + w.block(422, 472, 200, 68, 'Help agent', '#ECE4F6', '#84749B', { on: 2, off: '4@code', now: ['2@knows'], wait: '@gives' });
    s += w.ide(X, 340, W, 232, 'agents.py', { on: 4, now: ['4@code'], wait: '@code' }, 'Python') + w.src(X + 12, 426, U, 1, '# from rag_agent.agent import ask_agent', { on: 4, now: ['4@import'], wait: '@code' }, 'del') + w.src(X + 12, 468, U, 2, '', { on: 4, wait: '@code' }) + w.src(X + 12, 510, U, 3, 'text, hits, steps = ' + f('ask_agent') + '(question)', { on: 4, now: [], wait: '@code' });
    s += w.ltag('Switched off: the folder is gone', X, 612, { on: 4, now: ['4@switched', '4@folder'], wait: '@switched' });
    s += w.paper(812, 344, 372, 262, 'From the other team', PL, { on: 5, now: ['5@address'], wait: '@gives' }) + w.txt(838, 446, 'help.example.com', { on: 5, wait: '@address' }, B);
    [['What can he ask?', '@ask'], ['How does he log in?', '@log'], ['How long does it take?', '@long']].forEach(function (r, i) { s += w.txt(838, 492 + i * 40, r[0], { on: 6, now: ['6' + r[1]], wait: r[1] }); });
    return { s: s };
  };

  // step 3: the drill and the plumber
  // the business card of the plumber, large: his trade, what he does, his number, and a wrench as its sign
  var bcard = function (x, y, W) {
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="146" rx="12"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="134" rx="8"/><path d="M' + (x + 8) + ',' + y + ' h4 v134 h-4 a8,8 0 0 1 -8,-8 v-118 a8,8 0 0 1 8,-8 Z" fill="' + PL + '"/>' + text(x + 24, y + 42, 'The plumber', B) + text(x + 24, y + 78, 'Pipes and bathrooms', { c: 'k' }) + text(x + 24, y + 112, 'Phone 555 0142', { c: 'k' }) + '<g transform="translate(' + (x + W - 44) + ' ' + (y + 42) + ') rotate(35) scale(1.5)"><rect x="-3" y="-4" width="6" height="25" rx="3" fill="#C9D1DF" stroke="#6B7690" stroke-width="1"/><path d="M-8,-17 v8 q0,4 4,5.4 h8 q4,-1.4 4,-5.4 v-8 l-4.4,1.8 v6 h-7.2 v-6 Z" fill="#C9D1DF" stroke="#6B7690" stroke-width="1" stroke-linejoin="round"/></g>', KP({ on: 3, now: ['3@card'], wait: '@card' }));
  };
  var G = { x: 440, y: 392, f: 1.72 };
  S[3] = function () {
    var s = t.bath(G, 0), d = t.at(G, -52, -10), H = [d[0] + 76, d[1] - 107], Z = 812, V = 372;
    s += t.bath(G, '4@days~', { room: 0, pipe: 1 });
    s += t.who(G, -64, -14, t.MAN, '0 2@you >3@call', { pose: 'hold' }) + t.who(G, -64, -14, t.MAN, '3@call >3@card', { pose: 'phone' }) + t.who(G, -64, -14, t.MAN, '3@card', { pose: 'hold' }) + part('<g transform="translate(' + (d[0] - 4) + ' ' + (d[1] - 110) + ') rotate(-6)"><rect x="0" y="0" width="50" height="32" rx="3" fill="#fff" stroke="#6B7690" stroke-width="1.3"/><rect x="0" y="0" width="7" height="32" rx="2" fill="' + PL + '"/><path d="M14,9 h26" stroke="#2C4273" stroke-width="3.4" stroke-linecap="round"/><path d="M14,17 h20 M14,24 h24" stroke="#9AA6BC" stroke-width="2.4" stroke-linecap="round"/></g>', KP({ on: 3, off: '4@he', wait: '@card' })) + t.tag('You', 200, 610, '2@you');
    s += t.fly('dr3', draw('Drill', d[0] + 14, d[1] - 70, 1.25), '2@drill >3@call') + part('<ellipse cx="' + H[0] + '" cy="' + H[1] + '" rx="5" ry="6" fill="#5B4A40"/>', KP({ on: 2, wait: '@hole' }));
    s += t.crew(G, 40, 4, '4@he 6@he', { flip: 1 }) + t.tag('Plumber', 560, 610, '4@he');
    s += h.duo(Z, 118, V, 'The drill', 'A hole, at once', { on: 2, now: ['2@tool', '2@hole'], wait: '@drill' }, BL) + bcard(Z, 262, V);
    s += w.txt(Z + 24, 446, 'Job 17', { on: 4, now: ['4@number'], wait: '@number' }, B) + w.txt(Z + 24, 484, 'Work for days', { on: 4, now: ['4@days'], wait: '@days' }) + w.txt(Z + 24, 522, 'State: at work', { on: 5, now: ['5@state'], wait: '@state' }) + w.txt(Z + 24, 560, 'White tiles, or green?', { on: 6, now: ['6@white'], wait: '@white' });
    return { s: s };
  };

  // step 4: the names
  S[4] = function () {
    var s = w.txt(X + 24, 132, 'In the bathroom', { on: 0 }, B) + w.txt(606, 132, 'In your code', { on: 1, wait: '@code' }, B);
    [['The drill', 'Tool, over MCP', 'a quick result', 2, '@drill', '@tool', BL], ['The plumber', 'Agent, over A2A', 'of another team', 3, '@plumber', '@agent', PL], ['His business card', 'Agent Card', 'what it can do', 4, '@business', '@agent', OL], ['The job with its number', 'Task', 'it has an id', 5, '@job', '@task', TE], ['His question', 'Input required', 'a state of the task', 6, '@question', '@input', RE]].forEach(function (r, i) {
      var y = 186 + i * 80, o = { on: r[3], now: [r[3] + r[5]], wait: r[5] };
      s += w.card(X, y - 30, 380, [r[0]], { on: 0, now: [r[3] + r[4]] }, r[6]) + w.ar('M490,' + y + ' H564', [576, y], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="584" y="' + (y - 36) + '" width="606" height="72" rx="13"/><rect class="sheet" x="590" y="' + (y - 30) + '" width="594" height="60" rx="11"/>' + text(614, y + 8, r[1], B) + text(880, y + 8, r[2], { c: 'k' }), KP(o));
    });
    s += w.ltag('He remembers your last job', X, 604, { on: 7, now: ['7@remembers'], wait: '@remembers' }) + w.ltag('It knows only this task', 590, 604, { on: 7, now: ['7@only'], wait: '@agent' });
    return { s: s };
  };

  // step 5: the card
  S[5] = function () {
    var s = '', W = 640, U = W - 24, y = function (i) { return 188 + i * 40; };
    s += w.term(X, 108, W, 384, 'Terminal of Daniel', { on: 0, now: ['3@curl'] });
    s += w.cmd(X + 12, y(0), U, '$ curl https://help.example.com', { on: 1, now: ['3@curl'], wait: '@request' }) + w.cmd(X + 12, y(1), U, '    /.well-known/agent-card.json', { on: 2, now: ['2@path'], wait: '@path' });
    [['name: billpay-help, version: 1.0.0', 3, '@gets', '3@gets'], ['skills: bill-pay policy questions', 4, '@skills', '4@skills'], ['url: https://help.example.com/a2a', 5, '@interface', '5@call'], ['protocol: A2A 1.0', 5, '@version', '5@version'], ['security: bearer token', 6, '@security', '6@token']].forEach(function (r, i) { s += w.cmd(X + 12, y(i + 2) + 12, U, r[0], { on: r[1], now: [r[3]], wait: r[2] }); });
    s += w.note(X, 524, 'Short form of the card. The address is an example.', { on: 3, wait: '@gets' });
    s += w.ltag('Still open: how long does it take?', X, 582, { on: 7, now: ['7@open'], wait: '@open' }) + w.txt(964, 138, 'The Agent Card', { on: 4, wait: 0 }, { a: 'middle', s: w.bold });
    var G5 = { x: 964, y: 330, rx: -12, ry: -10 }, on = function (Y) { return k.studio.on(G5, { x: 0, y: Y, z: -14 }); };
    var D = k.blocks('c5', [{ k: 'g', glass: 1, w: 400, h: 330, d: 70, p: G5, b: 4, at: 0, way: 'side' }, { k: 's', t: 'What it can do', w: 320, h: 78, c: 'violet', fs: 28, d: 40, p: on(-96), b: 4, at: L(4, '@skills', 700), way: [440, y(3) + 12] }, { k: 'u', t: 'Where to call it', w: 320, h: 78, c: 'sky', fs: 28, d: 40, p: on(0), b: 5, at: L(5, '@interface'), way: [440, y(4) + 12] }, { k: 'l', t: 'How to log in', w: 320, h: 78, c: 'sand', fs: 28, d: 40, p: on(96), b: 6, at: L(6, '@security'), way: [440, y(6) + 12] }], { on: 0 }, [2400, '70% 45%']);
    return { s: s + D.s, go: D.all(7) };
  };

  // step 6: a message goes, a task comes back
  S[6] = function () {
    var s = '', Y = 180, W = 532, R = 652, U = W - 24, st = k.studio, P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };
    s += w.ar('M330,' + (Y - 18) + ' H930', [942, Y - 18], { on: 1, wait: '@message' }) + w.ar('M942,' + (Y + 34) + ' H342', [330, Y + 34], { on: 3, wait: '@task' }, GREEN, { a: 180 });
    s += w.ide(X, 300, W, 246, 'The message', { on: 2, now: ['2@message'], wait: 0 }) + w.src(X + 12, 384, U, 1, q('"role"') + ': ' + q('"ROLE_USER"') + ',', { on: 2, now: ['2@speaks'], wait: '@speaks' }) + w.src(X + 12, 426, U, 2, q('"parts"') + ': [', { on: 2, now: ['2@parts'], wait: '@parts' }) + w.src(X + 12, 468, U, 3, '  {' + q('"text"') + ': ' + q('"Fee for a debit card?"') + '}', { on: 2, now: ['2@text'], wait: '@text' }) + w.src(X + 12, 510, U, 4, ']', { on: 2, wait: '@text' });
    s += w.ide(R, 300, W, 288, 'The task', { on: 3, now: ['3@task'], wait: '@task' });
    [[q('"id"') + ': ' + q('"t-81"') + ',', 4, '@id', '4@id'], [q('"state"') + ': ' + q('"COMPLETED"') + ',', 4, '@state', '4@state'], [q('"artifacts"') + ': [', 5, '@artifact', '5@artifact'], ['  {' + q('"text"') + ': ' + q('"No, there is no fee …"') + '},', 6, '@text', '6@text'], ['  {' + q('"data"') + ': {' + q('"sources"') + ': …}} ]', 6, '@sources', '6@sources']].forEach(function (r, i) { s += w.src(R + 12, 384 + i * 42, U, i + 1, r[0], { on: r[1], now: [r[3]], wait: r[2] }); });
    s += w.note(X, 582, 'Short form. The id and the answer are examples.', { on: 3, wait: '@task' });
    var D = k.blocks('m6', [{ k: 'a', t: 'Coordinator', w: 216, h: 96, c: 'blue', fs: 29, d: 60, p: P(206, Y + 6), b: 0 }, { k: 'h', t: 'Help agent', w: 216, h: 96, c: 'violet', fs: 29, d: 60, p: P(1072, Y + 6), b: 0 }, { k: 'm', t: 'message', w: 150, h: 52, c: 'white', fs: 25, d: 24, p: P(640, Y - 22, 20), b: 99 }, { k: 't', t: 'task t-81', w: 160, h: 52, c: 'mint', fs: 25, d: 24, p: P(500, Y + 38, 20), b: 99 }], { on: 0 }, [2600, '50% 30%']);
    var M0 = P(330, Y - 22, 20), M1 = P(740, Y - 22, 20), T0 = P(930, Y + 38, 20), T1 = P(500, Y + 38, 20), gone = { x: 0, y: 0, o: 0 }, fix = function (n) { return function () { st.move('m6m', false, [[0, M1]]); st.move('m6t', false, [[0, n > 2 ? T1 : gone]]); }; };
    var more = { 1: function (mv) { var a = L(1, '@message', -200); st.move('m6m', mv, mv ? [[0, Object.assign({}, M0, { o: 0 })], [a, Object.assign({}, M0, { o: 0 })], [a + 200, M0, st.IO], [a + 1200, M1]] : [[0, M1]]); }, 3: function (mv) { fix(3)(); var a = L(3, '@task', -200); if (mv) st.move('m6t', true, [[0, Object.assign({}, T0, { o: 0 })], [a, Object.assign({}, T0, { o: 0 })], [a + 200, T0, st.IO], [a + 1200, T1]]); } };
    [2, 4, 5, 6].forEach(function (n) { more[n] = fix(n); });
    return { s: s + D.s, go: D.all(6, more) };
  };

  // step 7: the states of a task
  S[7] = function () {
    var s = '', Y = 236, Z = 452, P = function (x, y) { return { x: x, y: y, rx: -13, ry: -8 }; };
    s += w.txt(X, 150, 'A task can take', { on: 1, off: 2, wait: 0 }, B) + [['minutes', '@minutes', 200], ['days', '@days', 620]].map(function (r, i) { return w.block(X, 186 + i * 96, r[2], 70, r[0], '#DCE5F4', '#8DA3C4', { on: 1, off: 2, now: [], wait: r[1] }); }).join('');
    s += w.ar('M336,' + Y + ' H498', [510, Y], { on: 3, wait: 0 }) + w.ar('M760,' + Y + ' H934', [946, Y], { on: 4, wait: 0 }, GREEN);
    s += w.txt(212, 148, 'the agent has the work', { on: 2, wait: '@agent' }, { a: 'middle', c: 'k' }) + w.txt(636, 148, 'it reads its help pages', { on: 3, wait: '@looks' }, { a: 'middle', c: 'k' }) + w.txt(1064, 148, 'the result is there', { on: 4, wait: '@result' }, { a: 'middle', c: 'k' });
    s += w.ar('M610,294 V384', [610, 396], { on: 5, wait: '@need' }, NAVY, { a: 90 }) + w.ar('M668,396 V306', [668, 294], { on: 7, wait: '@answer' }, GREEN, { a: -90 }) + w.txt(796, 446, 'Which country do you pay from?', { on: 5, now: ['5@country'], wait: '@which' }) + w.txt(796, 486, 'The task stops, with the same id', { on: 6, wait: '@stops' }, { c: 'k' }) + w.txt(700, 360, 'your answer', { on: 7, now: ['7@answer'], wait: '@answer' }, { s: w.bold });
    s += w.txt(X, 602, 'Other ends:', { on: 8, wait: 0 }, B);
    var I = [{ k: 'a', t: 'submitted', w: 230, h: 92, c: 'slate', fs: 31, d: 56, p: P(212, Y), b: 2, at: L(2, '@submitted') }, { k: 'w', t: 'working', w: 230, h: 92, c: 'blue', fs: 31, d: 56, p: P(636, Y), b: 3, at: L(3, '@working'), hop: [[7, L(7, '@work')]] }, { k: 'd', t: 'completed', w: 230, h: 92, c: 'mint', fs: 31, d: 56, p: P(1064, Y), b: 4, at: L(4, '@completed') }, { k: 'i', t: 'input required', w: 250, h: 92, c: 'sand', fs: 31, d: 56, p: P(636, Z), b: 6, at: L(6, '@input', -200) }];
    [['failed', '@failed'], ['canceled', '@canceled'], ['rejected', '@rejected']].forEach(function (r, i) { I.push({ k: 'e' + i, t: r[0], w: 150, h: 54, c: 'clay', fs: 25, d: 34, p: P(326 + i * 178, 592), b: 8, at: L(8, r[1]), way: [326 + i * 178, 650] }); });
    s += w.txt(812, 602, 'Look at the state.', { on: 8, now: ['8@look'], wait: '@look' }, { s: w.bold });
    var D = k.blocks('s7', I, { on: 0 }, [2600, '50% 45%']); return { s: s + D.s, go: D.all(8) };
  };

  // step 8: ways to wait
  S[8] = function () {
    var s = '', A = 440, E = 1130, bar = function (y, o, c) { return part('<path d="M' + A + ',' + y + ' H' + E + '" stroke="' + (c || '#DCE5F4') + '" stroke-width="22" stroke-linecap="round"/>', KP(o)); }, dot = function (x, y, o, c) { return part('<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + (c || '#7FA487') + '"/>', KP(o)); };
    [['Wait for the reply', 'A task of some seconds', 2, '@waits', BL], ['Read a stream', 'A task of some minutes', 3, '@stream', TE], ['Ask again with the id', 'A task of some hours', 4, '@asks', PL]].forEach(function (r, i) { var y = 112 + i * 124; s += h.duo(X, y, 316, r[0], r[1], { on: 1, now: [r[2]], wait: L(1, '@wait') + i * 300 }, r[4]) + bar(y + 47, { on: r[2], wait: 0 }, i === 2 ? '#EEF1F6' : 0) + dot(E, y + 47, { on: r[2], wait: r[3] }); });
    s += w.txt(A + 6, 128, 'one open request', { on: 2, wait: '@reply' }, { c: 'k' }) + w.txt(A + 6, 252, 'each new state', { on: 3, wait: '@state' }, { c: 'k' });
    [0, 1, 2, 3].forEach(function (i) { s += dot(A + 60 + i * 150, 283, { on: 3, wait: L(3, '@state') + i * 260 }, '#5E9698') + part('<circle cx="' + (A + 90 + i * 150) + '" cy="407" r="17" fill="#fff" stroke="' + NAVY + '" stroke-width="2.2"/>' + text(A + 90 + i * 150, 415, '?', { a: 'middle', s: w.bold }), KP({ on: 4, wait: L(4, '@asks') + i * 260 })); });
    s += w.ltag('GetTask', A, 462, { on: 5, now: ['5@get'], wait: '@name' });
    s += w.card(X, 520, 700, ['The other agent can also call back, to his server'], { on: 6, now: ['6@call'], wait: '@call' }, OL) + w.ltag('His choice: wait for the reply', X, 616, { on: 7, now: ['7@first'], wait: '@takes' });
    return { s: s, dy: 2 };
  };

  // step 9: the new import
  S[9] = function () {
    var s = '', W = 760, U = W - 24, PX = 906, PW = 270;
    s += w.ide(X, 108, W, 248, 'agents.py', { on: 0, now: ['1@function'] }, 'Python') + w.src(X + 12, 194, U, 1, '# from rag_agent.agent import ask_agent', { on: 0 }, 'del') + w.src(X + 12, 236, U, 2, K('from') + ' mas.remote_help ' + K('import') + ' ask_agent', { on: 3, now: ['3@import'], wait: '@changes' }, 'add') + w.src(X + 12, 278, U, 3, '', { on: 0 }) + w.src(X + 12, 320, U, 4, 'text, hits, steps = ' + f('ask_agent') + '(question)', { on: 0, now: ['2@returns', '4@no'] });
    [['Card', 1, '@card'], ['Message', 1, '@message'], ['Wait', 1, '@wait'], ['State', 2, '@state'], ['Text, sources', 2, '@text']].forEach(function (r, i) { var x = X + i * 152; s += w.block(x, 400, i === 4 ? 152 : 120, 62, r[0], i === 4 ? '#E3EFE3' : '#DCE5F4', i === 4 ? '#7FA487' : '#8DA3C4', { on: r[1], now: [r[1] + r[2]], wait: r[2] }) + (i ? w.ar('M' + (x - 26) + ',431 H' + (x - 16), [x - 4, 431], { on: r[1], wait: r[2] }) : ''); });
    s += w.txt(X, 510, 'In mas/remote_help.py', { on: 1, wait: '@function' }, { c: 'k' }) + w.ok(X + 14, 566, { on: 5, wait: '@account' }) + w.txt(X + 42, 574, 'No account number', { on: 5, now: ['5@account'], wait: '@account' }) + w.ok(X + 344, 566, { on: 5, wait: '@old' }) + w.txt(X + 372, 574, 'No old messages', { on: 5, now: ['5@old'], wait: '@old' });
    s += w.phone(PX, 108, PW, { on: 0 }, { name: 'Bill app' }) + w.chat(PX, 108, PW, [{ me: 1, t: 'Is there a fee for a debit card?', o: { on: 0 } }, { t: 'The help service is not available.', o: { on: 0 } }, { me: 1, t: 'Is there a fee for a debit card?', o: { on: 6, now: ['6@asks'], wait: '@asks' } }, { t: 'No, there is no fee. Source: payment-methods', o: { on: 6, now: ['6@answer'], wait: '@answer' } }]);
    s += w.note(X, 626, 'The answer is an example.', { on: 6, wait: '@answer' });
    return { s: s };
  };
})();
