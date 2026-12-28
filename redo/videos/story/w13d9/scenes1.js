/* Steps 2 to 7, 19 and 20: one passcode, the office (two steps), the parts, the token, a changed body, five checks, the table of users.
   The code is helper/identity.py; the claims are a real token of its test service. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.h, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var K = C.k, F = C.f, Q = C.s, bob = function (x, y, z, o) { return w.who('Daniel', x, y, z, o, {}, 'Bob'); };

  // step 2: one passcode, one user number
  S[2] = function () {
    var s = '', X = 96;
    s += w.who('Zoe', 1090, 268, 1.8, { on: 0, now: ['1@zoe'] }) + w.who('Alice', 190, 268, 1.8, { on: 2, now: ['2@alice'], wait: '@alice' }) + bob(400, 268, 1.8, { on: 2, now: ['2@bob'], wait: '@bob' });
    s += w.card(530, 118, 400, ['Passcode: ••••••••', 'The same for both'], { on: 2, now: ['2@passcode', '3@passcode'], wait: '@same' }) + w.card(530, 230, 400, ['Strangers stay out', 'This is its only job'], { on: 3, now: ['3@strangers'], wait: '@strangers' }, GREEN);
    s += w.ide(X, 338, 1088, 150, 'the helper on the server', { on: 1, now: ['1@server', '4@code'], wait: '@helper' }) + w.src(X + 12, 416, 1064, 1, K('if') + ' passcode == DEMO_KEY:', { on: 1, now: ['3@job'], wait: '@runs' }) + w.src(X + 12, 456, 1064, 2, '    user_id = ' + Q('"u-100"') + '        # the same user for each request', { on: 1, now: ['4@number', '5@one'], wait: '@runs' });
    s += w.card(X, 514, 530, ['Alice is u-100', 'Bob is u-100, too'], { on: 4, now: ['4@same'], wait: '@each' }, RED) + w.card(654, 514, 530, ['Is u-100 the owner?', 'Always yes'], { on: 5, now: ['5@owner', '5@yes'], wait: '@check' }, RED);
    return { s: s };
  };

  var X4 = 780, W4 = 404;
  // step 3: one code
  S[3] = function () {
    var s = h.hall() + h.put('HallDoor', h.R, 0, 0, 0, { on: 3, wait: '@opens' });
    // both come in through the open door, and nobody has a name inside
    var d = h.at(h.R, -96, -27), P3 = [['al', 'Alice', 40, 14, {}], ['bo', h.BOB, -10, -34, {}]].map(function (q) { return { id: 'in' + q[0], p: h.at(h.R, q[2], q[3]), q: q }; });
    s += P3.map(function (e) { return part('<g id="' + e.id + '">' + draw('Figure', e.p[0], e.p[1], h.R.f, Object.assign({}, typeof e.q[1] === 'string' ? k.CAST[e.q[1]] : e.q[1], e.q[4])) + '</g>', KP({ on: 3, wait: '@opens' })) + part(label(e.p[0] + 6, e.p[1] - 158, '?'), { on: 3, now: ['3@who'], wait: '@nobody' }); }).join('');
    s += h.paper(X4, 116, W4, 236, 'One code for the door', h.OLIVE, { on: 1, now: ['1@code'], wait: '@code' }) + [['Alice:  4 7 1 9', '@alice', 'Alice'], ['Bob:  4 7 1 9', '@bob', 'Daniel']].map(function (q, i) { return w.who(q[2], X4 + 54, 246 + i * 70, .64, { on: 2, now: ['2' + q[1]], wait: q[1] }, {}, 0) + w.txt(X4 + 100, 227 + i * 70, q[0], { on: 2, wait: q[1] }) + w.ok(X4 + 360, 219 + i * 70, { on: 3, wait: '@opens' }); }).join('') + w.card(X4, 380, W4, ['Who is inside?', 'Nobody knows'], { on: 3, now: ['3@nobody'], wait: '@inside' }, RED);
    return { s: s, go: { 3: function (mv) { P3.forEach(function (e, i) { var D = [d[0] - e.p[0], d[1] - e.p[1]], a = L(3, '@opens', 0) + 300 + i * 500; k.fly(e.id, mv, [[0, D, 0], [a, D, 0], [a + 160, D, 1, 'cubic-bezier(.3,.1,.3,1)'], [a + 1100, [0, 0], 1]]); }); } } };
  };
  // step 4: the front desk
  S[4] = function () {
    var s = h.hall() + h.guard({ on: 0, now: ['1@desk', '2@guard', '3@guard'] }, { on: 0 });
    // Bob stands at the desk with his badge; the guard takes it, and then Bob goes to the door of the lab
    var LB = h.at(h.R, 4, 62, 92), MR = h.at(h.R, 76, 62, 84), B1 = h.at(h.R, -8, -16), B2 = h.at(h.R, 14, 40), A1 = h.at(h.R, 56, -36), BD = h.at(h.R, -40, -26, 36), f = h.R.f, bd = function (p, o) { return part(draw('Badge', p[0], p[1] - 46 * f, f, { band: 1 }), KP(o)); };
    s += part('<g id="bob4">' + k.halo(B1[0], B1[1], 45, 21) + draw('Figure', B1[0], B1[1], f, Object.assign({}, h.BOB, { flip: 1 })) + '</g>', { on: 0, now: ['4@bob'] }) + h.inr('Alice', h.R, 56, -36, { on: 0, now: [] }, { flip: 1 });
    s += bd(A1, { on: 1, wait: '@badge' }) + part('<g id="bd4">' + draw('Badge', B1[0], B1[1] - 46 * f, f * 1.15) + '</g>', KP({ on: 1, wait: '@badge' }));
    s += h.tag('Front desk', 170, 612, { on: 0, now: ['1@desk', '2@guard', '3@guard'] }) + h.tag('Bob', 350, 612, { on: 0, now: ['4@bob'] }) + h.tag('Alice', 520, 612, { on: 0, now: [] });
    s += h.paper(X4, 116, W4, 236, '1  The badge', h.TEAL, { on: 1, now: ['1@badge', '2@badge'], wait: '@badge' }) + [['Is it real?', '@real'], ['Is it for this house?', '@house'], ['Is it still good?', '@good']].map(function (q, i) { return w.txt(X4 + 26, 216 + i * 46, q[0], { on: 2, wait: q[1] }) + w.ok(X4 + 360, 208 + i * 46, { on: 2, wait: L(2, q[1], 0) + 260 }); }).join('');
    s += w.card(X4, 374, W4, ['2  The list of the house', 'Badge 7 is Bob'], { on: 3, now: ['3@list'], wait: '@list' }) + w.card(X4, 482, W4, ['3  The rule of each door', 'Bob: lab yes, money room no'], { on: 4, now: ['4@rule', '4@money'], wait: '@rule' });
    s += w.ok(LB[0], LB[1], { on: 4, wait: '@lab' }) + w.no(MR[0], MR[1], { on: 4, wait: '@money' });
    var EZ = 'cubic-bezier(.3,.1,.3,1)', T = [BD[0] - B1[0], BD[1] - B1[1] + 46 * f - 8], W = [B2[0] - B1[0], B2[1] - B1[1]];
    return { s: s, go: { 1: function () { k.fly('bd4', false, [[0, [0, 0], 1]]); }, 2: function (mv) { var a = L(2, '@checks', 0); k.fly('bd4', mv, [[0, [0, 0], 1], [a, [0, 0], 1, EZ], [a + 700, T, 1]]); }, 3: function () { k.fly('bd4', false, [[0, T, 1]]); },
      4: function (mv) { var a = L(4, '@bob', 0); k.fly('bd4', mv, [[0, T, 1], [a - 500, T, 1, EZ], [a, [0, 0], 1, EZ], [a + 900, W, 1]]); k.fly('bob4', mv, [[0, [0, 0], 1], [a, [0, 0], 1, EZ], [a + 900, W, 1]]); } } };
  };

  // step 5: the parts
  S[5] = function () { return { s: t.pairs([['The badge', 'Token', 'a text: who signed in', 1, '@badge', '@token', '#D8E3F5'], ['The list of the house', 'Table of users', 'the users of the app', 2, '@list', '@table', '#DDEBDD'], ['The rule of a door', 'Rule', 'one for each action', 3, '@door', '@action', '#F0E6D6'], ['The money room', 'Payment', 'asks for a new sign-in', 4, '@money', '@payment', '#E7E0F1'], ['A card in one pocket', 'A text', 'a thief can copy it', 5, '@different', '@text', '#F4E2DD']], 'The office', 'The helper') }; };

  // the three parts of a token
  var T3 = { rx: -11, ry: -8 }, TP = function (x) { return A({ x: x, y: 216, z: 0 }, T3); };
  // step 6: header, body, signature
  S[6] = function () {
    var s = '', tr = {}, P3 = [TP(206), TP(620), TP(1040)];
    s += v.scene(v.shade('c6s', 1040, 46, .13) + v.solid('c6h', 'Header', 230, 104, 'slate', { d: 74, fs: 32, r: 22, sub: 'the method' }) + v.solid('c6b', 'Body', 380, 104, 'sky', { d: 74, fs: 34, r: 22, sub: 'the facts' }) + v.solid('c6g', 'Signature', 250, 104, 'mint', { d: 74, fs: 32, r: 22, sub: 'fits only this body' }), { on: 0 }, 'c6', [2600, '50% 34%']);
    s += w.card(96, 116, 400, ['A sign-in service', 'A separate program with one job'], { on: 1, off: 3, now: ['1@service', '2@service'], wait: '@service' }) + w.card(660, 116, 524, ['The browser sends the token', 'With each request'], { on: 2, off: 3, now: ['2@browser'], wait: '@browser' }) + part(k.arrow('M510,176 H636', [650, 176], NAVY), { on: 2, off: 3, wait: '@sends', cls: 'draw keep' }) + part(label(578, 142, 'Token'), { on: 2, off: 3, now: ['2@token'], wait: '@token' });
    s += w.ide(96, 340, 1088, 230, 'the body of a token', { on: 4, now: [], wait: 0 }) + [['"iss": "https://id.test.local"', 'Who made it?', '@made'], ['"sub": "alice-7f3a"', 'For which person?', '@person'], ['"aud": "billpay-helper"', 'For which app?', '@app'], ['"exp": 1798200600', 'Until when?', '@until']].map(function (q, i) { return w.src(108, 416 + i * 40, 1064, i + 1, Q(q[0].split(': ')[0]) + ': ' + (i === 3 ? '1798200600' : Q(q[0].split(': ')[1])), { on: 4, now: ['4' + q[2]], wait: q[2] }) + part('<text x="760" y="' + (424 + i * 40) + '" style="font-size:23px;fill:#C7D3EA">' + q[1] + '</text>', { on: 4, now: [], wait: q[2], cls: 'code dark' }); }).join('') + w.note(96, 602, 'Real token of our test service', { on: 4, wait: '@made' });
    tr.c6s = { 0: AT({ x: 640, y: 312, z: -110 }) }; tr.c6h = { 0: H0, 3: function () { return v.drop(P3[0], L(3, '@header', 0), 640, 230); } }; tr.c6b = { 0: H0, 3: function () { return v.drop(P3[1], L(3, '@body', 0), 640, 230); } }; tr.c6g = { 0: H0, 5: function () { return v.drop(P3[2], L(5, '@signature', 0), 640, 230); } };
    return { s: s, go: D.play(tr, 5) };
  };

  // step 7: a changed body does not fit the signature
  S[7] = function () {
    var s = '', tr = {}, P1 = TP(330), P2 = TP(730), P2F = TP(790);
    s += v.scene(v.shade('f7s', 900, 46, .13) + v.solid('f7a', 'Body: Bob', 330, 104, 'sky', { d: 74, fs: 34, r: 22, sub: '"sub": "bob-91c2"' }) + v.solid('f7x', 'Body: Alice', 330, 104, 'clay', { d: 74, fs: 34, r: 22, sub: '"sub": "alice-7f3a"' }) + v.solid('f7g', 'Signature', 290, 104, 'mint', { d: 74, fs: 34, r: 22, sub: 'made for “Bob”' }), { on: 0 }, 'f7', [2600, '44% 34%']);
    s += bob(1070, 250, 1.6, { on: 0, now: ['3@bob', '3@he'] });
    s += w.card(96, 384, 530, ['The first try of Zoe', 'Open the body, read the name'], { on: 1, now: ['1@first', '1@reads'], wait: '@first' }) + w.card(654, 384, 530, ['Anybody can write text', 'The body is only text'], { on: 2, now: ['2@text', '2@anybody'], wait: '@text' }) + w.card(96, 498, 530, ['It believes the body', 'And it pays'], { on: 4, now: ['4@believes', '4@pays'], wait: '@believes' }, RED) + w.card(654, 498, 530, ['With a check: bad signature', 'The body and the signature do not fit'], { on: 5, now: ['5@signature', '5@code'], wait: '@signature' }, GREEN);
    tr.f7s = { 0: AT({ x: 560, y: 312, z: -110 }) }; tr.f7a = { 0: H0, 1: function () { return v.slide(P1, L(1, '@body', 0) - 300, 640, -240); }, 3: function () { return D.gone(P1, L(3, '@alice', 0)); } }; tr.f7x = { 0: H0, 3: function () { return D.come(P1, L(3, '@alice', 0)); }, 4: function () { return HOP(P1, L(4, '@believes', 0)); } };
    tr.f7g = { 0: H0, 1: function () { return v.slide(P2, L(1, '@body', 0), 640, 240); }, 5: function () { var a = L(5, '@signature', 0); return [[0, P2], [a, P2, v.OUT], [a + 300, A(P2F, { rz: 5, z: 40 }), v.IO], [a + 600, P2F]]; } };
    return { s: s, go: D.play(tr, 5) };
  };

  // step 19: five checks
  S[19] = function () {
    k.dir = 'bill-app'; var s = '', X = 96, W = 1088, R = [[K('if') + ' header[' + Q('"alg"') + '] != ' + Q('"HS256"') + ':', 2, '@method', ['2@method'], 'the method'], [K('if') + ' ' + K('not') + ' same(signature, want):', 2, '@never', ['2@signature'], 'the signature'], [K('if') + ' claims[' + Q('"iss"') + '] != ISSUER:', 3, '@service', ['3@service'], 'the service'], [K('if') + ' claims[' + Q('"aud"') + '] != AUDIENCE:', 3, '@app', ['3@app'], 'the app'], [K('if') + ' now > claims[' + Q('"exp"') + '] + 30:', 4, '@end', ['4@end', '4@thirty'], 'the end time']];
    s += w.ide(X, 106, W, 262, 'identity.py, verify()', { on: 1, now: ['1@function'], wait: '@function' }, 'shortened') + R.map(function (q, i) { return w.src(X + 12, 182 + i * 40, W - 24, i + 1, q[0], { on: q[1], now: q[3], wait: q[2] }) + part('<text x="800" y="' + (190 + i * 40) + '" style="font-size:23px;fill:#C7D3EA">' + (i + 1) + '  ' + q[4] + '</text>', { on: q[1], now: [], wait: q[2], cls: 'code dark' }); }).join('');
    s += w.card(X, 396, 490, ['One check fails: stop', 'No payment changes'], { on: 5, now: ['5@fails', '5@stops'], wait: '@fails' }, RED) + w.term(X, 508, W, 128, 'Terminal', { on: 6, now: ['6@seven'], wait: 0 }) + w.typ('ty19', X + 12, 574, W - 24, '$ uv run pytest tests/test_protected.py -k bad_identity', { on: 6, wait: 0 }, 60, 42) + w.cmd(X + 12, 612, W - 24, '7 passed', { on: 6, now: ['6@refused'], wait: '@refused' }) + w.note(1184, 484, 'Real test run', { on: 6, wait: '@refused' }, 'end');
    return k.typed({ s: s }, 6);
  };

  // step 20: from a token to a user
  S[20] = function () {
    k.dir = 'bill-app'; var s = '', X = 96, W = 1088, y = function (i) { return 206 + i * 48; };
    s += part('<rect class="sheet" x="' + X + '" y="106" width="760" height="168" rx="14"/>' + text(X + 24, 144, 'Service', { c: 'k' }) + text(X + 330, 144, 'Person there', { c: 'k' }) + text(X + 570, 144, 'User of the app', { c: 'k' }) + '<path d="M' + (X + 20) + ',160 H' + (X + 740) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 2, wait: '@table' }));
    s += [['id.test.local', 'alice-7f3a', 'u-100'], ['id.test.local', 'bob-91c2', 'u-101']].map(function (q, i) { return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y(i) - 31) + '" width="740" height="44" rx="9"/>' + k.mono(X + 24, y(i), q[0]) + k.mono(X + 330, y(i), q[1]) + k.mono(X + 570, y(i), q[2]), KP({ on: 2, now: i ? ['6@table'] : ['2@user'], wait: L(2, '@person', 0) + i * 260 })); }).join('');
    // two numbers for one person, until the table joins them
    s += w.card(X, 116, 340, ['The sign-in service', 'This person is alice-7f3a'], { on: 1, off: '2@table', now: ['1@service'], wait: '@service' }) + w.card(X + 380, 116, 340, ['The app', 'This user is u-100'], { on: 1, off: '2@table', now: ['1@numbers'], wait: '@app' });
    s += w.card(884, 116, 300, ['A person there', 'A user number here'], { on: 1, now: ['1@person', '1@numbers'], wait: '@person' }) + tagL(890, 252, 'No email address', { on: 3, now: ['3@email', '3@address'], wait: '@email' });
    s += w.term(X, 302, 530, 188, 'Request of Bob', { on: 4, now: ['4@bob'], wait: '@bob' }) + w.cmd(X + 12, 374, 506, '$ curl helper.test/approve \\', { on: 4, now: ['4@tries'], wait: '@tries' }) + w.cmd(X + 12, 416, 506, '  -H "Authorization: Bearer $BOB" \\', { on: 4, now: ['4@token'], wait: '@token' }) + w.cmd(X + 12, 458, 506, '  --json \'{"user_id": "u-100"}\'', { on: 4, now: ['4@number'], wait: '@number' });
    s += w.note(X, 524, 'An example request, shortened', { on: 4, off: 6, wait: '@bob' }) + w.card(654, 302, 530, ['The first try reads u-100', 'It pays with the money of Alice'], { on: 5, now: ['5@reads', '5@pays'], wait: '@reads' }, RED) + w.card(654, 410, 530, ['The new code reads the token', 'bob-91c2 is u-101'], { on: 6, now: ['6@never', '6@token'], wait: '@new' }, GREEN) + tag(640, 540, 'The user comes from the token and the table, never from the request', { on: 6, now: ['6@only', '6@table'], wait: '@asks' });
    return { s: s };
  };
})();
