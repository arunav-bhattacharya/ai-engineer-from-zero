/* Steps 21 to 28: the rule, the new sign-in, ten attacks, the restart, the open points, how much, dos and don'ts, the whole picture.
   The outputs are real runs of helper.protected_check and helper.protected. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.h, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var K = C.k, F = C.f, Q = C.s, bob = function (x, y, z, o) { return h.fig(h.BOB, x, y, z, o, {}, 'Bob'); };

  var TG = { rx: -12, ry: -6 }, GX = [430, 700, 970], G3 = function (id) { return [0, 1, 2].map(function (i) { return v.solid(id + 'g' + i, '', 60, 200, ['sky', 'violet', 'sand'][i], { d: 150, fs: 1, r: 16 }); }).join(''); }, GP = function (i, y) { return A({ x: GX[i], y: y || 226, z: 0 }, TG); };
  // the three gates with their names; rq: the block of the request
  var names = function (y, o) { return ['Token: is it real?', 'Which user?', 'Is it allowed?'].map(function (q, i) { return tag(GX[i] + 6, y, q, o[i]); }).join(''); };
  // step 21: two gates open, the third one stops
  S[21] = function () {
    var s = '', tr = {}, R0 = A({ x: 196, y: 226, z: 60 }, TG), R1 = A({ x: 566, y: 226, z: 60 }, TG), R2 = A({ x: 832, y: 226, z: 60 }, TG), BK = A({ x: 812, y: 226, z: 60 }, TG);
    s += v.scene(v.shade('h10s', 1000, 46, .13) + G3('h10') + v.solid('h10r', 'Yes, from Bob', 206, 84, 'blue', { d: 46, fs: 25, r: 20 }) + v.solid('h10x', 'Yes, from Bob', 206, 84, 'clay', { d: 46, fs: 25, r: 20 }), { on: 0 }, 'h10', [2600, '50% 36%']);
    s += names(376, [{ on: 0, now: ['1@token'] }, { on: 0, now: ['2@who'] }, { on: 0, now: ['3@rule', '3@own'] }]) + w.ok(420, 418, { on: 1, wait: '@good' }) + w.ok(700, 418, { on: 2, wait: '@who' }) + w.no(980, 418, { on: 4, wait: '@stopped' });
    s += w.ide(96, 444, 530, 136, 'protected.py, the rules', { on: 3, now: ['3@rule'], wait: '@rule' }) + w.src(108, 518, 506, 1, Q('"propose"') + ': your own bill', { on: 3, now: [], wait: '@action' }) + w.src(108, 558, 506, 2, Q('"approve"') + ': your own request', { on: 3, now: ['3@approve', '3@own'], wait: '@approve' });
    s += w.card(654, 444, 530, ['Bob: “not your request”', 'The same for a request that is not there'], { on: 4, now: ['4@answer', '5@same'], wait: '@answer' }, RED) + tagL(654, 566, 'An action without a rule: refused', { on: 6, now: ['6@without', '6@refused'], wait: '@without' });
    tr.h10s = { 0: AT({ x: 640, y: 350, z: -120 }) }; [0, 1, 2].forEach(function (i) { tr['h10g' + i] = { 0: AT(GP(i)) }; }); tr.h10g2[4] = function () { return HOP(GP(2), L(4, '@stopped', 0)); };
    var go = function (f, to, a) { a = Math.max(0, a); return [[0, f], [a, f, v.IO], [a + 800, to]]; };
    tr.h10r = { 0: H0, 1: function () { return v.slide(R0, L(1, '@bob', 0), 600, -200); }, 2: function () { return go(R0, R1, L(2, '@says', 0) - 200); }, 3: function () { return go(R1, R2, L(3, '@rule', 0) - 200); }, 4: function () { return D.gone(R2, L(4, '@stopped', 0)); } }; tr.h10x = { 0: H0, 4: function () { var a = L(4, '@stopped', 0); return [[0, A(R2, { o: 0 })], [a - 1, A(R2, { o: 0 })], [a, A(R2, { rz: 3 }), v.OUT], [a + 160, A(BK, { rz: -3 })], [a + 340, BK]]; } };
    return { s: s, go: D.play(tr, 6) };
  };

  // step 22: twenty minutes; below the line, the desk of Alice and the screen of her laptop
  S[22] = function () {
    var s = '', X = 130, W = 1020, Y = 178, at = function (m) { return X + m * 44; }, DX = 236, DY = 540, F = 2, SX = 430, SY = 306, SW = 330;
    s += part('<path d="M' + X + ',' + Y + ' H' + (X + W) + '" stroke="#C3CAD8" stroke-width="8" stroke-linecap="round"/>', KP({ on: 0 })) + part('<path d="M' + X + ',' + Y + ' H' + at(5) + '" stroke="#7FB894" stroke-width="8" stroke-linecap="round"/>', KP({ on: 4, wait: '@five' })) + [[0, 'Sign-in', 1, '@signed'], [5, '5 min', 4, '@five'], [20, '20 min: a click on “yes”', 2, '@clicks']].map(function (q, i) { return part('<circle cx="' + at(q[0]) + '" cy="' + Y + '" r="13" fill="' + (i === 2 ? '#C9705B' : '#5E7FB8') + '" stroke="#fff" stroke-width="3"/>', KP({ on: q[2], wait: q[3] })) + tag(i === 0 ? at(0) + 26 : at(q[0]), Y + 44, q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }); }).join('');
    s += tag(at(2.6), Y - 44, 'Money: yes', { on: 4, now: ['4@payment'], wait: '@payment' }) + tag(at(12.5), Y - 44, 'Money: sign in again', { on: 4, now: ['4@minutes'], wait: '@minutes' });
    // the desk: Alice goes away, a stranger sits down, and after a new sign-in Alice is there again
    var sit = function (who, o) { var p = PRO.Q(0, 0, -4, 15); return part(draw('Figure', DX + F * p[0], DY + F * (p[1] + 37), F, Object.assign({}, who, { sit: 1, pose: 'type', flip: 1 })), KP(o)); };
    s += part('<path d="M' + (DX - 6) + ',470 L' + SX + ',' + (SY + 14) + ' V' + (SY + 236) + ' Z" fill="' + NAVY + '" fill-opacity=".07"/>', KP({ on: 1, now: [], wait: '@laptop' }));
    s += sit(k.CAST.Alice, { on: 0, off: '1@left' }) + sit({ who: 'cu10', nr: 4 }, { on: 2, off: '5@after', wait: '@sits' }) + sit(k.CAST.Alice, { on: 5, wait: L(5, '@after', 0) + 250 }) + part(k.halo(DX, DY, 110, 58) + draw('Desk', DX, DY, F, {}), { on: 0, now: ['1@laptop'], cls: 'keep' });
    s += tag(DX, 622, 'Alice', { on: 0, off: '1@left', now: ['1@alice'] }) + tag(DX, 622, 'Her laptop is open', { on: 1, off: '2@sits', now: ['1@laptop'], wait: '@left' }) + tag(DX, 622, 'Stranger', { on: 2, off: '5@after', now: ['2@stranger', '5@stranger'], wait: '@sits' }) + tag(DX, 622, 'Alice', { on: 5, now: ['5@alice'], wait: L(5, '@after', 0) + 250 });
    // what the screen shows
    s += w.win(SX, SY, SW, 250, 'The helper', 'chat', { on: 1, now: [], wait: '@laptop' }) + w.txt(SX + SW / 2, SY + 98, 'May I pay $235?', { on: 1, wait: '@laptop' }, { a: 'middle', s: w.bold });
    s += part('<rect class="hl" x="' + (SX + 88) + '" y="' + (SY + 114) + '" width="' + (SW - 176) + '" height="60" rx="14"/><rect x="' + (SX + 95) + '" y="' + (SY + 121) + '" width="' + (SW - 190) + '" height="46" rx="10" fill="#2F66C4"/>' + text(SX + SW / 2, SY + 152, 'Yes', { a: 'middle', s: w.bold + ';fill:#fff' }), KP({ on: 1, now: ['2@clicks'], wait: '@laptop' }));
    s += part('<rect x="' + (SX + 20) + '" y="' + (SY + 186) + '" width="' + (SW - 40) + '" height="46" rx="10" fill="#F6E1DB"/>' + k.xmark(SX + 52, SY + 209) + text(SX + 78, SY + 217, 'No: sign in again', BD), KP({ on: 3, off: '5@after', wait: '@refuses' })) + part('<rect x="' + (SX + 20) + '" y="' + (SY + 186) + '" width="' + (SW - 40) + '" height="46" rx="10" fill="#E3EFE3"/>' + k.tick(SX + 52, SY + 209) + text(SX + 78, SY + 217, 'Paid', GD), KP({ on: 5, wait: '@pay' }));
    s += w.card(800, 306, 384, ['The token is good', 'The request is her own'], { on: 3, now: ['3@token', '3@request'], wait: '@token' }) + w.card(800, 418, 384, ['The stranger sees the bills', 'But no money moves'], { on: 5, now: ['5@stranger', '5@bills'], wait: '@old' }, RED) + w.card(800, 530, 384, ['Alice signs in again', 'Now she can pay'], { on: 5, now: ['5@new', '5@pay'], wait: '@after' }, GREEN);
    return { s: s };
  };

  // step 23: ten attacks
  S[23] = function () {
    var s = '', X = 96, N = [['wrong-user-approve', 0], ['wrong-user-list', 0], ['body-user-id', 0], ['expired-token', 0], ['wrong-issuer', 1], ['wrong-audience', 0], ['forged-signature', 0], ['stale-sign-in', 0], ['repeat-approval', 1], ['restart', 1]];
    [[X, 'The first try', 2, 0], [654, 'The new code', 4, 1]].forEach(function (q, j) {
      s += w.term(q[0], 106, 530, 390, q[1], { on: j ? 4 : 1, now: j ? ['4@same'] : ['2@first'], wait: j ? 0 : '@ten' }) + N.map(function (n, i) { var ok = j || n[1]; return w.cmd(q[0] + 12, 174 + i * 30, 506, (ok ? 'PASS  ' : 'FAIL  ') + n[0], { on: q[2], now: !j && !ok ? ['2@fail'] : [], wait: L(q[2], j ? '@ten' : '@runs', 0) + i * 110 }, ok ? 0 : 1); }).join('') + w.cmd(q[0] + 12, 476, 506, j ? '10 of 10 cases hold' : '3 of 10 cases hold', { on: q[2], now: j ? ['4@hold'] : ['2@three'], wait: j ? '@hold' : '@three' });
    });
    s += w.card(X, 522, 530, ['FAIL: “payments 1, want 0”', 'The owner did not say yes'], { on: 3, now: ['3@wrong', '3@payment'], wait: '@line' }, RED) + w.card(654, 522, 530, ['Keep the ten cases', 'Each change can open a gap again'], { on: 5, now: ['5@keeps', '5@change'], wait: '@keeps' }, GREEN);
    return { s: s };
  };

  // step 24: the demo
  S[24] = function () {
    k.dir = 'bill-app'; var s = '', X = 96, W = 1088, R = [['alice proposes: Pay $235.07 to City Power', 1, L(1, '@yes', 0) + 300, ['1@live'], 0], ['bob approves: refused (not your request)', 1, L(1, '@longer', 0) + 100, [], 1], ['alice, signed in 20 minutes ago approves: refused (sign in again ...)', 1, L(1, '@program', 0), [], 1], ['after a restart, alice approves: SCHEDULED, PAY-3DFF94', 3, '@yes', ['3@yes'], 0], ['alice approves again: refused (no pending request ...)', 4, '@second', ['4@second'], 0], ['payments for this bill: 1', 4, '@nothing', ['4@nothing'], 0]];
    s += w.term(X, 106, W, 324, 'Terminal', { on: 1, now: [], wait: 0 }) + w.typ('ty24', X + 12, 174, W - 24, '$ uv run python -m helper.protected', { on: 1, wait: 0 }, 60, 42) + R.map(function (q, i) { return w.cmd(X + 12, 212 + i * 38, W - 24, q[0], { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += w.card(X, 454, 344, ['The state is in a file', 'Stop, start, still there'], { on: 2, now: ['2@file', '2@starts'], wait: '@file' }) + w.card(468, 454, 344, ['A second yes', 'It pays nothing'], { on: 4, now: ['4@second'], wait: '@second' }, GREEN) + w.card(840, 454, 344, ['The log', 'User and reason, no token'], { on: 5, now: ['5@log', '5@never'], wait: '@log' }) + w.note(X, 592, 'Real output, lines shortened', { on: 1, wait: L(1, '@yes', 0) + 300 });
    return k.typed({ s: s }, 5);
  };

  // step 25: the open points
  S[25] = function () {
    var s = '', X = 96, W = 1088, R = [['Files can disappear', 'Restart, then approve an old payment', 2, '@files'], ['The service changes its keys', 'Change a key, then send an old token', 3, '@keys'], ['Two copies at one moment', 'Approve one payment from both', 4, '@copies']];
    s += part('<rect class="sheet" x="' + X + '" y="106" width="' + W + '" height="330" rx="14"/>' + text(X + 28, 146, 'HOSTING.md: open points', B) + text(X + 540, 146, 'The test that proves it', { c: 'k' }) + '<path d="M' + (X + 20) + ',164 H' + (X + W - 20) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 1, wait: '@host' }));
    s += R.map(function (q, i) { var y = 224 + i * 82; return (i ? part('<path d="M' + (X + 24) + ',' + (y - 50) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: q[2], wait: q[3] })) : '') + part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 38) + '" width="506" height="60" rx="10"/><circle cx="' + (X + 44) + '" cy="' + (y - 8) + '" r="10" fill="none" stroke="#C79A4B" stroke-width="3"/>' + text(X + 74, y, q[0], B), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })) + part('<rect class="hl" x="' + (X + 526) + '" y="' + (y - 38) + '" width="552" height="60" rx="10"/>' + text(X + 540, y, q[1]), KP({ on: 5, now: ['5@test'], wait: L(5, '@test', 0) - 400 + i * 200 })); }).join('');
    s += w.card(X, 466, 530, ['On the computer of Zoe', '10 of 10 cases hold'], { on: 1, now: ['1@tests', '1@computer'], wait: '@pass' }, GREEN) + w.card(654, 466, 530, ['A list of open points', 'It is a part of the work'], { on: 6, now: ['6@list', '6@part'], wait: '@list' });
    return { s: s };
  };

  // step 26: how much
  S[26] = function () {
    var s = '', X = 96, W = 1088, X2 = 600, y = function (i) { return 196 + i * 112; }, R = [['A demo with false data', 'For some friends', 'One passcode', 'It keeps strangers out', '@demo', '@passcode'], ['Private data for each user', 'Bills, messages, files', 'Sign-in, table, rules', 'The three gates', '@private', '@table'], ['It moves money, or deletes', 'You cannot take it back', 'Also a new sign-in', 'Before this action', '@money', '@new'], ['The sign-in service', 'Passwords, keys, resets', 'Take a known one', 'And check its tokens', '@service', '@known']];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="502" rx="14"/>' + text(X + 28, 142, 'Your app', { c: 'k' }) + text(X2 + 50, 142, 'What it needs', { c: 'k' }), KP({ on: 0 }));
    R.forEach(function (q, i) { var Y = y(i), n = i + 2;
      if (i) s += part('<path d="M' + (X + 24) + ',' + (Y - 40) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: n, wait: q[4] }));
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (Y - 32) + '" width="470" height="96" rx="12"/>' + text(X + 28, Y + 8, q[0], B) + text(X + 28, Y + 42, q[1], { c: 'k' }), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 - 10) + '" y="' + (Y - 32) + '" width="574" height="96" rx="12"/>' + k.tick(X2 + 18, Y) + text(X2 + 50, Y + 8, q[2], B) + text(X2 + 50, Y + 42, q[3], { c: 'k' }), KP({ on: n, now: [n + q[5]], wait: q[5] })); });
    return { s: s };
  };

  // step 27: dos and don'ts
  S[27] = function () {
    return { s: k.dos([['Check a token before you read it', 'Anybody can write one', 1, '@check', '@anybody'], ['Check the owner each time', 'A sign-in is no permission', 2, '@owner', '@permission'], ['Give one answer for both', 'A difference helps an attacker', 3, '@answer', '@difference']],
      [['Read the user from the request', 'The sender writes any number', 4, '@user', '@sender'], ['Write a token into a log', 'Each reader can use it', 5, '@log', '@reader'], ['Run an action without a rule', 'Nobody thought about it yet', 6, '@action', '@thought']]) };
  };

  // step 28: three gates, two requests
  S[28] = function () {
    var s = '', tr = {}, U = function (x, y) { return A({ x: x, y: y, z: 60 }, TG); }, E = A({ x: 1078, y: 170, z: 60 }, TG);
    s += v.scene(v.shade('p17s', 1000, 46, .12) + G3('p17') + v.solid('p17a', 'Alice: yes', 170, 62, 'mint', { d: 44, fs: 25, r: 16 }) + v.solid('p17b', 'Bob: yes', 170, 62, 'blue', { d: 44, fs: 25, r: 16 }) + v.solid('p17x', 'Bob: yes', 170, 62, 'clay', { d: 44, fs: 25, r: 16 }), { on: 0 }, 'p17', [2600, '50% 34%']);
    s += names(346, [{ on: 2, now: ['2@token'], wait: '@token' }, { on: 2, now: ['2@user'], wait: '@user' }, { on: 2, now: ['2@do'], wait: '@can' }]);
    s += part(k.paper(96, 386, 1088, 214, '', NAVY) + text(124, 428, 'Your turn', B) + '<path class="rule" d="M124,446 H1156"/>', KP({ on: 4, wait: 0 }));
    [['User 1: copy the address of a private page', 5, '@copy'], ['Sign in as user 2', 6, '@second'], ['Open the copied address', 6, '@open']].forEach(function (q, i) { var Y = 478 + i * 42; s += part('<rect class="hl" x="112" y="' + (Y - 19) + '" width="640" height="38" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += w.card(800, 470, 356, ['You see the data?', 'Then a rule is missing'], { on: 6, now: ['6@see', '6@missing'], wait: '@see' }, RED);
    tr.p17s = { 0: AT({ x: 640, y: 324, z: -120 }) }; [0, 1, 2].forEach(function (i) { tr['p17g' + i] = { 0: AT(A(GP(i, 208), { s: .9 })) }; });
    tr.p17a = { 0: AT(U(190, 166)), 1: function () { var a = L(1, '@goes', 0) - 200, b = Math.max(0, a); return [[0, U(190, 166)], [b, U(190, 166), v.IO], [b + 600, U(566, 166), v.IO], [b + 1200, U(836, 166), v.IO], [b + 1800, E]]; } };
    tr.p17b = { 0: AT(U(190, 252)), 3: function () { var a = Math.max(0, L(3, '@yes', 0) - 200), e = Math.max(a + 1300, L(3, '@stops', 0)); return [[0, U(190, 252)], [a, U(190, 252), v.IO], [a + 600, U(566, 252), v.IO], [a + 1200, U(836, 252)], [e, U(836, 252)], [e + 1, A(U(836, 252), { s: .001 })], [e + 20, { o: 0 }]]; } };
    tr.p17x = { 0: H0, 3: function () { var a = Math.max(0, L(3, '@yes', 0) - 200), e = Math.max(a + 1300, L(3, '@stops', 0)), p = U(836, 252); return [[0, A(p, { o: 0 })], [e - 1, A(p, { o: 0 })], [e, A(p, { rz: 4 }), v.OUT], [e + 160, A(p, { rz: -4, x: 824 })], [e + 340, A(p, { x: 824 })]]; } };
    return { s: s, go: D.play(tr, 6) };
  };
})();
