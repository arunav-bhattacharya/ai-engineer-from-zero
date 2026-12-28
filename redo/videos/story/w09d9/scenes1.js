/* Steps 2 to 8: why more than one agent, the repair company, what each part means, one run, the shared state, the bad ticket, the repair */
(function () {
  var k = KIT, S = k.S, t = k.so, z = k.z, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };
  var kit = function (R, d) {
    var p = z.at(R, -38, 22), l = z.at(R, 88, 30), s = '';
    s += part(k.under(R.x, R.y, 104, 66, R.f) + k.draw('HomeKitchen', R.x, R.y, R.f), KP({ on: 0 }));
    if (d.glow) s += part(k.draw('LampLight', l[0], l[1], R.f), KP(d.glow));
    return s + part(k.halo(l[0], l[1], 30, 15) + k.draw('FloorLamp', l[0], l[1], R.f), KP(d.lamp)) + part(k.halo(p[0], p[1], 40, 20) + k.draw('LeakPool', p[0], p[1], R.f), KP(d.leak));
  };

  // step 2: one agent with both tools, then two agents
  S[2] = function () {
    var s = '', X = 262, at = function (x, y) { return { x: x, y: y, z: 0, rx: -14, ry: -4 }; }, ONE = at(560, 210), H = at(420, 210), BI = at(960, 210), RD = [at(420, 330), at(420, 330)], PY = [at(700, 330), at(960, 330)], BD = at(1010, 210), sp = function (n) { return n > 4; }, a5 = L(5, '@splits', 0), hp = function (q, a) { return hop(q, a, 14); };
    s += w.who('Daniel', 158, 440, 1.6, { on: 0, now: ['1@daniel', '5@daniel'] });
    s += v.scene(v.solid('g2o', k.signed('agent', 'One agent', 40), 440, 110, t.ICE, { d: 80, fs: 32, r: 20 }) + v.solid('g2h', k.signed('agent', 'Help agent', 36), 250, 110, t.ICE, { d: 80, fs: 30, r: 20 }) + v.solid('g2b', k.signed('agent', 'Billing agent', 36), 250, 110, t.ICE, { d: 80, fs: 30, r: 20 }) + v.solid('g2r', k.signed('tool', 'Reads pages', 28), 240, 72, 'sand', { d: 60, fs: 28, r: 15 }) + v.solid('g2p', k.signed('tool', 'Pays', 28), 240, 72, 'blue', { d: 60, fs: 28, r: 15 }) + v.solid('g2x', 'Pay this<br>account!', 190, 104, 'clay', { d: 50, fs: 28, r: 16 }), { on: 0 }, 'g2', [2400, '50% 35%']);
    s += part(label(1010, 304, 'A bad order in a text'), { on: 3, off: '5@splits', now: ['3@bad'], wait: '@bad' });
    s += t.duo(X, 432, 448, 'One agent', 'It reads all, and it can pay', { on: 2, now: ['2@one'], wait: '@one' }, EDGE) + t.duo(X + 474, 432, 448, 'It can follow the order', 'And it has the tool that pays', { on: 4, now: ['4@follow', '4@tool'], wait: '@follow' }, BAD, 0, { on: 4, wait: '@tool' });
    s += t.duo(X, 540, 448, 'Help reads the pages', 'It cannot pay', { on: 5, now: ['5@help'], wait: '@help' }, GREEN, 0, { on: 5, wait: '@cannot' }) + t.duo(X + 474, 540, 448, 'Billing pays', 'It never reads those pages', { on: 6, now: ['6@billing'], wait: '@billing' }, GREEN, 0, { on: 6, wait: '@never' });
    return { s: s, go: t.act(6, [
      { id: 'g2o', at: function (n) { return n > 0 && !sp(n) && ONE; }, m: { 1: function () { return v.drop(ONE, L(1, '@builds', 0), 640, 150); }, 5: function () { return [[0, ONE], [a5, ONE, v.IO], [a5 + 420, mix(ONE, { s: .001 })]]; } } },
      { id: 'g2h', at: function (n) { return sp(n) && H; }, m: { 5: function () { return [[0, mix(ONE, { s: .001 })], [a5 + 260, mix(ONE, { s: .001 }), v.OUT], [a5 + 1100, H]]; } } }, { id: 'g2b', at: function (n) { return sp(n) && BI; }, m: { 5: function () { return [[0, mix(ONE, { s: .001 })], [a5 + 260, mix(ONE, { s: .001 }), v.OUT], [a5 + 1100, BI]]; }, 6: function () { return hp(BI, L(6, '@billing', 0)); } } },
      { id: 'g2r', at: function (n) { return n > 1 && RD[0]; }, m: { 2: function () { return v.drop(RD[0], L(2, '@tools', 0), 600, 110); } } }, { id: 'g2p', at: function (n) { return n > 1 && PY[sp(n) ? 1 : 0]; }, m: { 2: function () { return v.drop(PY[0], L(2, '@tools', 0) + 300, 600, 110); }, 4: function () { return hp(PY[0], L(4, '@tool', 0)); }, 5: function () { return [[0, PY[0]], [a5 + 200, PY[0], v.IO], [a5 + 1200, PY[1]]]; } } },
      { id: 'g2x', at: function (n) { return n > 2 && n < 5 && BD; }, m: { 3: function () { return v.slide(BD, L(3, '@bad', 0), 700, 240); }, 4: function () { return hp(BD, L(4, '@order', 0)); }, 5: function () { return [[0, BD], [a5 - 100, BD, v.IO], [a5 + 300, mix(BD, { s: .001 })]]; } } }
    ]) };
  };

  // step 3: the repair company, one time
  S[3] = function () {
    var s = '', R = { x: 350, y: 400, f: 1.42 }, n = z.at(R, -72, -24), l = z.at(R, 88, 30), e = z.at(R, 58, -14), p = z.at(R, 14, 18), X = 706, W = 478, D = [1090, 222], G = { who: 'cu22', top: '#6F8F6B', topD: '#587455', hair: '#241D1B', cut: 'curly', skin: '#8A5F47', skinD: '#744D38' };
    s += kit(R, { lamp: { on: 0, now: ['1@lamp'] }, glow: { on: 3, wait: '@repairs' }, leak: { on: 0, now: ['1@pipe'] } }) + k.solid(k.draw('Figure', n[0], n[1], R.f, Object.assign({ pose: 'phone' }, G)), { on: 0, off: '3', now: ['1@customer'] }, k.halo(n[0], n[1], 34, 16)) + k.solid(k.draw('Figure', n[0], n[1], R.f, G), { on: 3, wait: 0, now: ['5@customer'] }, k.halo(n[0], n[1], 34, 16)) + w.ar('M560,170 H996', [1010, 170], { on: 1, off: '2@ticket', wait: '@calls' }) + w.txt(785, 154, 'A lamp and a pipe', { on: 1, off: '2@ticket', wait: '@lamp' }, mid) + part(label(n[0], n[1] + 36, 'Customer'), { on: 0, now: ['1@customer', '5@customer'] });
    s += part(k.halo(e[0], e[1], 40, 20) + k.draw('Inspector', e[0], e[1], R.f, {}), { on: 3, off: '4@plumber', now: ['3@electrician'], wait: 0 }) + part(label(e[0], e[1] + 36, 'Electrician'), { on: 3, off: '4@plumber', now: ['3@electrician'], wait: 0 });
    s += part(k.halo(p[0], p[1], 40, 20) + k.draw('Crew', p[0], p[1], R.f, { job: 'pipe', tool: 'wrench' }), { on: 4, now: ['4@plumber', '5@plumber'], wait: '@plumber' }) + part(label(p[0], p[1] + 36, 'Plumber'), { on: 4, now: ['4@plumber', '5@plumber'], wait: '@plumber' });
    s += part(k.halo(D[0], D[1], 78, 40) + k.draw('PhoneDesk', D[0], D[1], 1.2, { who: k.CAST.Sam, off: 1 }), KP({ on: 0, now: ['2@sam', '4@sam'] })) + part(label(D[0], 288, 'Sam'), { on: 0, now: ['2@sam', '4@sam'] });
    s += t.duo(X, 130, 280, 'Work ticket', 'One job, one person', { on: 2, now: ['2@ticket'], wait: '@ticket' }, NAVY, 0, { on: 2, wait: '@sends' });
    s += part(k.paper(X, 322, W, 188, 'Job sheet', NAVY), KP({ on: 3, now: ['3@sheet', '4@note'], wait: '@writes' })) + [['Lamp', 'works again', 3, '@note', w.G.s], ['New pipe', 'costs money', 5, '@costs', w.BAD.s], ['Signature', 'the plumber waits', 5, '@signature', w.bold]].map(function (q, i) { var y = 410 + i * 40; return w.txt(X + 26, y, q[0], { on: q[2], wait: q[3] }) + w.txt(X + W - 26, y, q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, { a: 'end', s: q[4] }); }).join('');
    s += t.duo(X, 532, W, 'House rule', 'The same job: two times at most', { on: 6, now: ['6@rule'], wait: '@house' }, EDGE, 0, { on: 6, wait: '@job' });
    return { s: s };
  };

  // step 4: a table that fills row by row
  S[4] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 92, C1 = 130, C2 = 640, y = function (i) { return Y + HD + 3 + i * H + H / 2; };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 5 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C1, Y + 36, 'In the company', B) + text(C2, Y + 36, 'In your code', B), KP({ on: 0 }));
    [['Sam', 'The coordinator', 'An agent that plans, with no tools', 1, '@sam', '@coordinator', '@plans'], ['The technicians', 'The other agents', 'Each one gets only its own ticket', 2, '@technicians', '@agents', '@ticket'], ['The job sheet', 'The shared state', 'All agents of one run can read it', 3, '@sheet', '@state', '@read'], ['The signature', 'The approval', 'A person says yes or no', 4, '@signature', '@approval', '@approval'], ['The house rule', 'A limit', 'A number in your code', 4, '@house', '@limit', '@code']].forEach(function (r, i) {
      var py = y(i); if (i) s += part('<path d="M' + (X + 24) + ',' + (py - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (C1 - 14) + '" y="' + (py - 28) + '" width="390" height="56" rx="8"/>' + text(C1, py + 8, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + w.ar('M540,' + py + ' H604', [616, py], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (py - 40) + '" width="520" height="80" rx="8"/>' + text(C2, py - 6, r[1], B), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(C2, py + 26, r[2], { on: r[3], wait: L(r[3], r[6]) + 500 }, { c: 'k' });
    });
    return { s: s };
  };

  // step 5: one run. The ticket jumps from block to block, and the trace grows
  S[5] = function () {
    var s = '', X = 96, W = 1088, BL = [['c', 'Coordinator', 236, 228, t.ICE], ['h', 'Help', 196, 482, t.ICE], ['b', 'Billing', 196, 716, t.ICE], ['a', 'Approval', 200, 954, 'blue']], pos = {}, at = function (x, y) { return { x: x, y: y, z: 0, rx: -16, ry: -4 }; }, FL = { x: 594, y: 318, z: 0, rx: -16, ry: -4 }, U = function (i) { return { x: BL[i][3], y: 160, z: 30, rx: -14, ry: -4 }; }, J = function (P, Q, a) { return [[a, P, v.IO], [a + 340, mix(P, { x: (P.x + Q.x) / 2, y: P.y - 28 }), v.IO], [a + 740, Q]]; }, sz = { s: .001 };
    BL.forEach(function (b) { pos[b[0]] = at(b[3], 254); });
    s += v.scene(v.shade('g5g', 1080, 70, .12) + v.solid('g5f', '', 990, 18, 'slate', { d: 110, r: 9 }) + BL.map(function (b) { return v.solid('g5' + b[0], k.signed(b[0] === 'a' ? 'approval' : 'agent', b[1], 34), b[2], 100, b[4], { d: 74, fs: 29, r: 18 }); }).join('') + v.solid('g5t', k.signed('ticket', 'Ticket 1', 28), 162, 54, 'violet', { d: 30, fs: 25, r: 13 }) + v.solid('g5u', k.signed('ticket', 'Ticket 2', 28), 162, 54, 'violet', { d: 30, fs: 25, r: 13 }) + v.solid('g5n', 'Note', 110, 54, 'sand', { d: 30, fs: 25, r: 13 }) + v.solid('g5y', 'Yes', 100, 54, 'mint', { d: 30, fs: 25, r: 13 }), { on: 0 }, 'g5', [2600, '50% 30%']);
    s += w.term(X, 380, W, 250, 'The trace of the run, shortened', { on: 2, now: [], wait: 0 }) + [['coordinator  ->  help      “late fee”', 2, '@ticket', ['2@ticket', '2@help']], ['help         ->  note      $30, late-fees.md', 3, '@note', ['3@note', '3@page']], ['coordinator  ->  billing   “power bill”', 4, '@ticket', ['4@ticket', '4@billing']], ['billing      ->  approval  BILL-1001, $84.20', 5, '@stops', ['5@stops', '5@yes']], ['approval     ->  yes, paid one time', 6, '@pays', ['6@yes', '6@pays']]].map(function (q, i) { return w.cmd(X + 12, 446 + i * 38, W - 24, nb(q[0]), { on: q[1], now: q[3], wait: q[2] }); }).join('') + part(label(0, 598, '10 calls to the model', null, { right: 1160 }), { on: 7, now: ['7@ten'], wait: '@ten' });
    var list = [{ id: 'g5g', at: function () { return { x: 594, y: 344, z: -240 }; } }, { id: 'g5f', at: function () { return FL; } }].concat(BL.map(function (b, i) { var q = pos[b[0]]; return { id: 'g5' + b[0], at: function (n) { return n > 0 && q; }, m: { 1: function () { return v.drop(q, 100 + i * 260, 620, 130); } } }; }));
    list.push({ id: 'g5t', at: function (n) { return n === 2 && U(1); }, m: { 2: function () { var a = L(2, '@ticket', 0), b = L(2, '@help', 0); return v.drop(U(0), a, 560, 90).concat(J(U(0), U(1), Math.max(b, a + 700))); }, 3: function () { return [[0, U(1)], [300, U(1), v.IO], [650, mix(U(1), sz)]]; } } });
    list.push({ id: 'g5n', at: function (n) { return n === 3 && U(0); }, m: { 3: function () { var a = L(3, '@note', 0), b = L(3, '@back', 0); return v.drop(U(1), a, 560, 90).concat(J(U(1), U(0), Math.max(b, a + 700))); }, 4: function () { return [[0, U(0)], [200, U(0), v.IO], [550, mix(U(0), sz)]]; } } });
    list.push({ id: 'g5u', at: function (n) { return (n === 4 && U(2)) || (n === 5 && U(3)); }, m: { 4: function () { var a = L(4, '@ticket', 0), b = L(4, '@billing', 0); return v.drop(U(0), a, 560, 90).concat(J(U(0), U(2), Math.max(b - 200, a + 700))); }, 5: function () { return [[0, U(2)]].concat(J(U(2), U(3), L(5, '@stops', 200))); }, 6: function () { return [[0, U(3)], [200, U(3), v.IO], [550, mix(U(3), sz)]]; } } });
    list.push({ id: 'g5y', at: function (n) { return n > 5 && U(0); }, m: { 6: function () { var a = L(6, '@yes', 200), b = L(6, '@pays', 0), c = L(6, '@coordinator', 0); return v.drop(U(3), a, 500, 90).concat(J(U(3), U(2), Math.max(b, a + 620)), J(U(2), U(0), Math.max(c, b + 900))); } } });
    return { s: s, dy: -4, go: t.act(7, list) };
  };

  // step 6: the shared state as a tray of glass, the private part and the number of the customer outside
  S[6] = function () {
    var s = '', TW = 760, P = { x: 480, y: 230, rx: -14, ry: -5 }, BL = [['q', 'Question', 'sky', 1, '@state', 184, 'question'], ['t', 'Ticket', 'violet', 3, '@ticket', 160, 'ticket'], ['n', 'Notes', 'sand', 3, '@notes', 132], ['a', 'Answer', 'mint', 3, '@answer', 174, 'answer']], x = -TW / 2 + 28, pos = {}, PR = { x: 1030, y: 184, z: 0, rx: -14, ry: -7 }, NR = { x: 1030, y: 292, z: 0, rx: -14, ry: -7 };
    BL.forEach(function (b) { pos[b[0]] = v.on(P, { x: x + b[5] / 2, y: 0, z: -16 }); x += b[5] + 18; });
    s += w.txt(96, 130, 'The shared state', { on: 0, now: ['1@shared'] }, B) + v.scene(v.shade('g6g', 1060, 60, .1) + v.glass('g6w', TW, 132, '', { d: 74, r: 24, e: 7 }) + BL.map(function (b) { return v.solid('g6' + b[0], b[6] ? k.signed(b[6], b[1], 30) : b[1], b[5], 98, b[2], { d: 44, fs: 28, r: 14 }); }).join('') + v.solid('g6p', 'Private: billing', 270, 74, 'slate', { d: 50, fs: 27, r: 15 }) + v.solid('g6c', 'Account number', 270, 74, 'blue', { d: 50, fs: 27, r: 15 }), { on: 0 }, 'g6', [2600, '50% 25%']);
    s += t.duo(96, 392, 350, 'One owner for each value', 'Only the owner writes it', { on: 2, now: ['2@owner'], wait: '@one' }, NAVY, 0, { on: 2, wait: '@only' }) + t.duo(465, 392, 350, 'Ticket and answer', 'From the coordinator', { on: 3, now: ['3@coordinator'], wait: '@coordinator' }, NAVY) + t.duo(834, 392, 350, 'Notes', 'From the workers', { on: 3, now: ['3@workers'], wait: '@workers' }, NAVY);
    s += t.duo(96, 506, 530, 'Billing and its tools', 'Nobody else needs to read this', { on: 4, now: ['4@private'], wait: '@private' }, EDGE, 0, { on: 4, wait: '@nobody' }) + t.duo(654, 506, 530, 'The account number', 'Your code passes it with each run', { on: 5, now: ['5@number', '6@code'], wait: '@number' }, GREEN, 0, { on: 6, wait: '@code' });
    return { s: s, go: t.act(6, [{ id: 'g6g', at: function () { return { x: 640, y: 326, z: -200 }; } }, { id: 'g6w', at: function () { return P; } }, { id: 'g6p', at: function (n) { return n > 3 && PR; }, m: { 4: function () { return v.slide(PR, L(4, '@private', 100), 640, 220); } } }, { id: 'g6c', at: function (n) { return n > 4 && NR; }, m: { 5: function () { return v.slide(NR, L(5, '@number', 100), 640, 220); }, 6: function () { return hop(NR, L(6, '@number', 0), 12); } } }].concat(BL.map(function (b, i) { var q = pos[b[0]], m = {}; m[b[3]] = function () { return v.drop(q, L(b[3], b[4], 0), 640, 90); }; return { id: 'g6' + b[0], at: function (n) { return n >= b[3] && q; }, m: m }; }))) };
  };

  // the runs as tiles: v = reached the approval
  function runs(y, L0, o, word, st) { return L0.split('').map(function (c, i) { var x = 118 + i * 58; return part('<rect class="sheet" x="' + (x - 22) + '" y="' + (y - 22) + '" width="44" height="44" rx="10"/>', KP({ on: o, wait: L(o, word) + i * (st || 160) })) + (c === 'v' ? w.ok : w.no || function (a, b, q) { return part(k.xmark(a, b), KP(q)); })(x, y, { on: o, wait: L(o, word) + i * (st || 160) + 120 }); }).join(''); }

  // step 7: the ticket of the first version
  S[7] = function () {
    var s = '', X = 96, W = 1088;
    s += w.ide(X, 104, W, 116, 'Ticket for billing', { on: 0, now: [] }) + w.src(X + 12, 188, W - 24, 1, 'Find the power bill, and ' + C.s('ask the user for approval') + '.', { on: 2, now: ['2@find', '2@ask'], wait: '@wrote' });
    s += t.duo(X, 240, 530, 'The payments table: 0 rows', 'Our first version of the team', { on: 1, off: 3, now: ['1@empty'], wait: '@payments' }, BAD, 0, { on: 1, off: 3, wait: '@first' });
    s += w.term(X, 240, W, 122, 'The note of billing', { on: 3, now: ['3@text'], wait: 0 }) + w.cmd(X + 12, 316, W - 24, '<tspan fill="#FFA39A">“The bill is $84.20. Do you want me to pay it? Please say yes.”</tspan>', { on: 3, now: ['3@asked'], wait: '@asked' }, 1);
    s += t.duo(X, 384, 530, 'The real approval', 'It starts only with the payment tool', { on: 4, now: ['4@approval'], wait: '@real' }, NAVY, 0, { on: 4, wait: '@tool' }) + t.duo(X + 558, 384, 530, 'Billing never called this tool', 'So no approval, and no payment', { on: 4, now: ['4@never'], wait: '@never' }, BAD);
    s += runs(526, 'vxxxx', 5, '@five', 200) + w.txt(420, 534, '1 of 5 runs reached the approval', { on: 5, now: ['5@one'], wait: '@runs' }, B) + w.txt(X, 602, 'One answer:', { on: 6, wait: '@answer' }, B) + w.txt(X + 144, 602, 'scheduled', { on: 6, now: ['6@scheduled'], wait: '@scheduled' }, w.BAD) + w.txt(420, 602, 'The payments table:', { on: 6, wait: '@although' }, B) + w.txt(650, 602, '0 rows', { on: 6, now: ['6@no'], wait: '@no' }, w.BAD) + w.note(820, 602, 'Real runs, the note is an example', { on: 5, wait: '@five' });
    return { s: s };
  };

  // step 8: the new line in the prompts, ten runs, and the check in code
  S[8] = function () {
    var s = '', X = 96, W = 1088;
    s += w.ide(X, 104, W, 116, 'The prompts of the agents', { on: 0, now: ['1@prompts'] }) + w.src(X + 12, 188, W - 24, 18, 'Never ask for a yes in text: ' + C.s('the app asks') + '.', { on: 1, now: ['1@line', '1@never'], wait: '@line' });
    s += runs(272, 'vvvvvvvvxx', 2, '@eight', 130) + w.txt(720, 280, '8 of 10 reached the approval', { on: 2, now: ['2@reached'], wait: '@reached' }, B) + w.txt(X, 340, 'One answer again:', { on: 3, wait: '@one' }, B) + w.txt(X + 220, 340, 'a payment that did not exist', { on: 3, now: ['3@claimed'], wait: '@claimed' }, w.BAD) + w.note(850, 340, 'Real runs', { on: 2, wait: '@eight' });
    s += w.ide(X, 370, W, 154, 'After each run, before the answer', { on: 5, now: [], wait: 0 }) + ['rows = db.' + C.f('execute') + '(' + C.s('"SELECT * FROM payments WHERE bill_id = ?"') + ', (bill,)).' + C.f('fetchall') + '()', C.k('if not') + ' rows: answer = ' + C.s('"The payment is not scheduled yet."')].map(function (q, i) { return w.src(X + 12, 454 + i * 40, W - 24, i + 1, q, { on: 5, now: i ? ['5@before'] : ['5@look', '5@table'], wait: i ? '@before' : '@look' }); }).join('');
    s += t.duo(X, 542, 530, 'A ticket for one job', 'Of one agent', { on: 6, now: ['6@ticket'], wait: '@ticket' }, NAVY) + t.duo(X + 558, 542, 530, 'The approval', 'It belongs to the app', { on: 6, now: ['6@approval'], wait: '@approval' }, GREEN);
    return { s: s, dy: -2 };
  };
})();
