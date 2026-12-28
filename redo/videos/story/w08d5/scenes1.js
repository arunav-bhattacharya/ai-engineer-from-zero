/* Steps 2 to 9: the wrong rule, four jobs in one prompt, the bank, the chain, its scores, the repair, routing, three checks */
(function () {
  var k = KIT, S = k.S, t = k.t, w = k.work, d = k.dn, v = k.studio, KP = w.KP, part = k.part, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, C = k.tokd, NI = k.CAST.Nina, RED = '#C07F6E', NONE = { x: 0, y: 0, o: 0 };
  var BR = { s: 'font-weight:650;fill:#8E4636' }, GR = { s: 'font-weight:650;fill:#4C7A57' };
  // a row of small solid blocks, one for each run: mint = right, clay = wrong
  k.runs3 = function (id, n, bad, x, y, step, w0) {
    var X = '<path d="M6 6l12 12M18 6L6 18"/>', V = '<path d="M5 12.500l4.600 4.600L19 7.500"/>', mid = function (s, c) { return v.icon(s, 25, c).replace('margin-left:auto', ''); }, at = function (i, m) { return Object.assign({ x: x + i * step, y: y, z: 0, rx: -16 }, m); }, i, h = '';
    for (i = 0; i < n; i++) h += v.solid(id + i, bad.indexOf(i) < 0 ? mid(V, '#2F6B4C') : mid(X, '#fff'), w0 || 46, 46, bad.indexOf(i) < 0 ? 'mint' : 'clay', { d: 26 });
    return { h: h, at: at, rest: function (on) { for (var i = 0; i < n; i++) v.move(id + i, false, [[0, on ? at(i) : NONE]]); }, come: function (a, gap) { for (var i = 0; i < n; i++) v.move(id + i, true, v.drop(at(i), a + i * gap, 480, 90)); } };
  };

  // step 2: the issue, the chat, the rule
  S[2] = function () {
    var s = '', X = 640, W = 544;
    s += w.who('Nina', 150, 330, 1.5, { on: 0, now: ['1@nina', '2@she'] }) + w.phone(262, 104, 320, { on: 0, now: ['2@customer'] }, { h: 470, name: 'Bill bot' }) + w.chat(262, 104, 320, [{ me: 1, t: 'My water payment went out two times in May. Can I get one back?', o: { on: 2, now: ['2@paid'], wait: '@paid' } }, { t: 'We have PAY-0032 and PAY-0033 for City Water in May. A refund is your choice ...', o: { on: 3, now: ['3@choice'], wait: '@wrote' } }]);
    s += w.issue(X, 108, W, 176, 'The bot tells a wrong rule', 63, { on: 1, now: ['2@issue'], wait: '@bot' }, { repo: 'billpay / support-bot', by: 'support team' }) + w.txt(X + 24, 262, 'The customer wants one payment back', { on: 2, now: ['2@asked'], wait: '@asked' });
    s += d.duo(X, 320, W, 'The bot: “a refund is your choice”', 'So the customer waits for his money', { on: 3, now: ['3@refund'], wait: '@choice' }, RED, { on: 3, wait: '@money' }) + d.duo(X, 434, W, 'The rule: our team decides', 'A person looks at each refund', { on: 4, now: ['4@person'], wait: '@team' }, GREEN, { on: 4, wait: '@decides' });
    s += w.ltag('One call does all the work', X, 340, { on: 1, off: 2, now: ['1@one'], wait: '@one' });
    s += w.chip(X, 572, W, 'reply sent   errors: 0', { on: 5, now: ['5@program'], wait: '@program' }) + w.note(262, 612, 'A real reply, shortened', { on: 3, wait: '@wrote' });
    return { s: s };
  };

  // step 3: the prompt with four jobs, twenty replies
  S[3] = function () {
    var s = '', X = 96, W = 700, y = function (i) { return 182 + i * 40; }, J = [['1. Label the message', '2@sort'], ['2. Find the payments in this list ...', '2@find'], ['3. Write a friendly reply', '2@write'], ['4. Check the reply', '2@check']], R = k.runs3('c3r', 20, [1, 3, 4, 6, 10, 15, 17, 18], 150, 552, 50, 42);
    s += w.ide(X, 112, W, 300, 'support_prompt.txt', { on: 0, now: ['1@prompt'] }) + w.src(X + 8, y(0), W - 16, 1, C.s('You are the support bot. Do four jobs:'), { on: 0, now: ['1@four'] }) + J.map(function (q, i) { return w.src(X + 8, y(i + 1), W - 16, i + 2, C.s(q[0]), { on: 0, now: [q[1]] }); }).join('') + w.src(X + 8, y(5), W - 16, 6, C.s('Return only the reply.'), { on: 0, now: ['4@last'] });
    s += d.duo(836, 112, 348, 'Which job failed?', 'Only the reply comes out', { on: 4, now: ['4@which'], wait: '@which' }, RED, { on: 4, wait: '@only' }) + d.duo(836, 230, 348, 'One new line', 'It can change all four jobs', { on: 5, now: ['5@line'], wait: '@line' }, RED, { on: 5, wait: '@change' }) + w.who('Nina', 1010, 436, .95, { on: 0, now: ['1@nina'] });
    s += w.txt(X, 470, '20 replies about a refund', { on: 3, wait: '@again' }, B) + v.scene(R.h, { on: 3, wait: 0 }, 'c3c', [2600, '46% 76%']) + w.txt(X, 618, '8 break the rule', { on: 3, wait: '@break' }, BR) + w.note(1184, 618, 'Real runs: qwen3.5:4b', { on: 3, wait: '@again' }, 'end');
    var go = {}; [0, 1, 2, 4, 5].forEach(function (n) { go[n] = function () { R.rest(n >= 3); }; });
    go[3] = function (mv) { R.rest(1); if (mv) R.come(Math.max(20, L(3, '@again', 0)), 90); };
    return { s: s, go: go };
  };

  // step 4: the bank, one clerk and then four desks
  var TEAM = [t.MAN, t.WOM, { top: '#B98D5E', topD: '#9A7248', hair: '#3A2C26', cut: 'crop', skin: '#A97C5F', skinD: '#946A50', wears: 'shirt', pants: '#5B6478', pantsD: '#4A5265' }, { top: '#8E7BA3', topD: '#746189', hair: '#8A8F9C', cut: 'bob', wears: 'cardigan', pants: '#4A4F5E', pantsD: '#3B404D' }];
  var clerk = function (g, u, vv, who, q) { var p = t.at(g, u, vv); return t.who(g, u - 4, vv + 24, who, q, { flip: 1 }) + k.solid(k.draw('TrayDesk', p[0], p[1], g.f, {}), t.KP(q.split(' ')[0])); };
  // one sheet that lies on a desk; its lines come one by one: four desks, four results
  var LQ = function (u, v) { return (u + v) * .98 + ',' + (u - v) * .49; }, SHEET = '<path d="M' + LQ(-17, -12) + ' L' + LQ(17, -12) + ' L' + LQ(17, 12) + ' L' + LQ(-17, 12) + ' Z" fill="#fff" stroke="#8793AC" stroke-width="1.2" stroke-linejoin="round"/>', LINE = function (i, c) { return '<path d="M' + LQ(-11.5 + i * 7.6, -8) + ' L' + LQ(-11.5 + i * 7.6, 8) + '" stroke="' + (c || ['#3767B8', '#5E9698', '#84749B', '#4C7A57'][i]) + '" stroke-width="3" stroke-linecap="round"/>'; };
  S[4] = function () {
    var G = { x: 560, y: 384, f: 1.36 }, U = [-126, -46, 34, 114], W4 = [['Sorts', '3@first', '3@sorts'], ['Looks up', '4@second', '4@looks'], ['Writes', '4@third', '4@writes'], ['Checks', '4@last', '4@checks']], s = t.room(G, 0, { U: 176, V: 62 }), i, p;
    for (i = 3; i >= 0; i--) s += clerk(G, U[i], -14, TEAM[i], i ? '3@four ' + W4[i][1] : '0 1@clerk 2@clerk 3@first');
    for (i = 0; i < 4; i++) { p = t.at(G, U[i], -62); s += t.ptag((i + 1) + ' ' + W4[i][0], p[0] - 96, p[1] + 112, t.at(G, U[i], -26, 14), W4[i][2]); }
    s += d.duo(844, 100, 340, 'One clerk, four jobs', 'Open, look up, write, check', { on: 1, off: '3@four', now: ['1@one'], wait: '@one' }, '#C79C8C', { on: 1, off: '3@four', wait: '@open' }) + d.duo(844, 204, 340, 'A wrong letter', 'Where did it start?', { on: 2, off: '3@four', now: ['2@wrong'], wait: '@wrong' }, RED, { on: 2, off: '3@four', wait: '@where' });
    s += d.duo(836, 546, 348, 'The paper shows it', 'One result from each desk', { on: 5, now: ['5@result', '6@desk'], wait: '@writes' }, GREEN, { on: 5, wait: '@paper' });
    // 1 and 2: the letter of the one clerk goes out, and it is wrong. 5: one paper goes from desk to desk and gets one line at each of them
    var D = U.map(function (u) { return t.at(G, u + 14, -14, 28.4); }), OUT = [1010, 424], IDS = ['l4p', 'l4p0', 'l4p1', 'l4p2', 'l4p3'];
    s += part('<g id="l4w">' + SHEET + [0, 1, 2, 3].map(function (i) { return LINE(i, '#9FB0CC'); }).join('') + '</g>', KP({ on: 0, off: '3@four' })) + part(k.cross(OUT[0] + 74, OUT[1] - 40), KP({ on: 2, off: '3@four', wait: L(2, '@went') + 850 }));
    s += part('<g id="l4p">' + SHEET + '</g>' + [0, 1, 2, 3].map(function (i) { return '<g id="l4p' + i + '">' + LINE(i) + '</g>'; }).join(''), KP({ on: 5, wait: 0 }));
    var letter = function (out) { return function () { k.morph('l4w', false, [[0, out ? OUT : D[0], out ? 2.2 : 1, 1]]); }; }, go = { 0: letter(0), 1: letter(0), 3: letter(1) };
    go[2] = function (mv) { var a = L(2, '@went'); k.morph('l4w', mv, mv ? [[0, D[0], 1, 1], [a, D[0], 1, 1, 'ease-in-out'], [a + 850, OUT, 2.2, 1]] : [[0, OUT, 2.2, 1]]); };
    var paper = function (mv) {
      var T = [L(5, '@gives'), L(5, '@to') - 350, L(5, '@next')], W = [L(5, '@writes'), T[0] + 600, T[1] + 600, T[2] + 600];
      IDS.forEach(function (id, j) {
        if (!mv) { k.fly(id, false, [[0, D[3], 1]]); return; }
        var K = [[0, D[0], j ? 0 : 1]], show = j ? W[j - 1] : -1, seen = function (m) { return m > show ? 1 : 0; };
        if (j === 1) K.push([show, D[0], 0], [show + 250, D[0], 1]);
        T.forEach(function (a, i) { var o = seen(a); K.push([a, D[i], o, 'ease-in-out'], [a + 250, [(D[i][0] + D[i + 1][0]) / 2, (D[i][1] + D[i + 1][1]) / 2 - 22], o, 'ease-in-out'], [a + 500, D[i + 1], o]); if (j === i + 2) K.push([show, D[i + 1], 0], [show + 200, D[i + 1], 1]); });
        k.fly(id, true, K);
      });
    };
    go[5] = paper; go[6] = function () { paper(false); };
    return { s: s, go: go };
  };

  // the four steps as solid blocks. Together they are one large block. Also for the steps 6, 9 and 18
  var JOB = ['Label', 'Find', 'Write', 'Check'];
  // step 5: the large block comes apart, and a message goes through it
  S[5] = function () {
    var s = '', X0 = 214, BW = 196, Y = 268, close = function (i) { return { x: 640 + (i - 1.5) * (BW + 1), y: Y, z: 0, rx: -14, ry: 0 }; }, open = function (i, m) { return Object.assign({ x: X0 + i * 284, y: Y, z: 0, rx: -14, ry: 0 }, m); }, over = function (i, m) { return Object.assign({ x: X0 + i * 284, y: 152, z: 20, rx: -14 }, m); };
    var R = [['payments', '2@word', '@word'], ['PAY-0032, PAY-0033', '3@second', '@payment'], ['You paid two times ...', '3@third', '@reply'], ['no promise: pass', '3@last', '@checks']];
    s += v.scene(v.shade('d5u', 1180, 70, .15) + JOB.map(function (q, i) { return v.solid('d5b' + i, (i + 1) + ' ' + q, BW, 112, 'blue', { d: 62, fs: 29, r: 18 }); }).join('') + v.solid('d5m', k.signed('message', 'Message', 24), 162, 48, 'sand', { d: 18, fs: 24, r: 14 }), { on: 0 }, 'd5c', [2600, '50% 30%']);
    s += w.txt(640, 392, 'One large prompt', { on: 0, off: '1@four' }, { a: 'middle', s: B.s }) + R.map(function (q, i) { var x = X0 + i * 284; return w.txt(x, 372, i ? 'Result' : 'Result: one word', { on: i ? 3 : 2, wait: q[2] }, { a: 'middle', c: 'k' }) + part('<rect class="hl" x="' + (x - 132) + '" y="386" width="264" height="56" rx="12"/><rect class="sheet" x="' + (x - 126) + '" y="392" width="252" height="44" rx="10"/>' + k.text(x, 422, q[0], { a: 'middle', s: B.s }), KP({ on: i ? 3 : 2, now: [q[1]], wait: q[2] })); }).join('');
    s += [0, 1, 2].map(function (i) { var x = X0 + i * 284; return w.ar('M' + (x + 110) + ',' + Y + ' H' + (x + 164), [x + 176, Y], { on: 4, wait: '@before' }); }).join('') + w.ltag('Pattern 1: a chain', 96, 506, { on: 4, now: ['4@chain'], wait: '@chain' });
    s += d.duo(640, 482, 544, 'Between two steps, code looks', 'Nothing found? Stop, ask a person', { on: 5, now: ['5@code'], wait: '@code' }, NAVY, { on: 5, wait: '@stop' }) + w.who('Nina', 480, 572, 1, { on: 0, now: ['1@nina'] });
    function rest(n, m) { JOB.forEach(function (q, i) { v.move('d5b' + i, false, [[0, n ? open(i) : close(i)]]); }); v.move('d5u', false, [[0, { x: 640, y: 352, z: -30, s: 1 }]]); v.move('d5m', false, [[0, m === undefined ? NONE : over(m)]]); }
    return { s: s, go: { 0: function () { rest(0, 0); v.move('d5m', false, [[0, NONE]]); },
      1: function (mv) { rest(1, 0); if (!mv) return; var a = Math.max(20, L(1, '@four', 0)); JOB.forEach(function (q, i) { v.move('d5b' + i, true, [[0, close(i)], [a, close(i), v.OUT], [a + 240, Object.assign(close(i), { y: Y - 10, z: 40 }), v.IO], [a + 900, open(i)]]); }); v.move('d5m', true, v.drop(over(0), a + 1000, 560, 60)); },
      2: function (mv) { rest(1, 0); if (mv) { var a = Math.max(20, L(2, '@returns', 0)), p = open(0); v.move('d5b0', true, [[0, p], [a, p, v.OUT], [a + 220, open(0, { z: 34, y: Y + 6 }), v.IO], [a + 600, p]]); } },
      3: function (mv) { rest(1, 3); if (!mv) return; var W = [L(3, '@second', 0), L(3, '@third', 0), L(3, '@last', 0)], q = [[0, over(0)]]; W.forEach(function (a, i) { a = Math.max(20 + i * 700, a); q.push([a, over(i), v.IO], [a + 560, over(i + 1)]); }); v.move('d5m', true, q); },
      4: function () { rest(1, 3); }, 5: function () { rest(1, 3); } } };
  };

  // step 6: the log, and twelve runs for each step
  S[6] = function () {
    var s = '', A = k.runs3('e6a', 12, [0, 1, 3, 4, 6, 9, 10], 376, 378, 56), F = k.runs3('e6b', 12, [3, 5], 376, 470, 56), X = 96, W = 1088;
    s += w.term(X, 108, W, 196, 'steps.log', { on: 0, now: ['1@log'] }) + [['label    other', '1@writes'], ['find     PAY-0032, PAY-0033', '1@result'], ['write    Your records show City Water payments PAY-0032 ...', '1@line'], ['check    promise: no', '1@call']].map(function (q, i) { return w.cmd(X + 8, 172 + i * 34, W - 16, q[0], { on: i ? 1 : 0, now: [], wait: '@' + ['writes', 'result', 'log', 'line'][i] }, i ? 0 : 0); }).join('');
    s += w.txt(X, 388, '1 Label', { on: 2, wait: '@twelve' }, B) + w.txt(X, 480, '2 Find', { on: 2, wait: '@counts' }, B) + v.scene(A.h + F.h, { on: 2, wait: 0 }, 'e6c', [2600, '46% 58%']);
    s += w.txt(1040, 388, '5 of 12', { on: 3, wait: '@five' }, BR) + w.txt(1040, 480, '10 of 12', { on: 3, wait: '@ten' }, B);
    s += w.ltag('Work here', 196, 379, { on: 4, now: ['4@first'], wait: '@first' }) + w.ltag('and here', 196, 471, { on: 4, now: ['4@second'], wait: '@second' });
    s += d.duo(X, 536, 700, '3 Write and 4 Check', 'Not changed, so they cannot get worse', { on: 5, now: ['5@other'], wait: '@other' }, GREEN, { on: 5, wait: '@stay' }) + w.note(1184, 620, 'Real runs: qwen3.5:4b', { on: 2, wait: '@counts' }, 'end');
    function rest(n) { A.rest(n >= 2); F.rest(n >= 2); }
    var go = {}; [0, 1, 3, 4, 5].forEach(function (n) { go[n] = function () { rest(n); }; }); go[2] = function (mv) { rest(2); if (mv) { A.come(Math.max(20, L(2, '@twelve', 0)), 60); F.come(Math.max(700, L(2, '@counts', 0)), 60); } };
    return { s: s, go: go };
  };

  // step 8: the label picks the way
  S[8] = function () {
    var s = '', RT = { x: 516, y: 300, z: 0, ry: -20, rx: -8 }, H = [['Billing prompt', 'violet', 178, '2@bills', 'prompt'], ['Payment chain', 'sky', 310, '2@chain', 'pipeline'], ['Safe reply', 'sand', 442, '5@safe', 'message']], hp = function (i, m) { return Object.assign({ x: 888, y: H[i][2], z: 0, ry: -20, rx: -8 }, m); };
    s += w.phone(96, 112, 270, { on: 0, now: ['1@messages'] }, { h: 250, name: 'Bill bot' }) + w.chat(96, 112, 270, [{ me: 1, t: 'Why was I charged a late fee?', o: { on: 1, now: ['1@question'], wait: '@question' } }]);
    s += v.scene(v.shade('g8u', 330, 50, .15) + v.solid('g8r', k.signed('router', 'Router', 34), 210, 130, 'blue', { d: 80, fs: 32, r: 22 }) + H.map(function (q, i) { return v.solid('g8h' + i, k.signed(q[4], q[0], 29), 270, 92, q[1], { d: 56, fs: 27, r: 18 }); }).join('') + v.solid('g8m', 'billing', 122, 46, 'mint', { d: 16, fs: 24, r: 14 }) + v.solid('g8x', 'payments', 136, 46, 'clay', { d: 16, fs: 24, r: 14 }), { on: 0 }, 'g8c', [2600, '46% 40%']);
    s += H.map(function (q, i) { var y = q[2]; return w.ar(i === 1 ? 'M644,306 H722' : 'M644,' + (i ? 326 : 286) + ' C690,' + (i ? 326 : 286) + ' 680,' + y + ' 722,' + y, [734, i === 1 ? 306 : y], { on: i === 2 ? 5 : 2, wait: i === 2 ? '@safe' : i ? '@chain' : '@bills' }, i === 2 ? '#8793AC' : NAVY); }).join('');
    s += w.ltag('Pattern 2: routing', 420, 440, { on: 3, now: ['3@routing'], wait: '@routing' }) + d.duo(96, 508, 500, 'A wrong label', 'The wrong prompt still sounds sure', { on: 4, now: ['4@wrong'], wait: '@wrong' }, RED, { on: 4, wait: '@sounds' }) + d.duo(636, 508, 548, 'Test the router alone', 'With questions whose label you know', { on: 5, now: ['5@tests'], wait: '@tests' }, GREEN, { on: 5, wait: '@alone' });
    var M0 = { x: 516, y: 196, z: 60, ry: -20, rx: -8 }, M1 = { x: 1116, y: 178, z: 40, ry: -20, rx: -8 }, X1 = { x: 1110, y: 310, z: 40, ry: -20, rx: -8 };
    function rest(n) { v.move('g8r', false, [[0, RT]]); v.move('g8u', false, [[0, { x: 524, y: 386, z: -40 }]]); H.forEach(function (q, i) { v.move('g8h' + i, false, [[0, n >= (i === 2 ? 5 : 2) ? hp(i) : NONE]]); }); v.move('g8m', false, [[0, n === 3 ? M1 : NONE]]); v.move('g8x', false, [[0, n === 4 ? X1 : NONE]]); }
    function trip(id, e, a) { v.move(id, true, [[0, Object.assign({}, M0, { y: 260, z: -20, s: .001 })], [a, Object.assign({}, M0, { y: 260, z: -20, s: .001 }), v.OUT], [a + 420, M0, 'ease-in-out'], [a + 900, M0, v.IO], [a + 1700, e]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); },
      2: function (mv) { rest(2); if (mv) [['@bills', 0], ['@chain', 1]].forEach(function (q) { v.move('g8h' + q[1], true, v.slide(hp(q[1]), Math.max(20, L(2, q[0], 0)), 700, 220)); }); },
      3: function (mv) { rest(3); if (mv) trip('g8m', M1, Math.max(20, L(3, '@label', -200))); }, 4: function (mv) { rest(4); if (mv) trip('g8x', X1, Math.max(20, L(4, '@label', -200))); },
      5: function (mv) { rest(5); if (mv) v.move('g8h2', true, v.slide(hp(2), Math.max(20, L(5, '@safe', 0)), 700, 220)); } } };
  };

  // step 9: three checks, one after another and at the same time
  S[9] = function () {
    var s = '', Q = [['Polite?', '2@polite', 'mint', 1], ['Clear?', '2@clear', 'mint', .8], ['Promise?', '2@promise', 'clay', 1.2]], y = 206, X = 372, u = 176, wd = Q.map(function (q) { return q[3] * u; }), x = X, line = wd.map(function (z) { var c = x + z / 2; x += z + 8; return c; });
    var A = function (i, m) { return Object.assign({ x: line[i], y: y, z: 0, rx: -14 }, m); }, P = function (i, m) { return Object.assign({ x: X + wd[i] / 2, y: 366 + i * 78, z: 0, rx: -14 }, m); };
    s += d.duo(96, 112, 1088, 'The reply: “I have waived your late fee, no problem at all.”', 'Three questions about one text', { on: 1, now: ['1@reply'], wait: 0 }, '#8DA3C4', { on: 1, wait: '@three' });
    s = s + w.txt(96, 280, 'One after another', { on: 2, wait: '@polite' }, B) + w.txt(96, 412, 'At the same time', { on: 3, wait: '@time' }, B) + w.ltag('Pattern 3: parallel calls', 96, 518, { on: 3, now: ['3@parallel'], wait: '@parallel' });
    y = 272; s += v.scene(Q.map(function (q, i) { return v.solid('h9a' + i, q[0], wd[i], 56, 'sky', { d: 34, fs: 26 }) + v.solid('h9b' + i, q[0], wd[i], 56, 'sky', { d: 34, fs: 26 }); }).join(''), { on: 2, wait: 0 }, 'h9c', [2600, '50% 48%']);
    s += w.ar('M' + X + ',572 H' + (X + wd[2] - 12), [X + wd[2], 572], { on: 5, wait: '@slowest' }, GREEN) + w.txt(X, 604, 'The wait: the slowest check', { on: 5, now: [], wait: '@slowest' }, GR);
    s += d.duo(836, 350, 348, 'You save time', 'About one check long', { on: 5, now: ['5@time'], wait: '@time' }, GREEN, { on: 5, wait: '@wait' }) + d.duo(836, 470, 348, 'You do not save money', 'You pay for three calls', { on: 6, now: ['6@pays'], wait: '@pays' }, RED, { on: 6, wait: '@three' });
    function rest(n) { Q.forEach(function (q, i) { v.move('h9a' + i, false, [[0, n >= 2 ? A(i) : NONE]]); v.move('h9b' + i, false, [[0, n >= 3 ? P(i) : NONE]]); }); }
    var go = {}; [0, 1, 4, 5, 6].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[2] = function (mv) { rest(2); if (mv) Q.forEach(function (q, i) { v.move('h9a' + i, true, v.drop(A(i), Math.max(20 + i * 300, L(2, q[1].slice(1), 0)), 560, 110)); }); };
    // the three blocks leave the line and stand one below the other: they start together
    go[3] = function (mv) { rest(3); if (mv) { var a = Math.max(20, L(3, '@time', -300)); Q.forEach(function (q, i) { v.move('h9b' + i, true, [[0, A(i, { s: .001 })], [a, A(i, { s: .001 }), 'linear'], [a + 1, A(i, { z: 4 }), v.OUT], [a + 280, A(i, { z: 70 }), v.IO], [a + 1000, P(i)]]); }); } };
    return { s: s, go: go };
  };
})();
