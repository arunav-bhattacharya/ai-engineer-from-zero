/* Steps 10 to 17: random data, the seed and the version, the unclear label, ten messages, the form, when, dos and don'ts, the whole picture.
   The amounts are real rows of helper/fakedata.py with two seeds; the labels are a real run of helper/intent.py. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.h7, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var K = C.k, F = C.f, Q = C.s;

  // step 10: the same test, another amount
  S[10] = function () {
    k.dir = 'bill-app';
    var s = '', tr = {}, T = { rx: -10, ry: -12 }, G = A({ x: 300, y: 280, z: 0 }, T), IN = function (y) { return v.on(G, { x: 0, y: y, z: -12 }); }, R = [['City Power', '$235.07', '$245.05'], ['Metro Water', '$62.18', '$52.50'], ['Northside Gas', '$38.89', '$141.20']], row = function (n, a) { return '<span style="display:inline-block;width:172px;text-align:left">' + n + '</span><span style="display:inline-block;width:96px;text-align:right">' + a + '</span>'; };
    s += v.scene(v.shade('v10s', 460, 46, .14) + R.map(function (q, i) { return v.solid('v10a' + i, row(q[0], q[1]), 330, 58, 'sand', { d: 44, fs: 24, r: 14 }) + v.solid('v10b' + i, row(q[0], q[2]), 330, 58, 'violet', { d: 44, fs: 24, r: 14 }); }).join('') + v.glass('v10g', 410, 276, '', { d: 84, r: 30, e: 8 }), { on: 0 }, 'v10', [2600, '28% 40%']);
    s += tag(300, 452, 'The bills of the first user', { on: 2, now: ['2@bills'], wait: '@bills' }) + tag(300, 452, 'False data', { on: 1, off: 2, now: ['1@false'], wait: '@false' }) + w.ide(580, 106, 604, 150, 'test_bills.py', { on: 3, now: ['3@test'], wait: '@test' }) + w.src(592, 180, 580, 1, 'bill = get_bill(' + Q('"BILL-1001"') + ')', { on: 3, wait: '@says' }) + w.src(592, 220, 580, 2, K('assert') + ' bill.amount_cents == 23507', { on: 3, now: ['3@thirty'], wait: '@two' });
    s += w.term(580, 270, 604, 216, 'Terminal', { on: 3, now: ['5@fails'], wait: '@two' }) + w.cmd(592, 336, 580, '$ uv run pytest', { on: 3, wait: '@two' }) + w.cmd(592, 367, 580, '1 passed', { on: 3, wait: '@dollars' }) + w.typ('ty10', 592, 398, 580, '$ uv run python -m helper.fakedata', { on: 4, now: [], wait: 0 }, L(4, '@zoe', 0), 42) + w.cmd(592, 429, 580, '$ uv run pytest', { on: 5, wait: 0 }) + w.cmd(592, 461, 580, '<tspan fill="#FFA39A">assert 24505 == 23507    1 failed</tspan>', { on: 5, now: ['5@fails'], wait: '@fails' }, 1);
    s += w.card(580, 504, 604, ['No line of the code changed', 'Only the data is different'], { on: 5, now: ['5@code'], wait: '@no' }, RED) + tag(300, 540, 'Faker: a library for false data', { on: 2, now: ['2@library', '2@faker'], wait: '@library' });
    tr.v10s = { 0: AT({ x: 310, y: 420, z: -100 }) }; tr.v10g = { 0: AT(G) }; R.forEach(function (q, i) { var p = IN(-74 + i * 74); tr['v10a' + i] = { 0: H0, 2: function () { return v.slide(p, L(2, '@bills', 0) + i * 180, 640, -240); }, 4: function () { var a = L(4, '@again', 0) + i * 120, g = A(p, { x: p.x - 200, z: 160 }); return [[0, p], [a, p, v.IN], [a + 460, g], [a + 480, A(g, { s: .001 })], [a + 500, { o: 0 }]]; } }; tr['v10b' + i] = { 0: H0, 4: function () { return v.slide(p, L(4, '@again', 0) + 420 + i * 120, 640, 240); } }; });
    return k.typed({ s: s, go: D.play(tr, 5) }, 5);
  };

  // step 11: the seed and the version
  S[11] = function () {
    var s = '', X = 96, X2 = 664, W = 520, R = ['BILL-1001|u-100|City Power|23507', 'BILL-1002|u-100|Metro Water|6218', 'BILL-1003|u-100|Northside Gas|3889'];
    s += w.ide(X, 106, W, 150, 'fakedata.py', { on: 2, now: ['2@seed'], wait: '@first' }) + w.src(X + 12, 180, W - 24, 1, 'SEED = 4321', { on: 2, now: ['2@seed'], wait: '@seed' }) + w.src(X + 12, 220, W - 24, 2, 'fake.seed_instance(SEED)', { on: 2, now: ['3@same'], wait: '@start' });
    s += w.ide(X2, 106, W, 150, 'pyproject.toml', { on: 4, now: ['4@version'], wait: '@second' }) + w.src(X2 + 12, 180, W - 24, 1, 'dependencies = [', { on: 4, wait: '@second' }) + w.src(X2 + 12, 220, W - 24, 2, '    ' + Q('"faker==40.43.0"') + ',', { on: 5, now: ['5@exact'], wait: '@exact' });
    s += [[X, 'First run', '@run', 3, '@same'], [X2, 'Second run, or another computer', '@her', 6, '@now']].map(function (q, j) { return w.term(q[0], 286, W, 206, q[1], { on: q[3], now: j ? ['6@same'] : ['3@same'], wait: q[4] }) + R.map(function (r, i) { return w.cmd(q[0] + 12, 362 + i * 44, W - 24, r, { on: q[3], wait: L(q[3], j ? '@same' : '@users', 0) + i * 160 }); }).join(''); }).join('');
    s += w.card(X, 516, W, ['Seed', 'The start of the random choice'], { on: 2, now: ['2@random'], wait: '@random' }) + w.card(X2, 516, W, ['The exact version', 'A new one can choose other names'], { on: 4, now: ['4@other', '5@exact'], wait: '@new' }) + tag(640, 270, 'Two things to fix', { on: 1, off: 2, now: ['1@two'], wait: '@two' });
    return { s: s };
  };

  // step 12: three ways out, and a reply with two labels
  S[12] = function () {
    var s = '', tr = {}, T = { rx: -11, ry: -12 }, RO = A({ x: 330, y: 290, z: 0 }, T), W3 = [['policy', 176, 'sand'], ['account', 290, 'sky'], ['other', 404, 'mint']], PA = function (i) { return A({ x: 900, y: W3[i][1], z: 0 }, T); }, MD = { x: 610, y: 290, z: 70, rx: -11, ry: -12 }, DN = { x: 560, y: 404, z: 40, rx: -11, ry: -12 }, EN = { x: 578, y: 404, z: 60, rx: -11, ry: -12, s: .9 };
    s += v.scene(v.shade('r12s', 900, 46, .12) + v.solid('r12r', k.signed('router', 'Router', 32), 210, 150, 'violet', { d: 80, fs: 30, r: 24, sub: 'a model' }) + W3.map(function (q, i) { return v.solid('r12p' + i, q[0], 250, 70, q[2], { d: 56, fs: 27, r: 17 }); }).join('') + v.solid('r12m', 'policy, or maybe account', 318, 60, 'blue', { d: 40, fs: 23, r: 15 }), { on: 0 }, 'r12', [2600, '50% 40%']);
    s += W3.map(function (q, i) { return w.ar('M' + (i === 1 ? 448 : 448) + ',290 C580,290 600,' + q[1] + ' 730,' + q[1], [744, q[1]], { on: 2, off: '3@this', wait: '@' + q[0] }); }).join('');
    s += w.card(96, 482, 344, ['Two labels', 'Code cannot know'], { on: 4, now: ['4@which', '4@code'], wait: '@which' }, RED) + w.card(468, 482, 344, ['Exactly one label', 'Or the path “other”'], { on: 5, now: ['5@one', '5@third'], wait: '@exactly' }, GREEN) + w.card(840, 482, 344, ['“other” starts no action', '“Please contact support.”'], { on: 6, now: ['6@action', '6@person'], wait: '@action' }, GREEN) + tag(610, 136, 'One word, please', { on: 2, off: 3, now: ['2@one'], wait: '@one' });
    tr.r12s = { 0: AT({ x: 640, y: 456, z: -110 }) }; tr.r12r = { 0: AT(RO), 1: function () { return HOP(RO, L(1, '@router', 0)); } }; W3.forEach(function (q, i) { tr['r12p' + i] = { 0: H0, 2: function () { return v.slide(PA(i), L(2, '@' + q[0], 0), 620, 260); } }; }); tr.r12p2[6] = function () { return HOP(PA(2), L(6, '@path', 0)); };
    tr.r12m = { 0: H0, 3: function () { var f = { x: 420, y: 290, z: 30, rx: -11, ry: -12, s: .3 }, a = L(3, '@this', 0); return [[0, A(f, { o: 0 })], [a, A(f, { o: 0 })], [a + 80, f, v.OUT], [a + 700, MD]]; }, 4: function () { var a = L(4, '@which', 0), u = A(MD, { y: 232 }), d = A(MD, { y: 340 }); return [[0, MD], [a, MD, v.IO], [a + 420, u, v.IO], [a + 1000, d, v.IO], [a + 1500, MD]]; }, 5: function () { var a = L(5, '@goes', 0); return [[0, MD], [a, MD, v.IO], [a + 500, DN, v.IO], [a + 1000, EN]]; } };
    return { s: s, go: D.play(tr, 6) };
  };

  // step 13: the line of code and ten real labels
  S[13] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 1088, R = [["policy", "When does AutoPay run?", 1], ["account", "Pay my water bill", 1], ["other", "Write me a poem", 1], ["policy", "Is the late fee waived if ...", 1], ["policy", "What is the most I can pay?", 1], ["other", "Hello!", 1], ["account", "Is my payment late?", 1], ["policy", "Can I pay two bills at once?", 1], ["policy", "Why was I charged a fee?", 0], ["account", "I moved, my address is new", 0]];
    s += w.ide(X, 106, W, 160, 'intent.py', { on: 1, now: ['1@code'], wait: 0 }, 'shortened') + w.src(X + 12, 180, W - 24, 1, 'found = [r ' + K('for') + ' r ' + K('in') + ' ROUTES ' + K('if') + ' r ' + K('in') + ' reply.lower()]', { on: 1, now: ['1@looks'], wait: '@looks' }) + w.src(X + 12, 222, W - 24, 2, K('return') + ' found[0] ' + K('if') + ' len(found) == 1 ' + K('else') + ' ' + Q('"other"'), { on: 1, now: ['1@counts'], wait: '@counts' });
    s += w.term(X, 286, W, 272, 'Terminal', { on: 2, now: ['2@ten'], wait: '@sends' }) + w.cmd(X + 12, 354, W - 24, '$ uv run python -m helper.intent "When does AutoPay run?" ...', { on: 2, wait: '@sends' }) + R.map(function (q, i) { var c = i % 2, x = X + 12 + c * 536, y = 392 + Math.floor(i / 2) * 36; var line = (q[0] + '          ').slice(0, 10) + q[1], a = L(2, '@ten', 0) + i * 130; return q[2] ? w.cmd(x, y, 526, line, { on: 2, now: [], wait: a }) : w.cmd(x, y, 526, line, { on: 2, off: '3@wrong', now: [], wait: a }) + w.cmd(x, y, 526, '<tspan fill="#FFA39A">' + line + '</tspan>', { on: 3, now: ['3@wrong'], wait: '@wrong' }, 1); }).join('');
    s += tagL(X, 588, '8 of 10 right', { on: 3, now: ['3@right'], wait: '@right' }) + tagL(X + 390, 588, 'The first test of the router', { on: 4, now: ['4@first'], wait: '@first' }) + tagR(1184, 588, 'Again after each change', { on: 5, now: ['5@again'], wait: '@again' }) + w.note(X, 640, 'Real run, qwen3.5:4b', { on: 2, wait: '@sends' });
    return { s: s };
  };

  // step 14: the schema says yes, the code says no
  S[14] = function () {
    var s = '', tr = {}, T = { rx: -11, ry: -12 }, R = [['bill_id', 'BILL-1001', 1], ['amount', '20000.00', 0], ['pay_date', '2020-01-01', 0]], y = function (i) { return 180 + i * 84; }, p = function (i, m) { return A(A({ x: 300, y: y(i), z: 0 }, T), m); }, row = function (n, a) { return '<span style="display:inline-block;width:120px;text-align:left">' + n + '</span><span style="display:inline-block;width:170px;text-align:right">' + a + '</span>'; };
    s += v.scene(v.shade('q14s', 460, 46, .14) + R.map(function (q, i) { return v.solid('q14a' + i, row(q[0], q[1]), 380, 62, 'sky', { d: 48, fs: 25, r: 15 }) + (q[2] ? '' : v.solid('q14x' + i, row(q[0], q[1]), 380, 62, 'clay', { d: 48, fs: 25, r: 15 })); }).join(''), { on: 0 }, 'q14', [2600, '28% 38%']);
    s += w.txt(590, 140, 'Schema: the form', { on: 3, wait: '@schema' }, B) + w.txt(880, 140, 'Code: the rules', { on: 6, wait: '@code' }, B) + [['a text', 'no rule broken'], ['a number', '1 to 10,000 dollars'], ['a date', 'today or later']].map(function (q, i) { return w.txt(626, y(i) + 8, q[0], { on: 3, wait: i === 1 ? '@number' : '@describes' }) + w.ok(600, y(i), { on: 5, wait: L(5, '@accepts', 0) + i * 200 }) + w.txt(916, y(i) + 8, q[1], { on: 6, wait: i === 1 ? '@ten' : i ? '@old' : '@rules' }) + (i ? w.no : w.ok)(890, y(i), { on: 6, wait: L(6, i === 1 ? '@ten' : i ? '@old' : '@rules', 0) + 500 }); }).join('');
    s += w.card(96, 440, 344, ['The model fills in a form', 'For a payment'], { on: 2, now: ['2@model', '2@form'], wait: '@model' }) + w.card(468, 440, 344, ['The schema says yes', 'The form is right'], { on: 5, now: ['5@accepts'], wait: '@accepts' }) + w.card(840, 440, 344, ['The code says no', 'Too much, and an old date'], { on: 6, now: ['6@check'], wait: '@must' }, GREEN) + w.who('Zoe', 800, 290, 1.9, { on: 0, off: 3, now: [1] }) + tag(300, 264, 'Later: payments', { on: 1, off: 2, now: ['1@payments'], wait: '@later' }) + w.note(96, 580, 'Real test: shape_vs_rule.py on the page', { on: 5, wait: '@accepts' });
    tr.q14s = { 0: AT({ x: 310, y: 416, z: -100 }) }; R.forEach(function (q, i) { tr['q14a' + i] = { 0: H0, 2: function () { return v.slide(p(i), L(2, ['@bill', '@amount', '@date'][i], 0), 620, -240); } }; if (!q[2]) tr['q14x' + i] = { 0: H0 }; }); tr.q14a1[4] = function () { return HOP(p(1), L(4, '@twenty', 0)); }; tr.q14a2[4] = function () { return HOP(p(2), L(4, '@past', 0)); };
    var end = function () { [1, 2].forEach(function (i) { v.move('q14a' + i, false, H0()); v.move('q14x' + i, false, [[0, p(i)]]); }); };
    return { s: s, go: D.play(tr, 6, { 6: function (mv) { if (!mv) return end(); D.swap('q14a1', 'q14x1', p(1), L(6, '@ten', 0) + 300, [[L(6, '@ten', 0) + 900, p(1)]]); D.swap('q14a2', 'q14x2', p(2), L(6, '@old', 0) + 300, [[L(6, '@old', 0) + 900, p(2)]]); } }) };
  };

  // step 15: when a skeleton helps
  S[15] = function () {
    var s = '', X = 96, W = 1088, X2 = 640, y = function (i) { return 196 + i * 112; }, R = [['Some parts work together', 'Database, model, log, web page', 'The skeleton', 'All parts, but thin', '@parts', '@skeleton', 1], ['Nobody knows if it can work', 'The idea is new', 'The hard part alone', 'In a small test', '@idea', '@hard', 0], ['One script, one model call', 'Nothing to connect', 'Write it directly', 'No stub is necessary', '@script', '@directly', 0], ['A new feature', 'The app runs already', 'A stub in the app', 'You have a skeleton', '@feature', '@stub', 1]];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="502" rx="14"/>' + text(X + 28, 142, 'Your case', { c: 'k' }) + text(X2 + 50, 142, 'Build this first', { c: 'k' }), KP({ on: 0 }));
    R.forEach(function (q, i) { var Y = y(i), n = i + 2;
      if (i) s += part('<path d="M' + (X + 24) + ',' + (Y - 40) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: n, wait: q[4] }));
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (Y - 32) + '" width="500" height="96" rx="12"/>' + text(X + 28, Y + 8, q[0], B) + text(X + 28, Y + 42, q[1], { c: 'k' }), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 - 10) + '" y="' + (Y - 32) + '" width="534" height="96" rx="12"/>' + (q[6] ? k.tick(X2 + 18, Y) : k.icon(i === 1 ? 'chat' : 'code', X2 + 18, Y)) + text(X2 + 50, Y + 8, q[2], B) + text(X2 + 50, Y + 42, q[3], { c: 'k' }), KP({ on: n, now: [n + q[5]], wait: q[5] })); });
    return { s: s };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: k.dos([['Run the full helper each day', 'A broken joint is cheap today', 1, '@run', '@cheap'], ['Replace one stub at a time', 'Then you know what broke', 2, '@replace', '@broke'], ['Write the log from day one', 'You need it for the first fault', 3, '@write', '@fault']],
      [['Let the code guess a label', 'A wrong path can start an action', 4, '@guess', '@wrong'], ['Leave seed or version open', 'Tests fail for no reason', 5, '@leave', '@fail'], ['Trust a schema with limits', 'It knows only the form', 6, '@trust', '@knows']]) };
  };

  // step 17: some parts are thick, some are still thin
  S[17] = function () {
    var s = '', tr = {}, RP = { x: 640, y: 262, z: 14, rx: -13 }, E = [['Router', 'violet', 40, 200], ['Rules', 'blue', 96, 420], ['Account', 'white', 40, 640], ['Payments', 'white', 40, 860], ['Log', 'sky', 40, 1080]], BY = 252, P = function (x, y) { return { x: x, y: y, z: 10, rx: -13 }; }, top = function (i) { return P(E[i][3], BY - E[i][2] - 32); };
    s += v.scene(D.blk('b17r', 1088, 18, 116, D.PALE, '', 9) + E.map(function (q, i) { return v.solid('b17e' + i, [0, 3, 4].indexOf(i) < 0 ? q[0] : k.signed(['router', '', '', 'cost', 'log'][i], q[0], 26), 196, q[2], q[1], { d: 88, fs: 24, r: 13 }); }).join('') + v.solid('b17m', 'Message', 130, 50, 'sand', { d: 38, fs: 23, r: 14 }), { on: 0 }, 'b17', [2600, '50% 36%']);
    s += tag(420, 336, 'Real', { on: 2, now: ['2@grow'], wait: '@grow' }) + tag(750, 336, 'Still a stub', { on: 1, now: ['1@thin'], wait: '@thin' }) + tagL(96, 336, 'The same data', { on: 3, now: ['3@same'], wait: '@data' }) + tagR(1184, 336, 'Limits in code', { on: 3, now: ['3@code'], wait: '@code' });
    s += part(k.paper(96, 386, 1088, 214, '', NAVY) + text(124, 428, 'Your turn', B) + '<path class="rule" d="M124,446 H1156"/>', KP({ on: 4, wait: 0 }));
    [['Name the parts of your app', 4, '@name'], ['One function for each, with a fixed answer', 5, '@function'], ['Send a message through all of them', 5, '@send']].forEach(function (q, i) { var Y = 478 + i * 42; s += part('<rect class="hl" x="112" y="' + (Y - 19) + '" width="640" height="38" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += w.card(800, 470, 356, ['It runs today', 'Then replace one stub'], { on: 5, now: ['5@through'], wait: '@through' }, GREEN);
    tr.b17r = { 0: AT(RP) }; E.forEach(function (q, i) { tr['b17e' + i] = { 0: AT(P(q[3], BY - q[2] / 2)) }; });
    tr.b17m = { 0: H0, 2: function () { var a = L(2, '@message', 0), p = P(90, BY - 72), K1 = [[0, A(p, { o: 0 })], [a, A(p, { o: 0 })], [a + 80, p, v.IO]]; [0, 1, 2, 3, 4].forEach(function (i) { K1.push([a + 520 + i * 460, top(i), v.IO]); }); return K1; } };
    return { s: s, go: D.play(tr, 5) };
  };
})();
