/* Steps 11 to 18: the own server, what to share, the login, the time limit, a safe repeat, when, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.t, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, K = C2.k, f = C2.f, q = C2.s, st = k.studio;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', BL = '#8DA3C4', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };

  // step 11: a small server around the agent
  S[11] = function () {
    var s = '', Y = 262;
    s += w.block(X, Y - 36, 150, 72, 'The app', '#EEF2FA', '#8DA3C4', { on: 0, now: [] }) + w.ar('M254,' + Y + ' H326', [338, Y], { on: 3, wait: '@request' }) + w.txt(294, Y - 22, 'request', { on: 3, wait: '@request' }, { a: 'middle', c: 'k' });
    s += w.tag('The agent of the other team', 764, 340, { on: 1, off: 2, now: ['1@other'], wait: '@other' }) + w.txt(370, 144, 'A small server', { on: 2, now: ['2@server'], wait: '@put' }, B);
    s += w.ar('M902,' + Y + ' H960', [972, Y], { on: 4, wait: '@reports' }, GREEN);
    [['working', '@working'], ['artifact', '@artifact'], ['completed', '@completed']].forEach(function (r, i) { s += w.block(984, Y - 98 + i * 72, 200, 58, r[0], '#E3EFE3', '#7FA487', { on: 4, now: ['4' + r[1]], wait: r[1] }); });
    s += w.ide(X, 424, 1088, 158, 'late_fee_agent.py', { on: 5, now: ['5@line'], wait: 0 }, 'Python') + w.src(X + 12, 520, 1064, 1, 'a2a_app = ' + f('to_a2a') + '(root_agent, port=8001)', { on: 5, now: ['5@line'], wait: '@line' }) + w.ltag('The library of Google: still an experiment', X, 624, { on: 6, now: ['6@experiment'], wait: '@experiment' });
    var G = { x: 620, y: Y, rx: -10, ry: -6 }, D = k.blocks('v10', [{ k: 'g', glass: 1, w: 540, h: 180, d: 70, p: G, b: 2, at: L(2, '@put'), way: 'drop' }, { k: 'x', t: 'Executor', w: 200, h: 86, c: 'sky', fs: 28, d: 40, p: st.on(G, { x: -138, y: 2, z: -14 }), b: 3, at: L(3, '@class'), way: 'drop' }, { k: 'a', t: k.signed('agent', 'Help agent', 30), w: 224, h: 86, c: 'violet', fs: 28, d: 40, p: st.on(G, { x: 144, y: 2, z: -14 }), b: 0, hop: [[2, L(2, '@itself')], [3, L(3, '@agent')]] }], { on: 0 }, [2600, '50% 40%']);
    s += w.note(X + 1088, 630, 'A small agent of the lab, with the late fee rule', { on: 5, wait: '@line' }, 'end');
    return { s: s + D.s + w.ar('M590,' + Y + ' H632', [646, Y], { on: 3, wait: '@calls' }), go: D.all(6) };
  };

  // step 12: the agent with two tools
  S[12] = function () {
    var s = '', G = { x: 340, y: 284, rx: -12, ry: -10 }, on = function (y) { return st.on(G, { x: 0, y: y, z: -14 }); }, R = 700, W = 484;
    s += w.txt(X, 130, 'The help agent', { on: 0, now: ['2@agent'] }, B) + w.ltag('Inside your app: two tools', X, 452, { on: 1, off: 3, now: ['1@inside'], wait: '@inside' }) + w.ltag('Each caller with the token can ask', X, 452, { on: 3, off: 4, now: ['3@caller'], wait: '@caller' }) + w.ltag('The shared version: only the help pages', X, 452, { on: 4, now: ['4@version'], wait: '@keeps' }) + w.txt(480, 580, 'stay inside your app', { on: 4, wait: '@keeps' }, { c: 'k' });
    s += w.paper(R, 112, W, 300, 'One full reply', '#8793AC', { on: 5, now: ['5@reply'], wait: '@reply' });
    [['The answer', 5, '@reply', 1], ['Which tool the agent used', 7, '@tool', 0], ['What the tool gave back', 7, '@gave', 0]].forEach(function (r, i) { var y = 212 + i * 66; s += w[r[3] ? 'ok' : 'no'](R + 36, y - 8, { on: r[1], wait: r[2] }) + w.txt(R + 64, y, r[0], { on: r[1], now: [r[1] + r[2]], wait: r[2] }); });
    s += w.note(R, 446, 'From our test with the Google library', { on: 6, wait: '@test' }) + w.ltag('Read it before you share', R, 502, { on: 5, now: ['5@read'], wait: '@before' });
    var D = k.blocks('g11', [{ k: 'g', glass: 1, w: 470, h: 236, d: 74, p: G, b: 0 }, { k: 'd', t: k.signed('tool', 'Tool: help pages', 30), w: 380, h: 80, c: 'mint', fs: 28, d: 42, p: on(-50), b: 0, hop: [[2, L(2, '@help#2')], [4, L(4, '@search')]] }, { k: 'b', t: k.signed('tool', 'Tool: bills of a user', 30), w: 380, h: 80, c: 'sand', fs: 28, d: 42, p: on(50), b: 0, off: [3, L(3, '@bills'), G.x, 344], hop: [[2, L(2, '@bills')]] }, { k: 'x', t: k.signed('tool', 'Tool: bills of a user', 30), w: 380, h: 80, c: 'clay', fs: 28, d: 42, p: on(50), b: 3, at: L(3, '@bills'), way: [G.x, 344], off: [4, L(4, '@shared'), 280, 572] }, { k: 'o', t: 'bills', w: 150, h: 62, c: 'slate', fs: 27, d: 36, p: P(376, 572), b: 4, at: L(4, '@keeps', -100), way: [G.x, 344] }], { on: 0 }, [2400, '35% 45%']);
    return { s: s + D.s, go: D.all(7) };
  };

  // step 13: the login
  S[13] = function () {
    var s = '', W = 700, U = W - 24;
    s += w.card(828, 112, 356, ['The card says', 'security: bearer token'], { on: 2, now: ['2@card'], wait: '@card' }, PL) + w.tag('Only information', 1006, 234, { on: 2, now: ['2@information'], wait: '@information' });
    s += w.ide(X, 108, W, 240, 'help_a2a_server.py', { on: 0, now: ['3@code', '4@code'] }, 'Python') + w.src(X + 12, 196, U, 1, K('async def') + ' ' + f('auth_and_trace') + '(request, call_next):', { on: 0, now: ['1@login'] });
    ['sent = request.headers.' + f('get') + '(' + q('"authorization"') + ')', K('if not') + ' ' + f('same') + '(sent, TOKEN):', '    ' + K('return') + ' ' + f('JSONResponse') + '(status_code=401)'].forEach(function (c, i) { s += w.src(X + 12, 236 + i * 40, U, i + 2, '    ' + c, { on: 4, now: [i < 2 ? '4@check' : '5@number'], wait: L(4, '@check') + i * 250 }, 'add'); });
    s += w.note(X, 380, 'Short form of the code', { on: 0 });
    s += w.txt(X, 436, 'Everybody can call', { on: 3, off: '4@check', wait: '@everybody' }, { s: w.bold + ';fill:' + BAD });
    s += w.block(X, 440, 190, 70, 'Wrong token', '#F6E9E3', '#C07F6E', { on: 5, now: ['5@wrong'], wait: '@request' }) + w.ar('M296,475 H374', [386, 475], { on: 5, wait: '@wrong' }) + w.block(398, 440, 180, 70, 'The check', '#DCE5F4', '#8DA3C4', { on: 4, now: ['5@number'], wait: '@check' }, 0) + w.ok(602, 475, { on: 5, wait: '@number' }) + w.txt(630, 484, '401, and no work starts', { on: 5, now: ['5@work'], wait: '@number' }, B);
    s += w.txt(X, 584, 'One token for each team', { on: 6, wait: '@each' }, B);
    ['Team A', 'Team B', 'Team C'].forEach(function (n, i) { s += w.block(428 + i * 190, 550, 164, 60, n, i === 1 ? '#F6E9E3' : '#DCE5F4', i === 1 ? '#C07F6E' : '#8DA3C4', { on: 6, now: [], wait: L(6, '@each') + i * 180 }); });
    s += w.no(768, 552, { on: 6, wait: '@away' });
    return { s: s };
  };

  // step 14: the wait ends, the work does not
  S[14] = function () {
    var s = '', A = 330, Y1 = 194, Y2 = 304, Y3 = 398, wall = 660;
    s += w.txt(X, Y1 + 8, 'Coordinator', { on: 0 }, B) + w.txt(X, Y2 + 8, 'Help agent', { on: 0 }, B) + part('<path d="M' + A + ',' + (Y1 + 54) + ' H1184" stroke="#D5DEEC" stroke-width="1.6"/>', KP({ on: 0 }));
    s += part('<path d="M' + (A + 332) + ',100 V436" stroke="#C07F6E" stroke-width="2.6" stroke-dasharray="8 7"/>', KP({ on: 2, wait: '@stops' })) + w.txt(A + 348, 120, '20 seconds', { on: 2, now: ['2@twenty'], wait: '@stops' }, { s: w.bold + ';fill:' + BAD });
    s += w.ltag('How long does it take?', X, 480, { on: 1, off: 4, now: ['1@question'], wait: '@question' }) + w.ltag('A timeout ends only your wait', X, 480, { on: 4, now: ['4@timeout'], wait: '@timeout' });
    s += w.term(X + 460, 456, 628, 164, 'Log of the help server', { on: 6, now: ['7@server'], wait: 0 }) + w.cmd(X + 472, 536, 604, '"trace_id": "9c1e…", "path": "/"', { on: 6, wait: '@limit' }) + w.cmd(X + 472, 580, 604, '"trace_id": "9c1e…", "path": "/"', { on: 7, now: ['7@two'], wait: '@two' }, 1) + w.txt(X, 560, 'Our test: a limit of', { on: 6, now: ['6@short'], wait: '@short' }) + w.txt(X, 596, 'half a second', { on: 6, wait: '@short' }) + w.note(X, 634, 'Shortened. The trace id is an example.', { on: 7, wait: '@work' });
    var D = k.blocks('t13', [{ k: 'w', t: 'waits', w: 320, h: 66, c: 'sky', fs: 27, d: 40, p: P(A + 164, Y1), b: 2, at: L(2, '@waits'), way: 'side', dx: -120 }, { k: 'r', t: 'sends again', w: 200, h: 66, c: 'clay', fs: 27, d: 40, p: P(A + 460, Y1), b: 5, at: L(5, '@sends'), way: 'drop', up: 70 }, { k: 'a', t: 'the first work', w: 320, h: 66, c: 'blue', fs: 27, d: 40, p: P(A + 164, Y2), b: 2, at: L(2, '@waits', 500), way: 'side', dx: -120, hop: [[3, L(3, '@work')], [7, L(7, '@work')]] }, { k: 'a2', t: 'goes on', w: 300, h: 66, c: 'blue', fs: 27, d: 40, p: P(A + 490, Y2), b: 4, at: L(4, '@goes'), way: 'side', dx: -160 }, { k: 'b', t: 'the same work again', w: 380, h: 66, c: 'clay', fs: 27, d: 40, p: P(A + 610, Y3 - 8), b: 5, at: L(5, '@same#2'), way: 'drop', up: 90, hop: [[7, L(7, '@two')]] }], { on: 0 }, [2600, '50% 35%']);
    return { s: s + D.s, go: D.all(7) };
  };

  // step 15: safe to repeat, or not
  S[15] = function () {
    var s = '', cw = 532, R = 652;
    s += w.paper(X, 108, cw, 158, 'Safe to repeat', '#7FA487', { on: 1, now: ['2@read'], wait: 0 }) + w.txt(X + 26, 206, 'Read a help page', { on: 2, wait: '@read' }, B) + w.txt(X + 26, 242, 'It costs a little money', { on: 2, wait: '@costs' }, { c: 'k' }) + w.ok(X + cw - 40, 198, { on: 2, wait: '@nobody' });
    s += w.paper(R, 108, cw, 158, 'Not safe to repeat', '#C07F6E', { on: 3, now: ['3@payment'], wait: 0 }) + w.txt(R + 26, 206, 'A payment, an order, an email', { on: 3, wait: '@payment' }, B) + w.txt(R + 26, 242, 'Two times: a real problem', { on: 3, wait: '@real' }, { c: 'k' }) + w.no(R + cw - 40, 198, { on: 3, wait: '@problem' });
    s += w.ide(X, 300, 1088, 122, 'Ask first', { on: 4, now: ['4@ask'], wait: 0 }) + w.src(X + 12, 386, 1064, 1, 'GetTask(id=' + q('"t-81"') + ')', { on: 4, now: ['4@id'], wait: '@use' });
    s += w.ar('M640,430 V452', [640, 464], { on: 5, wait: 0 }, NAVY, { a: 90 }) + w.block(560, 472, 160, 58, 'working', '#DCE5F4', '#8DA3C4', { on: 5, now: ['5@working'], wait: '@working' }) + w.txt(740, 509, 'wait, or cancel it', { on: 5, wait: '@wait' });
    s += w.card(X, 556, 1088, ['Long work: send with returnImmediately. The id comes first, then the work.'], { on: 7, now: ['7@return', '7@id'], wait: '@return' }, PL) + w.txt(X, 509, 'No id: he cannot ask', { on: 6, now: ['6@lose'], wait: '@lose' }, { s: w.bold + ';fill:' + BAD });
    return { s: s };
  };

  S[16] = function () {
    return { s: h.ask3([['Both in the same program?', 'Your billing agent', 'Yes', 'Call a function', 'As before', 2, 2, '@same', '@call', '@before'],
      ['Only one quick action?', 'A search', 'Yes', 'A tool', 'For example with an MCP server', 3, 3, '@search', '@tool', '@example'],
      ['Another team, or long work?', 'A partner checks a bill for two days', 'Yes', 'A2A', 'A card, a task, a token', 4, 5, '@another', '@a2a', '@partner']], '@need', { y: [118, 272, 426] }) + w.ltag('The price: a server, a token and two logs', 146, 580, { on: 6, now: ['6@server', '6@logs'], wait: '@server' }), dy: 2 };
  };

  S[17] = function () {
    return { s: h.dos([['Read the card first', 'Check the version of the agent', 2, '@read', '@version'], ['Look at the state', 'Before you use the answer', 3, '@look', '@before'], ['Send only what it needs', 'The question, no account data', 4, '@send', '@needs'], ['Send one trace id', 'The same id in both logs', 5, '@send', '@logs']],
      [['Trust the card for the login', 'Check each token in your code', 6, '@trust', '@check'], ['Try again without a look', 'Is a repeat safe?', 7, '@try', '@safe'], ['Share more tools than promised', 'The card is the promise', 8, '@share', '@promises'], ['Use A2A inside one program', 'A function is easier', 9, '@use', '@function']]), dy: 4 };
  };

  // step 18: the whole picture
  S[18] = function () {
    var s = '', Y = 236;
    s += w.ar('M300,' + (Y - 52) + ' H922', [934, Y - 52], { on: 2, wait: '@reads' }) + w.ar('M300,' + Y + ' H922', [934, Y], { on: 2, wait: '@sends' }) + w.ar('M934,' + (Y + 52) + ' H312', [300, Y + 52], { on: 4, wait: '@carries' }, GREEN, { a: 180 });
    s += w.txt(620, 328, 'The artifact brings the answer', { on: 4, now: ['4@artifact'], wait: '@artifact' }, { a: 'middle' });
    s += w.tag('Checks the token', 1062, 348, { on: 3, now: ['3@checks'], wait: '@checks' }) + w.tag('Issue closed', 200, 348, { on: 5, now: ['5@closes'], wait: '@closes' }) + w.txt(1062, 142, 'The other team', { on: 0 }, { a: 'middle', s: w.bold }) + w.txt(196, 142, 'The app of Daniel', { on: 0 }, { a: 'middle', s: w.bold });
    s += w.paper(X, 396, 1088, 240, 'Your turn, with the agent of the lab', NAVY, { on: 6, now: [], wait: 0 });
    [['Read its card', 'With curl', 6, '@start', '@read'], ['Send one message', 'Look at the task', 7, '@send', '@message'], ['Set a short limit', 'Count the work in the log', 7, '@short', '@count']].forEach(function (r, i) { var x = 124 + i * 362; s += h.num(x + 14, 492, i + 1, { on: r[2], wait: r[3] }) + w.txt(x + 44, 500, r[0], { on: r[2], wait: r[3] }, B) + w.txt(x + 44, 536, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    s += w.chip(138, 594, 690, '$ curl -s localhost:8001/.well-known/agent-card.json', { on: 6, now: ['6@curl'], wait: '@card' });
    var D = k.blocks('w17', [{ k: 'a', t: k.signed('agent', 'Coordinator', 26), w: 206, h: 150, c: 'blue', fs: 26, d: 60, p: P(192, Y), b: 0, hop: [[2, L(2, '@coordinator')]] }, { k: 'h', t: k.signed('agent', 'Help agent', 26), w: 212, h: 150, c: 'violet', fs: 26, d: 60, p: P(1058, Y), b: 0, hop: [[3, L(3, '@server')]] }, { k: 'cd', t: 'card', w: 120, h: 44, c: 'sand', fs: 24, d: 22, p: P(460, Y - 52, 20), b: 2, at: L(2, '@card'), way: [900, Y - 52] }, { k: 'm', t: 'message', w: 150, h: 44, c: 'white', fs: 24, d: 22, p: P(620, Y, 20), b: 2, at: L(2, '@message'), way: [320, Y] }, { k: 't', t: 'task t-81', w: 170, h: 44, c: 'mint', fs: 24, d: 22, p: P(780, Y + 52, 20), b: 3, at: L(3, '@task'), way: [960, Y + 52], hop: [[4, L(4, '@completed')]] }], { on: 0 }, [2600, '50% 35%']);
    return { s: s + D.s, dy: 2, go: D.all(7) };
  };
})();
