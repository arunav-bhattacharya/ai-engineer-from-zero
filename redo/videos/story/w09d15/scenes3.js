/* Steps 6 to 8 (why a signature needs the text and the secret, by hand, and for real), 13 (the full path) and 15 (how many reports are real).
   Numbers: labs/w09/review_steps.py. The two long codes: signature() of labs/w09/review_hook.py with the example of the GitHub Docs, "Hello, World!" and "Hello, World?". */
(function () {
  var k = KIT, S = k.S, t = k.g, L = k.when, n = k.nums, C = n.C, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, bold = 'font-weight:650', B = { s: bold }, X = 96, W = 1088;
  var TXT = '#4B7BD0', SEC = '#A9803F', SIG = '#8A76A8', A = function (on, wait, now, off) { return { on: on, wait: wait || 0, now: now || [], off: off }; };
  function sheet(x, y, w, h, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); }
  function chip(x, y, w, s, c, o, key) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 28) + '" width="' + (w + 12) + '" height="56" rx="13"/><rect x="' + x + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="10" fill="' + c + '"/>' + (key ? k.known('key', x + 26, y, 28) + text(x + 48, y + 8.4, s, { s: bold + ';fill:#fff' }) : text(x + w / 2, y + 8.4, s, { a: 'middle', s: bold + ';fill:#fff' })), KP(o)); }
  function big(x, y, s, o) { return part(text(x, y + 9.4, s, { a: 'middle', s: bold + ';font-size:27px' }), KP(o)); }
  function open(x, y, w, o) { return part('<rect class="own" x="' + x + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + w / 2, y + 8.4, '?', { a: 'middle', s: bold }), KP(o)); }
  var ar = function (x0, x1, y, o) { return t.ar('M' + x0 + ',' + y + ' H' + (x1 - 12), [x1, y], o); };

  // step 6: two tries that fail, and the one that works
  S[6] = function () {
    var T = { rx: -11 }, F = { d: 42, r: 18, fs: 26 }, at = function (x) { return Object.assign({ x: x, y: 142, z: 0 }, T); }, s = '', Y = [312, 432, 552];
    var d = k.d3({ id: 'k6', g: 0, cam: [2500, '50% 24%'], items: [
      { k: 'c', t: k.sg('webhook', 'The hook'), sub: 'A public address', w: 270, h: 88, c: 'sky', f: F, at: at(640), up: 40, path: [[0], [1, 'hop', L(1, '@hook', 0)]] },
      { k: 'e', t: k.sg('person', 'A stranger'), sub: 'Sends a message too', w: 270, h: 88, c: 'clay', f: F, at: at(1049), up: 40, path: [[1, 'drop', L(1, '@stranger', 0)]] },
      { k: 'a', t: k.sg('github', 'GitHub'), sub: 'Sends the messages', w: 270, h: 88, c: 'slate', f: F, at: at(231), up: 40, path: [[0], [2, 'hop', L(2, '@github', 0)]] }] });
    s += d.s + ar(376, 492, 142, A(0)) + t.ar('M904,142 H800', [788, 142], A(1, '@send'), '#C07F6E', { a: 180 });
    s += part('<rect class="sheet" x="96" y="310" width="1088" height="130" rx="12"/>' + text(120, 354, 'A message arrives', B) + text(120, 402, 'The text: change 7 is new'), KP(A(0, 0, [], 3))) + part(text(700, 402, 'Who sent it?', B), KP(A(1, '@stranger', [], 3))) + open(860, 394, 70, A(1, '@stranger', [], 3));
    s += [[231, '@github'], [640, '@hook']].map(function (q) { return chip(q[0] - 66, 218, 132, 'secret', SEC, A(2, q[1], ['2@secret']), 1); }).join('');
    s += t.duo(X, 500, W, 'What we want', 'GitHub proves that it knows the secret, and nobody can copy the proof', A(3, '@prove', [], 5), NAVY, 0, A(3, '@prove', [], 5));
    // one row for each idea: what goes with the message, and what happens then
    [['First try', 'Send the secret', 3, '@first'], ['Second try', 'A code from the text', 5, '@second'], ['Both together', 'A code from text and secret', 7, '@both']].forEach(function (q, i) { var y = Y[i], o = q[2]; s += sheet(X, y - 52, W, 104, A(o, 0)) + part(text(120, y - 6, q[0], B) + text(120, y + 28, q[1], { c: 'k' }), KP(A(o, 0))); });
    s += chip(452, Y[0], 90, 'text', TXT, A(3, '@sends')) + part(text(566, Y[0] + 9, '+', { a: 'middle', s: bold }), KP(A(3, '@secret#2'))) + chip(590, Y[0], 132, 'secret', SEC, A(3, '@secret#2', ['4@sees', '4@copy']), 1) + part(text(1128, Y[0] + 8, 'A log shows it, and it is copied', { a: 'end', s: bold }), KP(A(4, '@log')));
    s += chip(452, Y[1], 90, 'text', TXT, A(5, '@text', ['6@text'])) + ar(552, 612, Y[1], A(5, '@code')) + chip(620, Y[1], 102, 'code', SIG, A(5, '@code', ['6@code'])) + part(text(1128, Y[1] + 8, 'A stranger makes the same code', { a: 'end', s: bold }), KP(A(6, '@calculate')));
    s += chip(452, Y[2], 90, 'text', TXT, A(7, '@text')) + part(text(558, Y[2] + 9, '+', { a: 'middle', s: bold }), KP(A(7, '@secret'))) + chip(574, Y[2], 132, 'secret', SEC, A(7, '@secret'), 1) + ar(714, 766, Y[2], A(7, L(7, '@secret') + 300)) + chip(774, Y[2], 102, 'code', SIG, A(7, L(7, '@secret') + 300)) + part(text(1128, Y[2] + 8, 'No secret in it', { a: 'end', s: bold }), KP(A(7, '@never')));
    return { s: s, dy: 8, go: d.go };
  };

  // the table of steps 7 and 8: who calculates, secret, text, signature, and the signature that the message brings
  function row(y, sign, a, b, o) { return sheet(X, y - 55, W, 110, o) + part(k.sgn(sign, 142, y, 46) + text(182, y - 6, a, B) + text(182, y + 28, b, { c: 'k' }), KP(o)); }
  var Y7 = [220, 350, 480];

  // step 7: 7 x 12 = 84, signature 4. Then 7 x 13 = 91, signature 1
  S[7] = function () {
    var s = '', H = [['Secret', 418], ['Text', 540], ['Multiply', 664], ['Signature', 836], ['In the message', 1070]], P = function (a, b) { return a + '<tspan fill="#7A5FA8">' + b + '</tspan>'; };
    s += H.map(function (h, i) { return part(text(h[1], 142, h[0], { a: 'middle', s: bold }), KP(A([1, 1, 2, 3, 3][i], ['@secret', '@text', '@multiply', '@signature', '@sends'][i]))); }).join('');
    var calc = function (y, a, b, r, q) { return chip(378, y, 80, '7', SEC, q[0]) + big(480, y, '×', q[1]) + chip(500, y, 80, a, TXT, q[2]) + big(602, y, '=', q[3]) + big(664, y, P(b, r), q[3]) + ar(700, 786, y, q[4]) + chip(796, y, 80, r, SIG, q[4]); };
    s += row(Y7[0], 'github', 'GitHub', 'Makes the code', A(1, 0)) + calc(Y7[0], '12', '8', '4', [A(1, '@seven', ['1@seven']), A(2, '@multiply'), A(1, '@twelve', ['1@twelve']), A(2, '@eighty'), A(2, '@last', ['2@four', '3@signature'])]) + part(text(743, Y7[0] - 31, 'last digit', { a: 'middle', c: 'k' }), KP(A(2, '@last')));
    s += chip(1030, Y7[0], 80, '4', SIG, A(3, '@sends', ['3@sends']));
    s += t.duo(X, 336, 532, 'The secret 7', 'Only GitHub and the hook know it', A(1, '@seven', [], 4), SEC, 0, A(1, '@seven', [], 4)) + t.duo(652, 336, 532, 'The text 12', 'It is in the message: everybody can read it', A(1, '@twelve', [], 4), TXT, 0, A(1, '@twelve', [], 4));
    s += row(Y7[1], 'webhook', 'The hook', 'Does the same', A(4, 0)) + calc(Y7[1], '12', '8', '4', [A(4, '@seven', ['4@seven']), A(4, '@calculates'), A(4, '@seven'), A(4, '@calculates'), A(4, '@four', ['4@four'])]) + chip(1030, Y7[1], 80, '4', SIG, A(4, '@four', ['4@four'])) + part(label(1020, Y7[1] + 79, 'The same: the text is good'), A(4, '@so', ['4@good']));
    s += row(Y7[2] + 26, 'webhook', 'The hook', 'A new text', A(5, 0)) + chip(500, Y7[2] + 26, 80, '13', TXT, A(5, '@thirteen', ['5@thirteen'])) + chip(1030, Y7[2] + 26, 80, '4', SIG, A(5, '@four', ['5@four', '6@four'])) + open(796, Y7[2] + 26, 80, { on: 5, off: '6@one', wait: '@what' });
    var y = Y7[2] + 26; s += chip(378, y, 80, '7', SEC, A(6, 0)) + big(480, y, '×', A(6, 0)) + big(602, y, '=', A(6, '@ninety')) + big(664, y, P('9', '1'), A(6, '@ninety')) + ar(700, 786, y, A(6, '@right')) + chip(796, y, 80, '1', SIG, A(6, '@one', ['6@one']));
    s += part(label(1020, y + 79, 'Not the same: refused'), A(6, '@refuses', ['6@refuses'])) + part(label(0, y + 79, 'The stranger has no 7, so no right signature', null, { left: X }), A(7, '@stranger', ['7@stranger']));
    return { s: s, dy: 0 };
  };

  // step 8: the same with a hash
  S[8] = function () {
    var s = '', mono = function (x, y, h, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 28) + '" width="262" height="56" rx="13"/><rect x="' + x + '" y="' + (y - 22) + '" width="250" height="44" rx="10" fill="' + SIG + '"/><text x="' + (x + 125) + '" y="' + (y + 7) + '" text-anchor="middle" class="mono" style="fill:#fff">' + h + '</text>', KP(o)); }, i, g = '';
    // sentence 1: all ten possible last digits
    s += part('<rect class="sheet" x="96" y="140" width="1088" height="220" rx="12"/>' + text(120, 186, 'The small example: which secret makes 4 from the text 12?', B), KP(A(1, 0, [], 2)));
    for (i = 0; i < 10; i++) g += '<rect x="' + (120 + i * 105) + '" y="216" width="94" height="52" rx="10" fill="' + (i % 5 === 2 ? C.clay : '#EEF0F4') + '"/>' + text(167 + i * 105, 251, i, { a: 'middle', s: bold + ';font-size:27px' + (i % 5 === 2 ? ';fill:#fff' : '') }) + text(167 + i * 105, 312, '→ ' + (i * 12 % 10), { a: 'middle', c: 'k' });
    s += part(g, KP(A(1, '@weak', [], 2))) + part(label(640, 404, 'Ten tries, and two fit'), A(1, '@ten', ['1@ten'], 2));
    // sentence 2: a hash goes one way only
    s += sheet(X, 140, W, 220, A(2, 0, [], 3)) + chip(130, 210, 240, 'Hello, World!', TXT, A(2, 0, [], 3)) + chip(130, 290, 240, 'secret', SEC, A(2, 0, [], 3), 1) + t.ar('M380,210 C430,210 430,240 462,242', [474, 243], A(2, '@makes', [], 3), NAVY, { a: 8 }) + t.ar('M380,290 C430,290 430,260 462,258', [474, 257], A(2, '@makes', [], 3), NAVY, { a: -8 });
    s += part('<rect class="hl" x="480" y="194" width="212" height="112" rx="18"/><rect x="486" y="200" width="200" height="100" rx="14" fill="#6B7F9E"/>' + text(586, 260, 'Hash', { a: 'middle', s: bold + ';font-size:30px;fill:#fff' }), KP(A(2, '@hash', ['2@hash'], 3))) + ar(700, 762, 250, A(2, '@long', [], 3)) + mono(772, 250, 'sha256=757107ea…', A(2, '@long', ['2@code'], 3)) + t.ar('M896,376 V420 H250 V388', [250, 376], A(2, '@nobody', [], 3), '#C07F6E', { a: -90, dash: 1 }) + t.no(573, 420, A(2, '@nobody', [], 3)) + part(label(573, 470, 'No way back to the secret'), A(2, '@nobody', ['2@find'], 3));
    // sentences 3 to 6: the same table as before
    s += [['Text', 454], ['Secret', 626], ['Signature', 845]].map(function (h) { return part(text(h[1], 142, h[0], { a: 'middle', s: bold }), KP(A(3, 0))); }).join('');
    [['github', 'GitHub', 'Makes the code', 'Hello, World!', 'sha256=757107ea…', Y7[0], 3, '@secret', '@text', '@signature'], ['webhook', 'The hook', 'Makes it again', 'Hello, World!', 'sha256=757107ea…', Y7[1], 4, 0, 0, '@again'], ['webhook', 'The hook', 'A new text', 'Hello, World?', 'sha256=319468fd…', Y7[2] + 26, 5, 0, 0, '@completely']].forEach(function (q, j) {
      var o = q[6], y = q[5]; s += row(y, q[0], q[1], q[2], A(o, 0)) + chip(366, y, 176, q[3], TXT, A(o, q[8], j === 2 ? ['5@character'] : j ? [] : ['3@text'])) + chip(560, y, 132, 'secret', SEC, A(o, q[7]), 1) + mono(720, y, q[4], A(o, q[9], j === 2 ? [] : [o + q[9]])); });
    s += part(label(845, Y7[1] + 79, 'The same signature'), A(4, '@compares', ['4@compares'])) + part(text(1014, Y7[2] + 34, 'Sent: 757107…', B), KP(A(5, '@completely', [], '6@refuses'))) + part(label(1090, Y7[2] + 26, '403: refused'), A(6, '@refuses', ['6@refuses'])) + part(label(845, Y7[2] + 105, 'No word of it is used'), A(6, '@one', ['6@word'])) + t.note(X, 600, 'The example of the GitHub Docs. The long codes are cut here.', A(3, '@signature'));
    return { s: s, dy: 0 };
  };

  // step 13: the full path. One field for each part of the work, and one message that goes through
  S[13] = function () {
    var T = { rx: -11 }, F = { d: 36, r: 16, fs: 25 }, at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, T); }, s = '', FX = [[96, 340], [456, 340], [816, 368]], Yf = 104, Hf = 408;
    s += FX.map(function (f, i) { var q = [['Start', ['2@github', '3@hook']], ['Keep', ['4@temporal']], ['Work', ['5@worker', '6@model']]][i]; return part('<rect class="hl" x="' + (f[0] - 6) + '" y="' + (Yf - 6) + '" width="' + (f[1] + 12) + '" height="' + (Hf + 12) + '" rx="20"/><rect class="own" x="' + f[0] + '" y="' + Yf + '" width="' + f[1] + '" height="' + Hf + '" rx="16" fill="#F4F7FC" stroke="#D5DFEE" stroke-width="1.6"/>' + text(f[0] + 22, Yf + 36, q[0], B), KP(A(0, 0, q[1]))); }).join('');
    var it = function (key, sg, name, x, y, w, c, i, hop) { return { k: key, t: k.sg(sg, name), w: w, h: 64, c: c, f: F, at: at(x, y), up: 40, path: [[1, 'drop', L(1, '@all', 0) + i * 170, 560]].concat(hop) }; };
    var d = k.d3({ id: 'k13', g: 0, cam: [2500, '50% 38%'], items: [it('a', 'github', 'GitHub', 266, 190, 200, 'slate', 0, [[2, 'hop', L(2, '@github', 0)]]), it('b', 'webhook', 'The hook', 266, 330, 200, 'sky', 1, [[2, 'hop', L(2, '@hook', 0)], [3, 'hop', L(3, '@hook', 0)]]), it('c', 'temporal', 'Temporal', 626, 190, 210, 'mint', 2, [[4, 'hop', L(4, '@temporal', 0)]]), it('w', 'worker', 'Worker', 1000, 190, 200, 'sand', 3, [[5, 'hop', L(5, '@worker', 0)]]), it('g', 'git', 'Git', 904, 330, 140, 'white', 4, [[5, 'hop', L(5, '@git', 0)]]), it('m', 'llm', 'Model', 1086, 330, 160, 'violet', 5, [[6, 'hop', L(6, '@model', 0)]])] });
    s += d.s + t.ar('M250,232 V278', [250, 290], A(2, '@sends'), NAVY, { a: 90 }) + t.ar('M296,290 V244', [296, 232], A(3, '@replies'), GREEN, { a: -90 }) + t.ar('M372,330 C440,330 440,190 500,190', [512, 190], A(3, '@starts')) + t.ar('M738,190 H882', [894, 190], A(5, '@takes')) + t.ar('M962,232 C962,262 912,258 908,280', [906, 291], A(5, '@asks'), NAVY, { a: 100 }) + t.ar('M1040,232 C1040,262 1082,258 1086,280', [1087, 291], A(6, '@reads'), NAVY, { a: 80 });
    var list = function (x, y, q) { return q.map(function (r, i) { return part(k.tick(x, y + i * 38 - 8) + text(x + 24, y + i * 38, r[0]), KP(A(r[1], r[2]))); }).join(''); };
    s += list(138, 408, [['Signature', 2, '@signature'], ['Project', 2, '@project'], ['Commit', 2, '@commit']]) + part(text(478, 270, 'The ID of the job', { c: 'k' }) + text(478, 304, 'billpay - 7 - 4f6d6c22', B), KP(A(3, '@id'))) + part(text(478, 346, 'The steps of the job', { c: 'k' }), KP(A(4, '@step'))) + [['Git', '5@cuts'], ['Hunk 1', '6@copies'], ['Hunk 2', '7@report'], ['Hunk 3', '7@report']].map(function (r, i) { var y = 384 + i * 36, q = r[1].split('@'); return part('<circle class="own" cx="498" cy="' + (y - 8) + '" r="10" fill="#fff" stroke="#9AA8C2" stroke-width="2" stroke-dasharray="4 4"/>', KP(A(4, '@step', [], r[1]))) + part(text(522, y, r[0]), KP(A(4, '@step'))) + part(k.tick(498, y - 8), KP(A(+q[0], '@' + q[1]))); }).join('');
    s += list(858, 408, [['3 hunks', 5, '@hunks'], ['The faulty line, copied', 6, '@copies'], ['Code: it is line 3', 6, '@code']]);
    // the message on its way
    s += part('<g id="m13">' + k.known('message', 0, 0, 40) + '</g>', KP(A(2, 0, [], 7)));
    var P0 = [366, 150], P1 = [366, 290], P2 = [734, 150], P3 = [1104, 150], IO = 'cubic-bezier(.4,0,.3,1)';
    // the end: the report, and a person
    s += part('<rect class="hl" x="90" y="524" width="876" height="106" rx="16"/><rect class="sheet" x="96" y="530" width="864" height="94" rx="12"/>' + k.known('document', 146, 577, 52) + text(192, 569, 'The report', B) + text(192, 603, 'Line 3: the loop skips the first bill in the list'), KP(A(7, '@report', ['7@report']))) + k.work.who('Olivia', 1040, 622, 1.15, A(7, '@person', ['7@person']), {}, 0) + part(label(1130, 590, 'Olivia'), A(7, '@person', ['7@decides']));
    var go = k.both(d.go, { 2: function (mv) { var a = L(2, '@sends', 0); k.fly('m13', mv, [[0, P0, 1], [a, P0, 1, IO], [a + 800, P1, 1]]); }, 3: function (mv) { var a = L(3, '@starts', 0); k.fly('m13', mv, [[0, P1, 1], [a, P1, 1, IO], [a + 900, P2, 1]]); }, 4: function () { k.fly('m13', false, [[0, P2, 1]]); }, 5: function (mv) { var a = L(5, '@takes', 0); k.fly('m13', mv, [[0, P2, 1], [a, P2, 1, IO], [a + 900, P3, 1]]); }, 6: function () { k.fly('m13', false, [[0, P3, 1]]); } });
    return { s: s, dy: -6, go: go };
  };

  // step 15: 100 changes, 10 with a fault. How many reports are real?
  S[15] = function () {
    var s = '', DARK = '#1E3566', sq = function (x, y, i, cols, p, z, c) { return '<rect class="own" x="' + (x + (i % cols) * p).toFixed(1) + '" y="' + (y + Math.floor(i / cols) * p).toFixed(1) + '" width="' + z + '" height="' + z + '" rx="4" fill="' + c + '"/>'; }, many = function (a, b, f) { var r = '', i; for (i = a; i < b; i++) r += f(i); return r; };
    s += sheet(X, 100, W, 122, A(2, 0)) + part(text(120, 136, 'Our example: 100 changes', B) + many(0, 100, function (i) { return sq(120, 154, i, 50, 21, 17, '#D3DAE6'); }), KP(A(2, '@hundred'))) + part(many(0, 10, function (i) { return sq(120, 154, i, 50, 21, 17, DARK); }) + '<rect class="own" x="640" y="118" width="20" height="20" rx="4" fill="' + DARK + '"/>' + text(670, 136, '10 with a fault', B), KP(A(2, '@ten'))) + part('<rect class="own" x="900" y="118" width="20" height="20" rx="4" fill="#D3DAE6"/>' + text(930, 136, '90 good', B), KP(A(2, L(2, '@ten') + 500)));
    // before the count: the two readers, as they were measured
    s += part(text(96, 300, 'Measured, in 36 runs each', B) + text(700, 300, 'Fault found', { a: 'middle', s: bold }) + text(980, 300, 'False alarm', { a: 'middle', s: bold }), KP(A(0, 0, [], 3)));
    [['The small model', '33 of 36', '28 of 36'], ['The larger model', '19 of 36', '2 of 36']].forEach(function (q, i) { var y = 374 + i * 104; s += part('<rect class="sheet" x="96" y="' + (y - 44) + '" width="1088" height="88" rx="12"/>' + k.known('llm', 146, y, 46) + text(186, y + 8, q[0], B) + text(700, y + 8, q[1], { a: 'middle', s: bold }) + text(980, y + 8, q[2], { a: 'middle', s: bold }), KP(A(0, 0, [], 3))); });
    // the reports of each model: real ones first
    [['The small model', 9, 70, 246, 3, ['10 × 33 ÷ 36 = 9.2', '90 × 28 ÷ 36 = 70'], [[3, '@finds'], [4, '@seventy'], [5, '@make']], '79', '1 of 9 is real', [6, '@one']], ['The larger model', 5, 5, 432, 7, ['10 × 19 ÷ 36 = 5.3', '90 × 2 ÷ 36 = 5'], [[7, '@finds'], [7, '@gives'], [8, '@makes']], '10', '1 of 2 is real', [8, '@each']]].forEach(function (q, j) {
      var y = q[3], a = q[6], r = q[1], f = q[2], xs = 840, y2 = y + 60; s += sheet(X, y, W, 172, A(q[4], 0)) + part(k.known('llm', 138, y + 34, 38) + text(170, y + 42, q[0] + ': its reports', B), KP(A(q[4], 0)));
      s += part(many(0, r, function (i) { return sq(120, y + 58, i, 40, 17, 14, C.green); }) + text(120, y + 122, r + ' real', { s: bold + ';fill:#2F6B47' }) + text(390, y + 122, q[5][0], { c: 'k' }), KP(A(a[0][0], a[0][1]))) + part(many(r, r + f, function (i) { return sq(120, y + 58, i, 40, 17, 14, C.clay); }) + text(120, y + 156, f + ' false alarms', { s: bold + ';fill:#8E4636' }) + text(390, y + 156, q[5][1], { c: 'k' }), KP(A(a[1][0], a[1][1])));
      s += n.eq(xs, y2, [{ v: r, w: 74, c: C.green }, '+', { v: f, w: 74, c: C.clay }, '=', { v: q[7], w: 82, big: 1, o: A(a[2][0], a[2][1], [a[2][0] + a[2][1]]) }], A(j ? 8 : 5, 0)) + (j ? '' : part(text(xs, y + 134, 'How many are real?', B), KP(A(5, '@how', [], '6@so'))) + open(1090, y + 126, 70, A(5, '@how', [], '6@so'))) + part(text(1130, y + 134, q[8], { a: 'end', s: bold + ';font-size:27px' }), KP(A(q[9][0], q[9][1]))); });
    s += part('<rect class="sheet" x="96" y="432" width="1088" height="172" rx="12"/>' + k.known('llm', 138, 466, 38) + text(170, 474, 'The larger model, measured', B) + text(170, 524, 'Fault found: 19 of 36') + text(170, 564, 'False alarm: 2 of 36'), KP(A(3, 0, [], 7))) + open(1090, 518, 70, A(3, 0, [], 7));
    s += part(label(0, 627, 'Olivia takes the larger one', null, { left: X }), A(9, '@olivia', ['9@larger'])) + part(label(0, 627, 'It misses 5 of 10 faults: people still read', null, { left: 652 }), A(9, '@misses', ['9@people']));
    return { s: s, dy: -6 };
  };
})();
