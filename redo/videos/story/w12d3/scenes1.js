/* Steps 2 to 9: the plan, the first evening in the flat (one time), the parts, four files, one message, the first run, one stub goes out.
   The files are the four files of the lesson, the outputs are real runs with qwen3.5:4b. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.h7, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var K = C.k, F = C.f, Q = C.s;

  // step 2: five parts, two messages, one router
  S[2] = function () {
    var s = '', X = 96, W = 560, R = [['1  Data', 'users and bills'], ['2  Router', 'who answers?'], ['3  Answers', 'from the help pages'], ['4  Payments', 'with a yes of the user'], ['5  Log', 'one line for each message']];
    s += w.win(X, 106, W, 330, 'The plan', 'doc', { on: 1, now: ['1@plan'], wait: '@plan' }) + R.map(function (q, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (164 + i * 52) + '" width="' + (W - 24) + '" height="46" rx="10"/>' + k.known(['database', 'router', 'answer', 'cost', 'log'][i], X + 38, 187 + i * 52, 32) + text(X + 68, 195 + i * 52, q[0], B) + text(X + 252, 195 + i * 52, q[1], { c: 'k' }), KP({ on: 1, now: i === 1 ? ['3@router'] : i === 3 ? ['4@payments'] : [], wait: L(1, ['@data', '@router', '@answers', '@payments', '@log'][i], 0) })); }).join('');
    s += w.who('Zoe', 1040, 292, 2, { on: 0, now: [1, '5@she'] });
    s += w.card(X, 462, W, ['“When does AutoPay run?”', '“What do I owe?”'], { on: 2, now: ['2@customer', '2@another'], wait: '@customer' }) + w.card(700, 392, 484, ['Router: one small call', 'Which part gets this message?'], { on: 3, now: ['3@router', '3@decides'], wait: '@router' }) + w.card(700, 506, 484, ['A thin piece of each part', 'And no part is finished first'], { on: 5, now: ['5@thin'], wait: '@thin' }, GREEN);
    return { s: s };
  };

  var FL = { x: 402, y: 424, f: 1.42 }, at = function (a, b, c) { return h.at(FL, a, b, c || 0); }, X4 = 770, W4 = 414;
  // the flat: d = true draws the bed and the table of the later weeks
  var flat = function (o) {
    var m = at(-82, 22), b = at(58, -12), l = at(-46, 52), s = h.pic('NewFlat', FL.x, FL.y, FL.f, { on: 0 });
    s += h.pic('Mattress', m[0], m[1], FL.f, o.mat, {}, [52, 25]) + h.pic('FloorLamp', l[0], l[1], 1.3, o.lamp) + h.pic('MoveBox', b[0], b[1], 1.35, o.box, {}, [44, 21]) + h.pic('Kettle', b[0], b[1] - 44, 1.2, o.box);
    if (o.bed) s += h.pic('Mattress', m[0], m[1], FL.f, o.bed, { bed: 1 }, [52, 25]) + h.pic('KitchenTable', b[0], b[1], 1.25, o.table, {}, [52, 25]);
    return s;
  };
  // step 3: a box is the table
  S[3] = function () {
    var s = flat({ mat: { on: 3, now: ['3@mattress'], wait: '@mattress' }, lamp: { on: 3, now: ['3@lamp'], wait: '@lamp' }, box: { on: 3, now: ['3@box'], wait: '@box' } });
    s += h.paper(X4, 116, W4, 230, 'The first evening', '#84749B', { on: 1, wait: '@first', now: ['1@evening'] }) + [['Eat', '@eat', '@box', 'on a box'], ['Read', '@read', '@lamp', 'with a lamp'], ['Sleep', '@sleep', '@mattress', 'on a mattress']].map(function (q, i) { return w.txt(X4 + 26, 216 + i * 46, q[0], { on: 2, wait: q[1] }, B) + w.txt(X4 + 120, 216 + i * 46, q[3], { on: 3, wait: q[2] }) + w.ok(X4 + W4 - 44, 208 + i * 46, { on: 3, wait: q[2] }); }).join('') + w.card(X4, 380, W4, ['Nothing is nice', 'But the whole evening works'], { on: 4, now: ['4@nothing', '4@works'], wait: '@nothing' }, GREEN);
    return { s: s };
  };
  // step 4: one thing at a time
  S[4] = function () {
    var s = flat({ mat: { on: 0, off: '1@bed' }, lamp: { on: 0 }, box: { on: 0, off: '1@table' }, bed: { on: 1, now: ['1@bed'], wait: '@bed' }, table: { on: 1, now: ['1@table'], wait: '@table' } });
    s += h.paper(X4, 116, W4, 190, 'One thing at a time', GREEN, { on: 1, wait: '@replace', now: ['1@one'] }) + w.txt(X4 + 26, 216, '1  A real bed', { on: 1, wait: '@bed' }, B) + w.txt(X4 + 26, 266, '2  A real table', { on: 1, wait: '@table' }, B) + [0, 1].map(function (i) { return w.txt(X4 + 240, 216 + i * 50, 'still works', { on: 2, wait: L(2, '@still', 0) + i * 300 }, GD) + w.ok(X4 + W4 - 34, 208 + i * 50, { on: 2, wait: L(2, '@still', 0) + i * 300 }); }).join('');
    s += w.card(X4, 340, W4, ['Too large for the door?', 'You know it on the same day'], { on: 3, now: ['3@large', '3@same'], wait: '@large' }, RED) + w.card(X4, 458, W4, ['And you know the cause', 'Only one thing changed'], { on: 4, now: ['4@cause'], wait: '@cause' }, GREEN);
    return { s: s };
  };

  // step 5: the parts
  S[5] = function () { return { s: t.pairs([['The whole evening', 'One full run', 'message in, answer out', 1, '@evening', '@run', '#D8E3F5'], ['The box', 'Stub', 'one fixed answer', 2, '@box', '@stub', '#F0E6D6'], ['The real table', 'Real code', 'later, at the same place', 3, '@table', '@code', '#DDEBDD'], ['A flat that works', 'Walking skeleton', 'thin, but complete', 4, '@flat', '@skeleton', '#E7E0F1'], ['Too large for the door', 'New part', 'the next full run shows it', 5, '@fit', '@shows', '#F4E2DD']], 'The flat', 'The helper') }; };

  // step 6: four files and the stub
  S[6] = function () {
    var s = '', X = 96, R = [['fakedata.py', 'users and bills', 2, '@database'], ['intent.py', 'the router', 3, '@router'], ['trace.py', 'the log', 3, '@log'], ['main.py', 'connects them', 4, '@main']];
    s += w.win(X, 106, 460, 330, 'helper/', 'code', { on: 1, now: ['1@folder', '1@four'], wait: '@folder' }) + R.map(function (q, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (168 + i * 62) + '" width="436" height="52" rx="10"/>' + k.known(['database', 'router', 'log', 'source'][i], X + 40, 194 + i * 62, 32) + text(X + 68, 202 + i * 62, q[0], B) + text(X + 234, 202 + i * 62, q[1], { c: 'k' }), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); }).join('');
    s += w.ide(588, 106, 596, 330, 'main.py', { on: 4, now: ['4@main'], wait: '@main' }, 'shortened') + [[K('def') + ' ' + F('policy_stub') + '(message, user_id):', 4, '@main', ['6@stub']], ['    ' + K('return') + ' ' + Q('"I cannot answer ... yet."'), 4, '@main', ['6@says']], ['', 0], ['PATHS = {', 4, '@paths', []], ['    ' + Q('"policy"') + ': policy_stub,', 5, '@policy', ['5@policy']], ['    ' + Q('"account"') + ': account_stub,', 5, '@account', ['5@account']], ['    ' + Q('"other"') + ': handoff}', 5, '@other', ['5@other']]].map(function (q, i) { return q[0] ? w.src(600, 180 + i * 38, 572, i + 1, q[0], { on: q[1], now: q[3], wait: q[2] }) : ''; }).join('');
    s += w.who('Zoe', 170, 560, 1.2, { on: 0, now: ['1@zoe'] }) + w.card(588, 462, 284, ['3 paths', 'One for each label'], { on: 4, now: ['4@three', '5@policy'], wait: '@three' }) + w.card(900, 462, 284, ['185 lines', 'On the first day'], { on: 7, now: ['7@lines'], wait: '@less' }, GREEN);
    return { s: s };
  };

  // the rail with five parts. PN: names; at: the place of a part; big: its height when it is real
  var PN = ['Message', 'Router', 'Path', 'Log', 'Answer'], T7 = { rx: -13, ry: -12 }, R7 = { x: 640, y: 292, z: 0, rx: -13, ry: -12 }, PX = function (i) { return -420 + i * 210; }, on7 = function (x, y, z, m) { return A(v.on(R7, { x: x, y: y, z: z || 0 }), m); };
  // step 7: one message goes over five thin plates
  S[7] = function () {
    var s = '', tr = {}, N = [['Data', 'false bills'], ['Router', 'policy'], ['Stub', 'fixed answer'], ['Log', 'one line'], ['Main', 'connects all']], C5 = ['sand', 'violet', 'white', 'sky', 'mint'], M = function (x) { return on7(x, -66, 0); }, i;
    var NM = [['Router', 'violet'], ['Policy stub', 'white'], ['Log', 'sky'], ['Answer', 'mint']], px = [-330, -110, 110, 330];
    s += v.scene(v.shade('n7s', 960, 46, .13) + D.blk('n7r', 1000, 18, 130, D.PALE, '', 9) + NM.map(function (q, j) { return v.solid('n7p' + j, [k.signed('router', q[0], 26), q[0], k.signed('log', q[0], 26), k.signed('answer', q[0], 26)][j], 200, 40, q[1], { d: 96, fs: 24, r: 12 }); }).join('') + v.solid('n7m', 'When does AutoPay run?', 292, 58, 'blue', { d: 40, fs: 21, r: 15 }) + v.solid('n7a', 'I cannot answer yet', 240, 58, 'mint', { d: 40, fs: 22, r: 15 }), { on: 0 }, 'n7', [2600, '50% 40%']);
    s += w.card(96, 456, 344, ['Label: policy', 'One word'], { on: 2, now: ['2@label'], wait: '@label' }) + w.card(468, 456, 344, ['The path answers', 'With a fixed text'], { on: 3, now: ['3@stub'], wait: '@stub' }) + w.card(840, 456, 344, ['One line in the log', 'Label, message, time'], { on: 4, now: ['4@line'], wait: '@line' }) + tag(640, 590, 'Each place where two parts meet is tested', { on: 5, now: ['5@meet', '5@tested'], wait: '@place' });
    tr.n7s = { 0: AT({ x: 640, y: 404, z: -120 }) }; tr.n7r = { 0: AT(on7(0, 12, 10)) }; NM.forEach(function (q, j) { tr['n7p' + j] = { 0: AT(on7(px[j], -20)) }; });
    var P0 = M(-400), PP = [M(-330), M(-110), M(110), M(330)], go = function (f, to, a) { return [[0, f], [a, f, v.IO], [a + 900, to]]; };
    tr.n7m = { 0: H0, 1: function () { return v.slide(P0, L(1, '@message', 0), 700, -200); }, 2: function () { return go(P0, PP[0], L(2, '@reads', 0) - 200); }, 3: function () { var a = L(3, '@picks', 0) - 200; return go(PP[0], PP[1], Math.max(0, a)).concat([[Math.max(a + 1200, L(3, '@answers', 0)), PP[1]], [Math.max(a + 1200, L(3, '@answers', 0)) + 1, A(PP[1], { s: .001 })], [Math.max(a + 1200, L(3, '@answers', 0)) + 20, { o: 0 }]]); } };
    tr.n7a = { 0: H0, 3: function () { var a = Math.max(L(3, '@picks', 0) + 1000, L(3, '@answers', 0)); return [[0, A(PP[1], { o: 0 })], [a - 1, A(PP[1], { o: 0 })], [a, A(PP[1], { s: .9 }), v.OUT], [a + 260, PP[1]]]; }, 4: function () { return go(PP[1], PP[2], L(4, '@writes', 0) - 200); }, 5: function () { return go(PP[2], PP[3], L(5, '@answer', 0)); } };
    return { s: s, go: D.play(tr, 5) };
  };

  // step 8: the real first run
  S[8] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 1088, R = [['you> When does AutoPay run?', 1, '@when', ['1@when'], 0], ['[policy]  I cannot answer questions about our rules yet.', 2, '@policy', ['2@policy', '2@stub'], 0], ['you> my card is 4242 4242 4242 4242, what do I owe?', 3, '@card', ['3@card'], 0], ['[account]  Your unpaid bills:', 4, '@account', ['4@account'], 0], ['BILL-1003  Northside Gas: $38.89    BILL-1001  City Power: $235.07    ...', 4, '@unpaid', ['4@unpaid'], 0]];
    s += w.term(X, 106, W, 296, 'Terminal of Zoe', { on: 1, now: ['1@terminal'], wait: '@runs' }) + w.typ('ty8', X + 12, 180, W - 24, '$ uv run python -m helper.main', { on: 1, now: [], wait: '@runs' }, L(1, '@runs', 60), 42) + R.map(function (q, i) { return w.cmd(X + 12, 220 + i * 40, W - 24, q[0], { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += w.ide(X, 426, W, 130, 'helper/data/traces.jsonl', { on: 5, now: ['5@log'], wait: '@log' }) + w.src(X + 12, 494, W - 24, 1, '{"route": "policy", "message": "When does AutoPay run?", "ms": ...}', { on: 5, now: ['5@line'], wait: '@line' }) + w.src(X + 12, 532, W - 24, 2, '{"route": "account", "message": "my card is [CARD], what do I owe?", "ms": ...}', { on: 5, now: ['5@filter', '6@card'], wait: '@filter' });
    s += w.note(X, 588, 'Real run, lines shortened', { on: 1, wait: '@runs' }) + tagR(1184, 600, 'No card number in the log', { on: 6, now: ['6@secret'], wait: '@only' });
    return k.typed({ s: s }, 6);
  };

  // step 9: a thin plate goes out, a thick block comes in
  S[9] = function () {
    var s = '', tr = {}, NM = [['Router', 'violet'], ['Stub', 'white'], ['Log', 'sky'], ['Answer', 'mint']], px = [-330, -110, 110, 330], M = function (x, y) { return on7(x, y || -66, 0); };
    s += v.scene(v.shade('u9s', 960, 46, .13) + D.blk('u9r', 1000, 18, 130, D.PALE, '', 9) + NM.map(function (q, j) { return v.solid('u9p' + j, [k.signed('router', q[0], 26), q[0], k.signed('log', q[0], 26), k.signed('answer', q[0], 26)][j], 200, 40, q[1], { d: 96, fs: 24, r: 12 }); }).join('') + v.solid('u9n', 'Help search', 200, 100, 'blue', { d: 96, fs: 26, r: 18, sub: 'real code' }) + v.solid('u9m', 'Message', 130, 54, 'sand', { d: 40, fs: 24, r: 15 }), { on: 0 }, 'u9', [2600, '50% 40%']);
    s += w.ide(96, 440, 620, 162, 'main.py', { on: 4, now: ['4@main'], wait: '@main' }) + [['- ' + '"policy": policy_stub,', 1], ['+ ' + '"policy": policy_rag,', 0]].map(function (q, i) { return part('<rect x="108" y="' + (506 + i * 42) + '" width="596" height="36" rx="6" fill="' + (q[1] ? 'rgba(214,110,90,.20)' : 'rgba(80,170,110,.20)') + '"/><text class="mono" xml:space="preserve" x="124" y="' + (531 + i * 42) + '" style="fill:' + (q[1] ? '#F3B3A5' : '#9ED9AE') + '">' + q[0] + '</text>', { on: 4, now: [], wait: L(4, '@changes', 0) + i * 300, cls: 'code dark' }); }).join('');
    s += w.card(748, 440, 436, ['Message in, text out', 'The same for stub and real code'], { on: 3, now: ['3@same'], wait: '@same' }) + w.card(748, 546, 436, ['A fault now?', 'It is the new part'], { on: 6, now: ['6@breaks', '6@new'], wait: '@breaks' }, GREEN) + tag(300, 410, 'One stub at a time', { on: 1, off: 4, now: ['1@one'], wait: '@one' });
    tr.u9s = { 0: AT({ x: 640, y: 400, z: -120 }) }; tr.u9r = { 0: AT(on7(0, 12, 10)) }; NM.forEach(function (q, j) { tr['u9p' + j] = { 0: AT(on7(px[j], -20)) }; });
    tr.u9p1[2] = function () { var p = on7(px[1], -20), a = L(2, '@out', 0) - 200, u = on7(px[1], -120, 160), g = A(u, { x: u.x - 60, y: u.y - 260 }); a = Math.max(0, a); return [[0, p], [a, p, v.OUT], [a + 420, u, v.IN], [a + 900, g], [a + 920, A(g, { s: .001 })], [a + 940, { o: 0 }]]; };
    tr.u9n = { 0: H0, 2: function () { return v.drop(on7(px[1], -50), L(2, '@real', 0), 700, 230); }, 6: function () { return HOP(on7(px[1], -50), L(6, '@new', 0)); } };
    tr.u9m = { 0: H0, 5: function () { var a = L(5, '@runs', 0), p = M(-470); return [[0, A(p, { o: 0 })], [a, A(p, { o: 0 })], [a + 80, p, v.IO], [a + 560, M(-300)], [a + 1000, M(-110, -132), v.IO], [a + 1500, M(110)], [a + 1960, M(330)]]; } };
    return { s: s, go: D.play(tr, 6) };
  };
})();
