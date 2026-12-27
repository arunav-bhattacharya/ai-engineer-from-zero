/* Steps 2 to 8: the change on GitHub, the webhook, the front desk (one time), the names, the signature, the list of projects, the same message two times.
   The diff is the real one of w09/review_cases.py (skips-first). The signature text: the example of the GitHub Docs is on the page. */
(function () {
  var k = KIT, S = k.S, t = k.g, z = k.z, L = k.when, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd, CN = ['#F1F3F7', '#C3CAD8'], CB = CN, CG = ['#EAF1E8', GREEN];
  var R = { x: 342, y: 392, f: 1.4 }, H = 33 * R.f, M = { x: 1010, y: 254, f: 1 };
  z.slip = function (x, y, w, a, b, o, c) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="112" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="98" rx="9" fill="' + (c || CB)[0] + '" stroke="' + (c || CB)[1] + '" stroke-width="1.8"/><text x="' + (x + w / 2) + '" y="' + (y + 46) + '" text-anchor="middle" style="font-size:30px;font-weight:650;fill:#1F2A44">' + a + '</text>' + text(x + w / 2, y + 78, b, { a: 'middle' }), KP(o)); };
  var lab = function (now, test) {
    var c = z.at(R, 6, -8), q = z.at(R, 14, -8), d = z.at(R, 2, 18);
    return part(k.under(R.x, R.y, 104, 66, R.f) + draw('LabFront', R.x, R.y, R.f), KP({ on: 0, now: now.room })) + part(k.halo(d[0], d[1], 44, 22) + draw('Figure', d[0], d[1], R.f, { who: 'work', nr: 3, top: '#36425C', topD: '#2A3550', hair: '#8C9099', pants: '#2F3A52', pantsD: '#262F45', glasses: 1, coat: 1 }), { on: 0, now: now.leo }) + part(k.halo(c[0], c[1], 74, 38) + draw('ShopCounter', c[0], c[1], R.f), KP({ on: 0 })) + part(draw('LabBook', q[0], q[1] - H, R.f), KP({ on: 0 })) +
      part(k.under(M.x, M.y, 72, 48, M.f) + draw('Lab', M.x, M.y, M.f), KP({ on: 0, now: test }));
  };

  // step 2: the real change
  S[2] = function () {
    var X = 96, s = t.paper(X, 106, 720, 398, 'acme / billpay: change 7', NAVY, { on: 1, now: ['1@github'], wait: '@change' });
    s += part(k.icon('github', 782, 135), { on: 1, now: [], wait: '@change' }) + k.work.who('Olivia', 1014, 450, 1.2, { on: 0, now: ['1@olivia', '5@person'] });
    [['  def total(bills):', 1, 0, ''], ['      s = 0', 1, 0, ''], ['-     for b in bills:', 2, '@old', 'r'], ['-         s += b.cents', 2, '@old+200', 'r'], ['+     for i in range(1, len(bills)):', 2, '@new', 'g'], ['+         s += bills[i].cents', 2, '@new+200', 'g'], ['      return s', 1, 0, '']].forEach(function (q, i) {
      var y = 192 + i * 43, f = q[3] === 'r' ? '#FBE9E5' : q[3] === 'g' ? '#E6F4EA' : '#fff'; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 4) + '" width="696" height="44" rx="6"/><rect x="' + (X + 14) + '" y="' + y + '" width="692" height="39" fill="' + f + '"/>' + k.mono(X + 28, y + 27, q[0].replace(/ /g, '\u00a0')), KP({ on: q[1], now: i === 4 ? ['3@zero', '3@adds'] : [], wait: q[2] || '@change' })); });
    s += t.duo(844, 106, 340, 'Bill number 0', 'Never in the total', { on: 3, now: ['3@zero'], wait: '@python' }, RED, t.BAD, { on: 3, wait: '@never' }) + t.duo(844, 222, 340, 'No error', 'The code runs', { on: 4, now: ['4@runs', '4@error'], wait: '@runs' }, '#8DA3C4', 0, { on: 4, wait: '@runs' });
    s += t.duo(X, 524, 532, 'The agent writes what it finds', 'For each change like this one', { on: 5, now: ['5@agent'], wait: '@agent' }, '#84749B', 0, { on: 5, wait: '@write' }) + t.duo(652, 524, 532, 'A person decides', 'Olivia looks at the line', { on: 5, now: ['5@person'], wait: '@person' }, '#7FA487', 0, { on: 5, wait: '@decides' });
    return { s: s, dy: -4 };
  };

  // step 3: GitHub, the hook, the work
  S[3] = function () {
    var T = { rx: -11 }, F = { d: 56, r: 20, fs: 28 }, at = function (x, y) { return Object.assign({ x: x, y: y || 190, z: 0 }, T); }, s = '';
    var d = k.d3({ id: 'k3', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'a', t: 'GitHub', sub: 'A new change', w: 300, h: 116, c: 'slate', f: F, at: at(246), up: 130, path: [[1, 'drop', 200], [2, 'hop', L(2, '@github', 0)]] },
      { k: 'b', t: 'The hook', sub: 'A web address', w: 300, h: 116, c: 'sky', f: F, at: at(640), up: 130, path: [[1, 'drop', L(1, '@web', 0)], [3, 'hop', L(3, '@hook', 0)], [5, 'hop', L(5, '@checks', 0)]] },
      { k: 'c', t: 'The review', sub: 'With a slow model', w: 300, h: 116, c: 'violet', f: F, at: at(1034), up: 130, path: [[4, 'drop', L(4, '@model', 0)], [5, 'hop', L(5, '@starts', 0)]] }] });
    s += d.s + t.ar('M406,176 H468', [480, 176], { on: 2, now: ['2@message'], wait: '@sends' }) + t.ar('M476,212 H414', [402, 212], { on: 5, now: ['5@replies'], wait: '@replies' }, GREEN, { a: 180 }) + t.ar('M800,190 H862', [874, 190], { on: 5, wait: '@starts' });
    s += t.duo(96, 306, 532, 'Webhook', 'A message from GitHub for each change', { on: 2, now: ['2@webhook'], wait: '@sends' }, NAVY, 0, { on: 2, wait: '@message' }) + t.duo(652, 306, 532, 'Hook', 'The small program that gets it', { on: 3, now: ['3@hook'], wait: '@small' }, '#8DA3C4', 0, { on: 3, wait: '@behind' });
    s += t.duo(96, 414, 532, 'GitHub waits 10 seconds', 'A model often needs more', { on: 3, now: ['3@ten', '4@more'], wait: '@waits' }, RED, 0, { on: 4, wait: '@more' }) + t.duo(652, 414, 532, 'Check, start, reply', 'The hook does not ask the model', { on: 5, now: ['5@checks'], wait: '@not' }, '#7FA487', t.G, { on: 5, wait: '@not' });
    return { s: s, dy: 14, go: d.go };
  };

  // step 4: the front desk, one time
  S[4] = function () {
    var s = lab({ room: ['1@laboratory'], leo: ['2@man', '3@he'] }, ['4@room', '4@test']), g = z.at(R, 70, -12), u = z.at(R, -14, -8), V = 'cubic-bezier(.3,.1,.3,1)', tb = [1064, 236], hand = [g[0] - 24, g[1] - 62], T0 = [u[0], u[1] - H], from = [hand[0] - T0[0], hand[1] - T0[1]], room = [tb[0] - T0[0], tb[1] - T0[1]], out = [64, 32];
    var ol = function (id, o, f) { return part('<g id="' + id + '">' + k.halo(g[0], g[1], 43, 21) + draw('Figure', g[0], g[1], R.f, Object.assign({}, k.CAST.Olivia, { flip: 1 }, f)) + '</g>', KP(o)); }, tube = function (id, o) { return part('<g id="' + id + '">' + draw('SampleTube', T0[0], T0[1], R.f * 1.2) + '</g>', KP(o)); };
    // Olivia brings the sample, she goes with her receipt, and one day she comes again with the same sample
    s += ol('ol1', { on: 0, off: 4, now: ['1@olivia', '2@she', '3@she'] }) + ol('ol2', { on: 5, wait: '@day' }, { pose: 'type' }) + tube('tb1', { on: 2, wait: '@brings' }) + tube('tb2', { on: 5, now: [], wait: '@day' });
    s += part(label(520, 580, 'Olivia', [430, 446], { from: [510, 560] }), { on: 0, off: 4, now: ['1@olivia', '2@she'] }) + part(label(520, 580, 'Olivia', [430, 446], { from: [510, 560] }), { on: 5, now: [], wait: L(5, '@day', 0) + 900 }) + part(label(470, 150, 'Who are you?', [376, 246], { from: [446, 168] }), { on: 2, off: 3, now: ['2@asks'], wait: '@asks' });
    s += part(label(300, 612, 'The front desk'), { on: 0, now: ['1@desk'] }) + part(label(1010, 356, 'Another room'), { on: 4, now: ['4@room'], wait: '@room' });
    s += t.paper(640, 392, 262, 210, 'The book', NAVY, { on: 3, now: ['3@book', '5@book'], wait: '@book' }) + part('<rect class="hl" x="652" y="482" width="238" height="42" rx="8"/>' + text(670, 511, 'Sample 58', B), KP({ on: 3, now: ['3@number', '5@number'], wait: '@book' })) + t.txt(670, 566, 'In test', { on: 4, now: ['4@test'], wait: '@test' });
    s += t.duo(926, 392, 258, 'Receipt: 58', 'She can go', { on: 3, now: ['3@receipt'], wait: '@receipt' }, '#7FA487', 0, { on: 3, wait: '@go' }) + t.duo(926, 502, 258, '58 again', 'Not tested again', { on: 5, now: ['5@again'], wait: '@second' }, RED, 0, { on: 5, wait: '@nobody' });
    var S1 = function (id, p, o) { k.fly(id, false, [[0, p, o === undefined ? 1 : o]]); }, D0 = [0, 0], away = [from[0] + out[0], from[1] + out[1]];
    return { s: s, dy: -4, go: { 0: function () { S1('ol1', D0); }, 1: function () { S1('ol1', D0); },
      2: function (mv) { S1('ol1', D0); var a = L(2, '@sample', 0) + 300; k.fly('tb1', mv, [[0, from, 1], [a, from, 1, V], [a + 700, D0, 1]]); },
      3: function (mv) { S1('tb1', D0); var a = L(3, '@go', 0); k.fly('ol1', mv, [[0, D0, 1], [a, D0, 1, V], [a + 900, out, 0]]); },
      4: function (mv) { S1('ol1', out, 0); var a = L(4, '@test', 0); k.fly('tb1', mv, [[0, D0, 1], [a, D0, 1, V], [a + 1000, room, 1]]); },
      5: function (mv) { S1('tb1', room); var a = L(5, '@day', 0) + 100; k.fly('ol2', mv, [[0, out, 0], [a, out, 0, V], [a + 900, D0, 1]]); k.fly('tb2', mv, [[0, away, 0], [a, away, 0, V], [a + 900, from, 1]]); } } };
  };

  // step 5: the parts get their real names
  S[5] = function () {
    var X = 96, CC = [X + 30, X + 390, X + 700], s = '';
    s += t.grid(X, 110, 1088, 54, 92, CC, [['At the laboratory', { on: 0 }], ['In your system', { on: 1, wait: '@hook' }], ['What it does', { on: 1, wait: '@small' }]], [
      [['The front desk', { on: 1, now: ['1@desk'], wait: '@desk' }], ['The hook', { on: 1, now: ['1@hook'], wait: '@hook' }, B, 280], ['Checks, starts, replies', { on: 1, now: ['1@reply'], wait: '@reply' }]],
      [['Number of the sample', { on: 2, now: ['2@number'], wait: '@number' }], ['ID of the review', { on: 2, now: ['2@id'], wait: '@id' }, B, 280], ['One for each commit', { on: 2, wait: '@review' }]],
      [['The book', { on: 3, now: ['3@book'], wait: '@book' }], ['Temporal', { on: 3, now: ['3@temporal'], wait: '@temporal' }, B, 280], ['Keeps each finished step', { on: 3, now: ['3@step'], wait: '@keeps' }]],
      [['The other room', { on: 4, now: ['4@room'], wait: '@other' }], ['The worker', { on: 4, now: ['4@worker'], wait: '@worker' }, B, 280], ['Asks the model', { on: 4, now: ['4@model'], wait: '@asks' }]]], { on: 0 });
    return { s: s, dy: 26 };
  };

  // step 6: text and secret make a signature
  S[6] = function () {
    var T = { rx: -11 }, F = { d: 42, r: 18, fs: 26 }, at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, T); }, s = '';
    var d = k.d3({ id: 'k6', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'a', t: 'GitHub', sub: 'Text + secret', w: 270, h: 92, c: 'sky', f: F, at: at(231, 170), up: 120, path: [[2, 'drop', L(2, '@github', 0)], [3, 'hop', L(3, '@makes', 0)]] },
      { k: 'b', t: 'sha256=757107ea…', w: 330, h: 62, c: 'mint', f: { d: 30, r: 16, fs: 25 }, at: at(610, 170), up: 120, path: [[3, 'drop', L(3, '@signature', 0)], [4, 'hop', L(4, '@compares', 0)]] },
      { k: 'c', t: 'The hook', sub: 'Text + secret', w: 270, h: 92, c: 'sky', f: F, at: at(1049, 170), up: 120, path: [[2, 'drop', L(2, '@hook', 0)], [4, 'hop', L(4, '@hook', 0)]] },
      { k: 'e', t: 'A stranger', sub: 'No secret', w: 270, h: 92, c: 'clay', f: F, at: at(231, 316), up: 120, path: [[1, 'drop', L(1, '@stranger', 0)]] },
      { k: 'g', t: 'sha256=319468fd…', w: 330, h: 62, c: 'clay', f: { d: 30, r: 16, fs: 25 }, at: at(610, 316), up: 120, path: [[5, 'drop', L(5, '@signature', 0)]] }] });
    s += d.s + t.ar('M376,170 H424', [436, 170], { on: 3, wait: '@signature' }) + t.ar('M784,170 H892', [904, 170], { on: 3, wait: '@exact' }) + t.ar('M376,316 H424', [436, 316], { on: 5, wait: '@signature' }) + part(label(950, 316, '403: refused'), { on: 6, now: ['6@refuses'], wait: '@refuses' });
    s += t.duo(96, 414, 532, 'The same text, the same secret', 'The same signature', { on: 4, now: ['4@again', '4@compares'], wait: '@again' }, '#7FA487', t.G, { on: 4, wait: '@compares' }) + t.duo(652, 414, 532, 'One other character', 'A completely different signature', { on: 5, now: ['5@character', '5@different'], wait: '@character' }, RED, t.BAD, { on: 5, wait: '@different' });
    s += t.note(1184, 546, 'The example text of the GitHub Docs: one character changed', { on: 5, wait: '@signature' }, 'end');
    return { s: s, dy: 22, go: d.go };
  };

  // step 7: three fields, and a list of our own
  S[7] = function () {
    var X = 96, s = t.duo(X, 106, 532, 'A good signature: who', 'GitHub sent it', { on: 1, now: ['1@who'], wait: '@signature' }, '#7FA487', t.G, { on: 1, wait: '@sent' }) + t.duo(652, 106, 532, 'It does not say: safe', 'The content can still be wrong', { on: 1, now: ['1@safe'], wait: '@not' }, RED, 0, { on: 1, wait: '@content' });
    s += t.ide(X, 214, 1088, 260, 'review_hook.py', { on: 2, now: [], wait: 0 });
    [['REPOS = {' + C.s('"acme/billpay"') + ': …}', 3, '@list', ['3@list']], ['SHA = re.compile(' + C.s('r"[0-9a-f]{40}"') + ')', 4, '@forty', ['4@forty']], ['', 0, 0, []], [C.k('if') + ' request[' + C.s('"repo"') + '] ' + C.k('not in') + ' REPOS: ' + C.k('raise') + ' ValueError', 3, '@nothing', ['3@nothing']], [C.k('if not') + ' SHA.fullmatch(request[' + C.s('"head"') + ']): ' + C.k('raise') + ' ValueError', 4, '@commit', ['4@commit']]].forEach(function (q, i) { if (q[1]) s += t.src(X + 12, 300 + i * 38, 1064, i, q[0], { on: q[1], now: q[3], wait: q[2] }); });
    s += t.duo(X, 486, 532, 'The message names two things', 'A project, and a commit', { on: 2, now: ['2@project', '2@commit'], wait: '@names' }, '#8DA3C4', 0, { on: 2, wait: '@commit' }) + t.duo(652, 486, 532, 'Never from outside', 'A folder, or a part of a command', { on: 5, now: ['5@outside', '5@never'], wait: '@outside' }, NAVY, 0, { on: 5, wait: '@folder' });
    s += t.note(1184, 614, 'The two checks, shortened', { on: 3, wait: '@list' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 8: two equal messages
  S[8] = function () {
    var T = { rx: -11 }, F = { d: 42, r: 18, fs: 26 }, at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, T); }, s = '';
    var d = k.d3({ id: 'k8', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'a', t: 'Message', sub: 'Correct', w: 230, h: 88, c: 'blue', f: F, at: at(211, 166), path: [[0]] },
      { k: 'b', t: 'Message, again', sub: 'Correct too', w: 230, h: 88, c: 'blue', f: F, at: at(211, 282), up: 130, path: [[1, 'drop', L(1, '@same', 0)], [2, 'hop', L(2, '@correct', 0)]] },
      { k: 'i', t: 'billpay - 7 - 4f6d6c22', w: 400, h: 88, c: 'sky', f: F, at: at(620, 224), up: 130, path: [[3, 'drop', L(3, '@id', 0)], [4, 'hop', L(4, '@same', 0)]] },
      { k: 'c', t: 'Temporal', sub: 'One review', w: 250, h: 88, c: 'mint', f: F, at: at(1059, 224), up: 130, path: [[3, 'drop', L(3, '@commit', 0)], [4, 'hop', L(4, '@knows', 0)]] }] });
    // the colleague and the button on GitHub that sends the message again
    s += k.work.who('Kate', 470, 262, 1.25, { on: 0, off: 3, now: ['1@colleague'] }, {}, 'Colleague') + part('<rect class="hl" x="573" y="173" width="224" height="66" rx="14"/><rect x="580" y="180" width="210" height="52" rx="9" fill="#2F66C4"/>' + text(685, 214, 'Send again', { a: 'middle', s: 'font-weight:650;fill:#fff' }), KP({ on: 0, off: 3, now: ['1@button'] })) + part(text(685, 264, 'A button on GitHub', { a: 'middle', c: 'k' }), KP({ on: 0, off: 3 }));
    s += d.s + t.ar('M334,166 C370,166 370,212 396,214', [408, 215], { on: 3, wait: '@makes' }, NAVY, { a: 6 }) + t.ar('M334,282 C370,282 370,236 396,234', [408, 233], { on: 3, wait: '@makes' }, NAVY, { a: -6 }) + t.ar('M828,224 H912', [924, 224], { on: 3, wait: '@commit' });
    [['First message', 'Starts one review', '202', 0, 0, 0], ['The same commit again', 'Starts nothing', '200', 4, '@same', t.G], ['Temporal does not answer', 'Reply with an error', '503', 5, '@temporal', t.BAD]].forEach(function (q, i) { s += t.row(96, 396 + i * 56, 1088, q[0] + ': ' + q[1].toLowerCase(), q[2], { on: q[3] || 3, now: i ? [q[3] + (i === 1 ? '@nothing' : '@error')] : [], wait: q[4] || '@makes' }, q[5]); });
    s += part(label(640, 566, 'Never say yes for work that is lost'), { on: 6, now: ['6@yes'], wait: '@yes' });
    return { s: s, dy: 14, go: d.go };
  };
})();
