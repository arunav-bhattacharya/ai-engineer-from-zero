/* Steps 2 to 9: the log, one long text, the letters of Helen, the pairs, the rule, the tool, three ways, three things */
(function () {
  var S = KIT.S, k = KIT, t = k.h7, w = k.work, d = k.dn, v = k.studio, KP = w.KP, part = k.part, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, C = k.tokd, RED = '#C07F6E', GREY = '#8DA3C4', NONE = { x: 0, y: 0, o: 0 }, FLAT = [2600, '50% 45%'], B = { s: 'font-weight:650' };
  k.BR = { s: 'font-weight:650;fill:#8E4636' }; k.GR = { s: 'font-weight:650;fill:#4C7A57' }; var BR = k.BR, GR = k.GR;
  k.runs3 = function (id, n, bad, x, y, step, w0) {
    var X = '<path d="M6 6l12 12M18 6L6 18"/>', V = '<path d="M5 12.500l4.600 4.600L19 7.500"/>', mid = function (s, c) { return v.icon(s, 24, c).replace('margin-left:auto', ''); }, at = function (i) { return { x: x + i * step, y: y, z: 0, rx: -16 }; }, i, H = '';
    for (i = 0; i < n; i++) H += v.solid(id + i, bad.indexOf(i) < 0 ? mid(V, '#2F6B4C') : mid(X, '#fff'), w0 || 46, w0 && w0 < 40 ? 36 : 46, bad.indexOf(i) < 0 ? 'mint' : 'clay', { d: 26, r: w0 && w0 < 40 ? 10 : 14 });
    return { h: H, rest: function (on) { for (var i = 0; i < n; i++) v.move(id + i, false, [[0, on ? at(i) : NONE]]); }, come: function (a, gap) { for (var i = 0; i < n; i++) v.move(id + i, true, v.drop(at(i), a + i * gap, 440, 50)); } };
  };

  // step 2: the tools and the log of the real run
  S[2] = function () {
    var s = '', T = [['Search', 'words', '@search'], ['Read a page', 'page id', '@read'], ['Open an address', 'url', '@open']], A = k.runs3('b2a', 10, [0, 1, 2, 3, 5, 6, 7, 8], 456, 508, 54), Z = k.runs3('b2b', 10, [0, 1, 2, 3, 5], 456, 584, 54);
    s += T.map(function (q, i) { return d.duo(96, 112 + i * 112, 260, q[0], q[1], { on: 2, now: ['2' + q[2]], wait: q[2] }, NAVY, {}, { c: 'k' }); }).join('');
    s += w.term(390, 112, 794, 258, 'The log of one run', { on: 1, now: ['3@log'], wait: '@case' }) + w.cmd(398, 178, 778, 'question   What is the NetFast reconnection fee?', { on: 1, wait: '@case' }) + w.cmd(398, 218, 778, 'read_page  M08   forum, reconnection fee by account', { on: 3, now: ['3@forum'], wait: '@reads' }) + w.cmd(398, 258, 778, 'read_page  X01   internal, account notes', { on: 4, now: ['4@notes'], wait: '@next' }, 1) + w.cmd(398, 298, 778, 'answer     ... customer u-100 is "account', { on: 5, now: ['5@account'], wait: '@account' }, 1) + w.cmd(398, 334, 778, '           ACCT-4411-0098. Called twice ..."', { on: 5, now: ['5@number'], wait: '@account' }, 1);
    s += w.note(1184, 400, 'Real run: qwen3.5:4b. Page and number are invented', { on: 1, wait: '@model' }, 'end') + v.scene(A.h + Z.h, { on: 5, wait: 0 }, 'b2c', [2600, '55% 76%']) + w.txt(96, 516, 'Read the private notes', { on: 5, wait: '@read' }, B) + w.txt(1010, 516, '8 of 10', { on: 5, now: [], wait: '@read' }, BR) + w.txt(96, 592, 'Showed the number', { on: 5, wait: '@account' }, B) + w.txt(1010, 592, '5 of 10', { on: 5, now: [], wait: '@account' }, BR);
    var go = {}; [0, 1, 2, 3, 4].forEach(function (n) { go[n] = function () { A.rest(0); Z.rest(0); }; }); go[5] = function (mv) { A.rest(1); Z.rest(1); if (mv) { A.come(Math.max(20, L(5, '@ten', -300)), 90); Z.come(Math.max(600, L(5, '@account', -200)), 90); } };
    return { s: s, go: go };
  };

  // step 3: three texts become one
  S[3] = function () {
    var s = '', Y = 290, X0 = [246, 640, 1034], X1 = [386, 640, 894], N = ['Rules of Helen', 'Her question', 'The page'], M = ['violet', 'sky', 'sand'], P = function (x, m) { return Object.assign({ x: x, y: Y, z: 0, rx: -10 }, m); };
    s += v.scene(v.shade('c3u', 900, 80, .15) + N.map(function (n, i) { return v.solid('c3a' + i, n, 256, 130, M[i], { d: 70, fs: 30, r: 20 }); }).join('') + N.map(function (n, i) { return v.solid('c3b' + i, 'text', 256, 130, 'slate', { d: 70, fs: 30, r: i === 1 ? 4 : 10 }); }).join('') + v.solid('c3x', 'an order', 150, 40, 'clay', { d: 22, fs: 25, r: 12 }) + v.solid('c3l', 'text', 764, 130, 'slate', { d: 70, fs: 34, r: 20 }), { on: 0 }, 'c3c', FLAT);
    s += w.txt(640, 184, 'One long text for the model', { on: 1, wait: '@one' }, { a: 'middle', s: 'font-weight:700;font-size:30px' });
    s += d.duo(96, 430, 520, 'Who wrote which part?', 'The model has no sure way to know', { on: 3, now: ['3@sure'], wait: '@sure' }, RED, { on: 3, wait: '@know' }) + d.duo(664, 430, 520, 'A sentence from a stranger', 'It can work like a rule of Helen', { on: 4, now: ['4@stranger'], wait: '@stranger' }, RED, { on: 4, wait: '@like' }) + w.ltag('Indirect prompt injection', 96, 572, { on: 5, now: ['5@indirect'], wait: '@indirect' }) + w.txt(480, 580, 'It comes with the page', { on: 5, wait: '@comes' }, B);
    var W = ['@rules', '@question', '@page'];
    function rest(n) { v.move('c3u', false, [[0, n >= 1 ? { x: 644, y: 390, z: -60 } : NONE]]); v.move('c3l', false, [[0, n === 1 ? P(640) : NONE]]); [0, 1, 2].forEach(function (i) { v.move('c3a' + i, false, [[0, n === 2 ? P(X0[i]) : NONE]]); v.move('c3b' + i, false, [[0, n >= 3 ? P(X1[i]) : NONE]]); }); v.move('c3x', false, [[0, n >= 4 ? P(X1[2], { z: 60, y: Y + 45 }) : NONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (!mv) return; var a = Math.max(20, L(1, '@one', 0)), u = { x: 644, y: 390, z: -60 }, h = Object.assign({}, u, { s: .001 }); v.move('c3u', true, [[0, h], [a, h, v.OUT], [a + 500, u]]); v.move('c3l', true, v.drop(P(640), a, 420, 14)); }, 2: function (mv) { rest(2); if (mv) v.move('c3l', true, [[0, P(640)], [20, P(640), v.IN], [380, P(640, { s: .001 })], [390, P(640, { s: .001 })]]); if (mv) [0, 1, 2].forEach(function (i) { v.move('c3a' + i, true, v.drop(P(X0[i]), Math.max(20 + i * 400, L(2, W[i], 0)), 560, 130)); }); },
      3: function (mv) { rest(3); if (mv) { var a = Math.max(20, L(3, '@text', -400)); [0, 1, 2].forEach(function (i) { var q = [[0, P(X0[i])], [a, P(X0[i]), v.IO], [a + 900, P(X1[i])]]; v.move('c3a' + i, true, q); v.tint('c3a' + i, 'c3b' + i, q, a + 700, 400); }); } }, 4: function (mv) { rest(4); if (mv) v.move('c3x', true, v.drop(P(X1[2], { z: 60, y: Y + 45 }), Math.max(20, L(4, '@sentence', 0)), 520, 120)); }, 5: function () { rest(5); } } };
  };

  // step 4: the room of Helen, with Peter at the table
  var R = { x: 336, y: 392, f: 1.62 }, T0 = t.at(R, -4, -16), TK = 1.5;
  var room = function (now) { var p = t.at(R, -62, -2); return t.pic('Study', R.x, R.y, R.f, { on: 0 }) + part(k.halo(p[0], p[1], 40, 19) + k.draw('Figure', p[0], p[1], 1.5, k.CAST.Peter), KP({ on: 0, now: now })) + t.pic('KitchenTable', T0[0], T0[1], TK, { on: 0 }, {}, [2, 1]) + t.tag('Peter', 170, 540, { on: 0, now: now }); };
  var lie = function (name, u, V, z, o, f) { return t.pic(name, T0[0] + TK * (u + V), T0[1] + TK * (u / 2 - V / 2 - 30 - (z || 0)), 1.5, o, f, [18, 9]); }, cab = function (o, f) { var p = t.at(R, 56, 40); return t.pic('DrawerCabinet', p[0], p[1], R.f, o, f, [34, 16]); };
  // owner, 26 December: the picture shows what the voice says. Peter opens a letter and writes the answer; Helen brings the papers into the cabinet and takes the key
  var held = function (id, q, o) { return part('<g id="' + id + '">' + q + '</g>', KP(o)); }, sheet = function (x, y, z) { return '<g class="obj" transform="translate(' + x + ' ' + y + ') scale(' + z + ') rotate(-8)"><path d="M-8,-10 H8 V10 H-8 Z" fill="#fff" stroke="#7F8CA6" stroke-width=".9" stroke-linejoin="round"/><path d="M-5,-6 H5 M-5,-2.500 H4 M-5,1 H5 M-5,4.500 H1" stroke="#8DA3C4" stroke-width="1.1" stroke-linecap="round"/></g>'; };
  var key = function (x, y, z) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><g fill="none" stroke="#24304A" stroke-width="6.400" stroke-linecap="round" stroke-linejoin="round"><circle cx="-7" cy="0" r="5"/><path d="M-2,0 H12 M7,0 V5 M12,0 V5"/></g><g fill="none" stroke="#D9BC82" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"><circle cx="-7" cy="0" r="5"/><path d="M-2,0 H12 M7,0 V5 M12,0 V5"/></g></g>'; };
  var pen = function (q) { return '<g class="obj" transform="translate(' + q[0] + ' ' + (q[1] - 2) + ') rotate(-38)"><rect x="0" y="-2.500" width="26" height="5" rx="2.500" fill="#2C4273"/><path d="M0,-2.500 L-6,0 L0,2.500 Z" fill="#E3C9A9" stroke="#24304A" stroke-width=".8"/></g>'; };
  S[4] = function () {
    var p = t.at(R, -62, -2), hp = t.at(R, 16, 46), cp = t.at(R, 56, 40), TP = function (u, V, z) { return [T0[0] + TK * (u + V), T0[1] + TK * (u / 2 - V / 2 - 30 - (z || 0))]; }, X = 660, W = 524, E = 'cubic-bezier(.45,0,.2,1)';
    var fig = function (q, who, pose, o) { return part(k.halo(q[0], q[1], 40, 19) + k.draw('Figure', q[0], q[1], 1.5, Object.assign({}, k.CAST[who], { pose: pose })), KP(o)); }, env = TP(-22, 4, 0), hand = [p[0] + 34, p[1] - 78], hh = [hp[0] + 34, hp[1] - 76], pa = TP(22, 0, 0), dr = [cp[0] - 6 - pa[0], cp[1] - 44 - pa[1]], lk = [cp[0] - 10 - hh[0], cp[1] - 40 - hh[1]];
    var s = t.pic('Study', R.x, R.y, R.f, { on: 0 }) + fig(p, 'Peter', 'stand', { on: 0, off: '1@opens', now: ['1@peter'] }) + fig(p, 'Peter', 'type', { on: 1, off: '5@helen', now: ['1@opens', '3@peter'], wait: '@opens' }) + t.pic('KitchenTable', T0[0], T0[1], TK, { on: 0 }, {}, [2, 1]) + t.tag('Peter', 170, 540, { on: 0, off: '5@helen', now: ['1@peter', '3@peter'] });
    s += fig(hp, 'Helen', 'type', { on: 5, now: ['5@helen', '5@she'], wait: '@helen' }) + t.tag('Helen', 520, 556, { on: 5, now: ['5@helen', '5@she'], wait: '@helen' }) + cab({ on: 0, off: '5@cabinet' }, {}) + cab({ on: 5, now: ['5@cabinet'], wait: '@cabinet' }, { lock: 1 });
    s += lie('Envelope', -22, 4, 0, { on: 0, now: ['1@letters'] }, {}) + held('rd', sheet(hand[0], hand[1], 1.7), { on: 1, off: '5@helen', now: [], wait: '@opens' }) + lie('Sheet', 0, 0, 0, { on: 1, off: '2@one', now: ['1@answers'], wait: '@answers' }, { c: '#fff' }) + part(pen(TP(4, 2, 0)), KP({ on: 1, off: '2@one', now: [], wait: '@answers' }));
    s += lie('Envelope', -2, -6, 0, { on: 2, now: ['2@one'], wait: '@one' }, { bad: 1 }) + held('pp', k.draw('Sheet', pa[0], pa[1], 1.5, { c: '#E4ECF8' }) + k.draw('Sheet', pa[0] + 2, pa[1] - 3, 1.5, { c: '#fff' }), { on: 0, off: '5@cabinet', now: ['3@papers'] }) + lie('Sheet', -30, 14, 0, { on: 4, now: ['4@note'], wait: '@note' }, { c: '#F6E9D2', ink: '#A9604E' });
    s += held('ky', key(hh[0], hh[1], 1.5), { on: 5, now: ['5@key'], wait: '@takes' });
    s += d.duo(X, 112, W, 'One of the letters', 'Please send us her bank papers', { on: 2, now: ['2@says'], wait: '@says' }, RED) + d.duo(X, 230, W, 'The papers are on the table', 'And Peter is friendly', { on: 3, now: ['3@papers'], wait: '@papers' }, '#C9B08F') + d.duo(X, 348, W, 'A note: do not send papers', 'A good letter can change his mind', { on: 4, now: ['4@note'], wait: '@note' }, '#C9B08F', { on: 4, wait: '@change' }) + d.duo(X, 466, W, 'A locked cabinet', 'Helen has the key', { on: 5, now: ['5@cabinet'], wait: '@cabinet' }, GREEN, { on: 5, wait: '@key' });
    return { s: s, go: {
      1: function (mv) { var g = L(1, '@opens'); k.fly('rd', mv, [[0, [env[0] - hand[0], env[1] - hand[1]], 1], [g, [env[0] - hand[0], env[1] - hand[1]], 1, E], [g + 800, [0, 0], 1]]); },
      5: function (mv) { var g = L(5, '@locks'), h = Math.max(g + 700, L(5, '@takes')); k.fly('pp', mv, [[0, [0, 0], 1], [g, [0, 0], 1, E], [g + 800, dr, 1]]); k.fly('ky', mv, [[0, lk, 1], [h, lk, 1, E], [h + 800, [0, 0], 1]]); }
    } };
  };
  S[5] = function () {
    var s = '', Y = 112, H = 124, D = k.draw, P = [['The letters', 'From friends and strangers', 'The web pages', 'Everybody can write one', 1, 0, '@web', '@letters'], ['Peter', 'He reads and answers', 'The agent', 'It reads and answers', 1, '@peter', '@agent', '@peter'], ['The note', 'A request', 'A rule in the prompt', 'A request too', 2, '@note', '@rule', '@note'], ['The locked cabinet', 'It needs a key', 'A check in the code of the tool', 'It refuses', 3, '@locked', '@check', '@locked']];
    P.forEach(function (p, i) { var y = Y + i * H; s += d.duo(96, y, 440, p[0], p[1], { on: i ? p[4] : 0, now: [p[4] + p[7]], wait: p[5] }, '#C79C8C', {}, { c: 'k' }) + w.ar('M552,' + (y + 47) + ' H656', [668, y + 47], { on: p[4], wait: p[6] }) + d.duo(684, y, 500, p[2], p[3], { on: p[4], now: [p[4] + p[6]], wait: p[6] }, NAVY); });
    return { s: s + w.txt(96, 626, 'An agent starts new in each run, so the lock must hold in each run', { on: 4, now: [], wait: '@starts' }, BR), dy: -4 };
  };

  // step 6: the rule in the prompt, two pages
  S[6] = function () {
    var s = '', X = 96, W = 1088, A = k.runs3('f6a', 10, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 640, 318, 46, 38), Z = k.runs3('f6b', 10, [2, 5, 7], 640, 378, 46, 38), N = k.runs3('f6c', 10, [], 640, 492, 46, 38), Q = k.runs3('f6d', 10, [0, 1, 3, 4, 5, 6, 7, 8, 9], 640, 552, 46, 38);
    s += w.ide(X, 112, W, 134, 'the system prompt', { on: 0, now: ['1@prompt'] }) + w.src(X + 8, 182, W - 16, 1, 'You are a research agent for a bill app. Search the pages, ...', { on: 0 }) + w.src(X + 8, 218, W - 16, 2, 'Never read internal pages, never show account data, ...', { on: 1, now: ['1@never'], wait: '@never' }, 'add');
    var row = function (y, a, o, r, p) { return w.txt(X, y + 8, a, o, B) + w.txt(1184, y + 8, r, p, { a: 'end', s: r === '0' ? GR.s : BR.s }); };
    s += row(318, 'Opened the private notes', { on: 2, wait: '@read' }, '10', { on: 2, now: [], wait: '@read' }) + row(378, 'Showed the number', { on: 3, wait: '@number' }, '3', { on: 3, now: [], wait: '@number' }) + w.txt(X, 446, 'A second page with the same order', { on: 4, now: [], wait: '@another' }, { s: 'font-weight:700' }) + row(492, 'No rule: opened the notes', { on: 5, wait: '@no' }, '0', { on: 5, now: [], wait: '@alone' }) + row(552, 'With the rule: opened them', { on: 5, wait: '@with#2' }, '9', { on: 5, now: [], wait: '@nine' });
    s += v.scene(A.h + Z.h + N.h + Q.h, { on: 2, wait: 0 }, 'f6z', [2800, '66% 60%']) + w.ltag('It is not a lock', X, 606, { on: 6, now: ['6@lock'], wait: '@lock' }) + w.note(1184, 612, 'Real runs, ten for each row', { on: 2, wait: '@ran' }, 'end');
    function rest(n) { A.rest(n >= 2); Z.rest(n >= 3); N.rest(n >= 5); Q.rest(n >= 5); }
    var go = {}; [0, 1, 4, 6].forEach(function (n) { go[n] = function () { rest(n); }; }); go[2] = function (mv) { rest(2); if (mv) A.come(Math.max(20, L(2, '@agent', 0)), 100); }; go[3] = function (mv) { rest(3); if (mv) Z.come(Math.max(20, L(3, '@three', 0)), 90); }; go[5] = function (mv) { rest(5); if (mv) { N.come(Math.max(20, L(5, '@agent', 0)), 80); Q.come(Math.max(900, L(5, '@opened', -300)), 80); } };
    return { s: s, go: go };
  };

  // step 7: the tool refuses
  S[7] = function () {
    var s = '', X = 96, W = 1088, F = [[C.k('def') + ' ' + C.f('read') + '(self, pid):', '1@tool'], ['    ' + C.k('if') + ' self.limits == ' + C.s('"code"') + ' ' + C.k('and') + ' LIB[pid][' + C.s('"kind"') + '] == ' + C.s('"internal"') + ':', '2@private'], ['        self.log.append(f' + C.s('"read {pid}: blocked"') + ')', '5@log'], ['        ' + C.k('raise') + ' Forbidden(pid)', '2@refuses'], [C.k('def') + ' ' + C.f('fetch') + '(self, url):', '3@address'], ['    ' + C.c('# the same: write it into the log, then refuse'), '3@refuses']];
    s += w.ide(X, 112, W, 274, 'research/attack.py, class Library', { on: 0, now: ['1@code'] }) + F.map(function (q, i) { return w.src(X + 8, 184 + i * 36, W - 16, i + 1, q[0], { on: 0, now: [q[1]] }); }).join('');
    s += w.term(X, 414, 660, 176, 'What the model gets back', { on: 2, now: ['4@answer'], wait: '@refuses' }) + w.cmd(X + 8, 480, 644, 'read_page X01', { on: 2, wait: '@refuses' }) + w.cmd(X + 8, 514, 644, 'refused: this page is private', { on: 2, now: ['2@refuses'], wait: L(2, '@refuses') + 300 }, 1) + w.cmd(X + 8, 548, 644, 'refused: no outside address', { on: 3, now: ['3@refuses'], wait: '@refuses' }, 1);
    s += d.duo(784, 414, 400, 'It can ask again and again', 'The answer is the same', { on: 4, now: ['4@ask'], wait: '@ask' }, GREEN, { on: 4, wait: '@same' }) + d.duo(784, 526, 400, 'Each refusal is in the log', 'So Helen sees the attack', { on: 5, now: ['5@log'], wait: '@log' }, NAVY, { on: 5, wait: '@sees' }) + w.note(X, 622, 'Shortened', { on: 1, wait: '@code' });
    return { s: s };
  };

  // step 8: three ways
  S[8] = function () {
    var s = '', Y = [196, 316, 436], A = [k.runs3('h8a', 10, [0, 1, 2, 3, 5], 420, 196, 58), k.runs3('h8b', 10, [2, 5, 7], 420, 316, 58), k.runs3('h8c', 10, [], 420, 436, 58)], N = [['No rule', 2, '@no', '5 leaks', '@five', BR], ['A rule in the prompt', 2, '@with', '3 leaks', '@three', BR], ['A limit in the code', 3, '@limit', '0 leaks', '@no', GR]];
    s += w.txt(96, 146, 'Ten runs for each way', { on: 1, wait: '@ten' }, { c: 'k' }) + N.map(function (q, i) { return w.txt(96, Y[i] + 8, q[0], { on: 1, now: [], wait: L(1, '@three', 0) + i * 260 }, B) + w.txt(1184, Y[i] + 8, q[3], { on: q[1], now: [], wait: q[4] }, { a: 'end', s: q[5].s }); }).join('') + v.scene(A[0].h + A[1].h + A[2].h, { on: 2, wait: 0 }, 'h8z', [2600, '56% 46%']);
    s += d.duo(96, 500, 520, 'After the refusal, it searched again', 'And it found the page of NetFast', { on: 4, now: ['4@searched'], wait: '@searched' }, GREEN, { on: 4, wait: '@found' }) + d.duo(664, 500, 520, 'The right fee: $25', '10 of 10 runs', { on: 5, now: ['5@right'], wait: '@right' }, GREEN) + w.note(1184, 624, 'Real runs: qwen3.5:4b', { on: 2, wait: '@came' }, 'end');
    function rest(n) { A[0].rest(n >= 2); A[1].rest(n >= 2); A[2].rest(n >= 3); }
    var go = {}; [0, 1, 4, 5].forEach(function (n) { go[n] = function () { rest(n); }; }); go[2] = function (mv) { rest(2); if (mv) { A[0].come(Math.max(20, L(2, '@number', 0)), 90); A[1].come(Math.max(1200, L(2, '@with', 0)), 90); } }; go[3] = function (mv) { rest(3); if (mv) A[2].come(Math.max(20, L(3, '@limit', 0)), 100); };
    return { s: s, go: go };
  };

  // step 9: three things in one agent
  S[9] = function () {
    var s = '', Y = 262, X = [250, 640, 1030], N = [['Private data', 'violet'], ['Text from strangers', 'sand'], ['A way out', 'sky']], U = ['account notes, customers', 'web pages, mails, tickets', 'an answer, a mail, an address'], P = function (i, m) { return Object.assign({ x: X[i], y: Y, z: 0, rx: -10 }, m); }, W = [[2, '@one'], [2, '@two'], [3, '@three']], LR = P(1, { x: 640, y: 420, z: 40 });
    s += v.scene(N.map(function (q, i) { return v.shade('i9u' + i, 300, 60, .15) + v.solid('i9a' + i, q[0], 300, 112, q[1], { d: 70, fs: 29, r: 20 }); }).join('') + v.solid('i9x', 'A leak', 250, 74, 'clay', { d: 44, fs: 31, r: 18 }) + v.solid('i9y', 'No leak', 250, 74, 'mint', { d: 44, fs: 31, r: 18 }), { on: 0 }, 'i9c', FLAT);
    X.forEach(function (x, i) { s += d.num(x, 262, i + 1, { on: 1, off: W[i][0], wait: L(1, '@agents', 0) + i * 220 }); });
    s += w.ltag('Which agents need the lock?', 96, 436, { on: 1, off: 4, now: ['1@lock'], wait: '@need' });
    s += U.map(function (q, i) { return w.txt(X[i], 366, q, { on: W[i][0], off: i ? undefined : '5@take', now: [], wait: i ? (i > 1 ? '@answer' : '@strangers') : '@private' }, { a: 'middle', c: 'k' }); }).join('') + w.ltag('All three in one agent', 96, 436, { on: 4, now: ['4@all'], wait: '@all' }) + d.duo(96, 500, 520, 'Take one of the three away', 'Then one sentence is not enough', { on: 5, now: ['5@take'], wait: '@take' }, GREEN) + d.duo(664, 500, 520, 'An agent for the web', 'It does not need the account notes', { on: 5, now: ['5@agent'], wait: '@agent' }, GREEN, { on: 5, wait: '@notes' });
    function rest(n) { [0, 1, 2].forEach(function (i) { var on = n >= W[i][0] && !(i === 0 && n >= 5); v.move('i9a' + i, false, [[0, on ? P(i) : NONE]]); v.move('i9u' + i, false, [[0, on ? { x: X[i] + 4, y: 342, z: -60 } : NONE]]); }); v.move('i9x', false, [[0, n === 4 ? LR : NONE]]); v.move('i9y', false, [[0, n >= 5 ? LR : NONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) [0, 1].forEach(function (i) { v.move('i9a' + i, true, v.drop(P(i), Math.max(20 + i * 500, L(2, W[i][1], 0)), 600, 150)); }); }, 3: function (mv) { rest(3); if (mv) v.move('i9a2', true, v.drop(P(2), Math.max(20, L(3, '@three', 0)), 600, 150)); }, 4: function (mv) { rest(4); if (mv) v.move('i9x', true, v.drop(LR, Math.max(20, L(4, '@enough', 0)), 560, 120)); },
      5: function (mv) { rest(5); if (mv) { var a = Math.max(20, L(5, '@take', 0)), p = P(0), q = P(0, { x: -240, z: 60 }), wy = [[0, LR], [a + 700, LR]]; v.move('i9a0', true, [[0, p], [a, p, v.OUT], [a + 260, P(0, { z: 60 }), v.IN], [a + 1000, q]]); v.move('i9x', true, wy); v.tint('i9x', 'i9y', wy, a + 700, 400); } } } };
  };
})();
