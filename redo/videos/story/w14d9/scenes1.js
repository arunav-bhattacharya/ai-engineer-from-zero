/* Steps 2 to 9: the clock, the driving test (two steps), the parts, the five parts with the code review, the file, the points, model and code.
   The design is cases/examples/code-review.md; the points are real runs of cases/score.py. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.w, w = k.work, o = k.w.o, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var K = C.k, F = C.f, Q = C.s, ZOE = k.CAST.Zoe, FIVE = ['Assumptions', 'Flow', 'Tests', 'Failures', 'Cost'], T5 = { rx: -12, ry: -5 };
  // a time line with parts: P = [[from, to, colour, name, step, word]] in minutes; M minutes in all
  var span = function (x, y, W, M, P) { return part('<rect x="' + x + '" y="' + (y - 17) + '" width="' + W + '" height="34" rx="17" fill="#E6EBF4"/>', KP({ on: 0 })) + P.map(function (p) { var a = x + W * p[0] / M, b = W * (p[1] - p[0]) / M; return part('<rect x="' + (a + 2) + '" y="' + (y - 17) + '" width="' + (b - 4) + '" height="34" rx="12" fill="' + p[2] + '"/>', KP({ on: p[4], wait: p[5] })) + (p[3] ? w.txt(a + b / 2, y + 52, p[3], { on: p[4], now: [], wait: p[5] }, { a: 'middle', s: w.bold }) : ''); }).join(''); };

  // step 2: twenty minutes
  S[2] = function () {
    var s = '', X = 96;
    s += w.who('Zoe', 1080, 270, 1.8, { on: 0, now: ['1@zoe'] }) + w.card(X, 116, 760, ['“Design an assistant that reviews code.”', 'You have 20 minutes'], { on: 2, now: ['2@prompt', '2@design'], wait: '@prompt' });
    s += span(X, 286, 760, 20, [[0, 18, '#8FB0E3', 'boxes and arrows: 18 min', 3, '@eighteen'], [18, 20, '#D58A78', 'the rest: 2', 3, '@two']]) + w.txt(X, 256, '20 minutes', { on: 1, wait: '@clock' }, { c: 'k' });
    s += w.card(X, 392, 530, ['At work, before a team builds', 'Somebody writes a short design'], { on: 4, now: ['4@work', '4@writes'], wait: '@work' }) + w.card(654, 392, 530, ['The same questions come back', 'How do you test it? What does it cost?'], { on: 5, now: ['5@asks', '5@cost'], wait: '@asks' }) + w.card(X, 506, 1088, ['The first try: a full drawing, no test and no cost'], { on: 3, now: ['3@rest'], wait: '@stay' }, RED);
    return { s: s };
  };

  var R = { x: 392, y: 372, f: 1.36, U: 176, V: 52 }, SH = ['Start', 'Speed', 'Signs', 'Park', 'Mirror'], ASK = { top: '#6F7F8F', topD: '#5A6875', hair: '#3A2C26', cut: 'short', wears: 'blazer', tie: 1, pants: '#3F4B66', pantsD: '#323D56' };
  // the car on its way along the road, with Zoe and the examiner in it: it is drawn where it parks, and drives there from the left. E: the place [u, v] at the kerb, G: the start
  var E1 = 'cubic-bezier(.45,0,.35,1)', G = [-104, 22], M = [22, 22], E = [92, 9], gap = function (a, b) { var p = h.at(R, a[0], a[1]), q = h.at(R, b[0], b[1]); return [p[0] - q[0], p[1] - q[1]]; };
  var car = function (id, on, now) { var p = h.at(R, E[0], E[1]), f = R.f, hd = function (u, v, c) { var a = h.at(R, E[0] + u, E[1] + v, 28.5); return '<path d="M' + (a[0] - 7) + ',' + (a[1] + 8) + ' q0,-6 7,-6 q7,0 7,6 Z" fill="' + c + '"/><circle cx="' + a[0] + '" cy="' + (a[1] - 1) + '" r="4.6" fill="' + c + '"/>'; };
    return part('<g id="' + id + '">' + k.halo(p[0], p[1], 50 * f, 23 * f) + draw('Car', p[0], p[1], f, { c: 'blue' }) + part(hd(2, -15, '#3D4B69') + hd(-17, -15, '#3D4B69') + label(p[0] + 14, p[1] - 94, 'Zoe'), KP({ on: on[0], wait: on[1], off: on[2] })) + '</g>', KP(o(0, 0, now))); };
  var trip = function (id, mv, t) { var a = gap(G, E), m = gap(M, E); k.fly(id, mv, [[0, a, 1], [t[0], a, 1, E1], [t[1], m, 1], [t[2], m, 1, E1], [t[3], [0, 0], 1]]); };
  // a sheet on a clipboard in the hand of a person who stands at u, v
  var clip = function (u, v, flip) { var p = h.at(R, u, v), x = p[0] + (flip ? -15 : 15) * R.f, y = p[1] - 47 * R.f; return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (flip ? 8 : -8) + ')"><rect x="-13" y="-17" width="26" height="34" rx="3.500" fill="#3A4F7E" stroke="#24304A" stroke-width="1.200"/><rect x="-10" y="-13" width="20" height="27" rx="1.500" fill="#fff"/><rect x="-5" y="-19" width="10" height="5" rx="2" fill="#C9D1DF" stroke="#24304A" stroke-width=".9"/><path d="M-7,-7 h9 M-7,-2.500 h9 M-7,2 h9 M-7,6.500 h9 M-7,11 h9" stroke="#8793AC" stroke-width="1.700" stroke-linecap="round"/></g>'; };
  var stand = function (u, v, who, name, dy, op, f, c) { var p = h.at(R, u, v); return k.solid(draw('Figure', p[0], p[1], R.f, Object.assign({}, who, f)) + (c || ''), op, k.halo(p[0], p[1], 28 * R.f, 13 * R.f)) + h.tag(name, p[0] - 40, p[1] + dy, op); };
  // the road and the sheet; pts: the points of the five rows with their moments
  var drive = function (road, title, pts, so) { var X = 780, W = 404;
    var s = h.room('StopStreet', R, o(0)) + road;
    s += part('<rect class="hl" x="' + (X - 7) + '" y="109" width="' + (W + 14) + '" height="382" rx="18"/>' + k.paper(X, 116, W, 368, title, NAVY), KP(so));
    return s + SH.map(function (q, i) { var y = 216 + i * 56; return w.txt(X + 26, y, q, so, i === 4 ? B : {}) + part('<circle cx="' + (X + 350) + '" cy="' + (y - 8) + '" r="19" fill="' + (pts[i][0] ? '#DDEFE2' : '#F6DDD5') + '"/>' + text(X + 350, y, String(pts[i][0]), { a: 'middle', s: w.bold + ';fill:' + (pts[i][0] ? '#2F6B45' : '#8E4636') }), KP(pts[i][1])); }).join(''); };
  // step 3: the mirror has zero points
  S[3] = function () {
    var s = drive(car('dr3', [2, '@drove', '4@examiner'], ['2@drove', '2@stopped', '2@parked']) + stand(-120, -30, ZOE, 'Zoe', 88, { on: 0, off: '2@drove', now: ['1@zoe'] }) + stand(-46, -30, ASK, 'The examiner', 100, { on: 0, off: '2@drove' }, { flip: 1 })
      + stand(38, -30, ZOE, 'Zoe', 88, { on: 4, wait: '@examiner' }, { mood: 'sad' }) + stand(122, -30, ASK, 'The examiner', 88, { on: 4, now: ['4@examiner'], wait: '@examiner' }, { flip: 1, pose: 'type' }, clip(122, -30, 1)), 'The sheet', [[2, { on: 2, wait: '@drove' }], [2, { on: 2, wait: L(2, '@drove', 200) }], [2, { on: 2, wait: '@stopped' }], [2, { on: 2, wait: '@parked' }], [0, { on: 3, wait: '@mirror' }]], { on: 1, wait: '@test', now: ['4@sheet'] });
    return { s: s + w.card(780, 512, 404, ['8 good points', 'And one zero: not passed'], { on: 4, now: ['4@zero', '4@fail'], wait: '@zero' }, RED), go: { 1: function () { k.fly('dr3', false, [[0, gap(G, E), 1]]); }, 2: function (mv) { trip('dr3', mv, [L(2, '@drove', 0), L(2, '@stopped', -150), L(2, '@parked', 300), L(2, '@parked', -600)]); } } };
  };
  // step 4: no part is empty
  S[4] = function () {
    var s = drive(car('dr4', [2, 0, '3@passed'], ['2@did']) + stand(-120, -30, ZOE, 'Zoe', 88, { on: 0, off: 2, now: ['1@she'] }, { pose: 'type' }, clip(-120, -30)) + stand(44, -30, ZOE, 'Zoe', 88, { on: 3, now: ['3@passed'], wait: '@passed' }), 'The sheet, second drive', [1, 2, 1, 1, 2].map(function (p, i) { return [p, { on: 2, wait: L(2, '@five', 0) + i * 260 }]; }), { on: 1, wait: 0, now: ['1@sheet'] });
    return { s: s + w.card(780, 512, 404, ['Nothing is perfect', 'But no part is empty: passed'], { on: 3, now: ['3@perfect', '3@empty', '3@passed'], wait: '@perfect' }, GREEN), go: { 1: function () { k.fly('dr4', false, [[0, gap(G, E), 1]]); }, 2: function (mv) { trip('dr4', mv, [0, 1100, 1500, 2500]); } } };
  };

  // step 5: the parts
  S[5] = function () { return { s: t.pairs([['A drive', 'A design', 'twenty minutes', 1, '@drive', '@design', '#D8E3F5'], ['The sheet', 'The five parts', 'the same each time', 2, '@sheet', '@parts', '#DDEBDD'], ['The mirror', 'Tests or cost', 'the part that you forget', 3, '@mirror', '@tests', '#F4E2DD'], ['The examiner', 'A script', 'it gives points', 4, '@examiner', '@script', '#E4E8EF'], ['An eye for the drive', 'A person', 'the script sees only words', 5, '@words', '@person', '#E7E0F1']], 'The driving test', 'The design') }; };

  // step 6: five open places
  S[6] = function () {
    var s = '', tr = {}, gx = [180, 410, 640, 870, 1100], G = function (i) { return A({ x: gx[i], y: 250, z: 0 }, T5); }, I = function (i) { return v.on(G(i), { x: 0, y: 54, z: -8 }); }, V = [['60', 'reviews a day'], ['4', 'steps'], ['20', 'old bugs'], ['nothing', 'to post'], ['$0.03', 'one review']], C5 = ['sky', 'violet', 'mint', 'slate', 'slate'], WD = ['@assumptions', '@flow', '@tests', '@failures', '@cost'];
    s += v.scene(v.shade('w6s', 1080, 46, .13) + V.map(function (q, i) { return v.solid('w6b' + i, q[0], 160, 92, C5[i], { d: 66, fs: 32, r: 20, sub: q[1] }); }).join('') + FIVE.map(function (q, i) { return v.glass('w6g' + i, 208, 246, D.txt(0, -80, 25, k.over(['settings', 'pipeline', 'test', 'alarm', 'cost'][i], q, 34), '#17233F', 700), { d: 96, r: 28, e: 7 }); }).join(''), { on: 0 }, 'w6', [2600, '50% 38%']);
    s += [['The numbers you choose', 2, '@numbers'], ['The steps in order', 3, '@order'], ['It works: how do you know?', 4, '@works'], ['What breaks, and then?', 5, '@breaks'], ['A number for one unit', 6, '@number']].map(function (q, i) { return w.card(i < 3 ? 96 + i * 372 : 282 + (i - 3) * 372, i < 3 ? 420 : 500, 344, [q[0]], { on: q[1], now: [q[1] + q[2]], wait: q[2] }); }).join('') + tag(640, 606, 'Example: an assistant that reviews code', { on: 1, now: ['1@code', '1@example'], wait: '@code' });
    tr.w6s = { 0: AT({ x: 640, y: 394, z: -120 }) }; FIVE.forEach(function (q, i) { tr['w6g' + i] = { 0: H0, 1: function () { return v.drop(G(i), L(1, '@five', 0) - 300 + i * 150, 640, 60); } }; tr['w6b' + i] = { 0: H0 }; tr['w6b' + i][i + 2] = function () { return v.drop(I(i), L(i + 2, WD[i], 0) + 200, 640, 80); }; });
    return { s: s, go: D.play(tr, 6) };
  };

  // step 7: the file
  S[7] = function () {
    var s = '', X = 96, W = 1088, R = [['## Assumptions', 2, ['2@headings']], ['- 60 pull requests per day', 3, ['4@guess', '5@sixty']], ['## Flow', 2, ['2@headings']], ['- run the tests, draft comments, a reviewer approves', 3, []], ['## Tests', 2, ['2@headings']], ['- 20 old pull requests with a known bug: find 15', 3, []], ['## Failures', 2, ['2@headings']], ['- model timeout: post nothing', 3, []], ['## Cost', 2, ['2@headings']], ['- about $0.03 per review, $1.80 per day', 3, ['5@cents', '5@eighty']]];
    s += w.ide(X, 106, W, 416, 'code-review.md', { on: 1, now: ['1@file'], wait: '@small' }, 'shortened') + w.src(X + 12, 176, W - 24, 1, '_', { on: 1, off: 2, now: [], wait: '@file' }) + R.map(function (q, i) { return w.src(X + 12, 176 + i * 36, W - 24, i + 1, q[1] === 2 ? K(q[0]) : q[0], { on: q[1], now: q[2], wait: L(q[1], q[1] === 2 ? '@five' : '@writes', 0) + Math.floor(i / 2) * 260 }); }).join('');
    s += w.card(X, 542, 344, ['A guess with a number', 'Better than no number'], { on: 4, now: ['4@guess', '4@better'], wait: '@guess' }) + w.card(468, 542, 344, ['60 × $0.03 = $1.80', 'The cost of one day'], { on: 5, now: ['5@day'], wait: '@cost' }, GREEN) + w.card(840, 542, 344, ['The headings first', 'So nothing is forgotten'], { on: 2, now: ['2@first', '2@forgotten'], wait: '@first' });
    return { s: s, dy: -6 };
  };

  // step 8: ten points, eight points
  S[8] = function () {
    k.dir = 'designs';
    var s = '', X = 96, W = 1088, y = function (i) { return 380 + i * 58; }, cell = function (x, yy, n, op) { return part('<rect x="' + (x - 26) + '" y="' + (yy - 30) + '" width="52" height="42" rx="10" fill="' + (n ? '#DDEFE2' : '#F6DDD5') + '"/>' + text(x, yy, String(n), { a: 'middle', s: w.bold + ';fill:' + (n ? '#2F6B45' : '#8E4636') }), KP(op)); };
    s += w.term(X, 106, W, 180, 'Terminal of Zoe', { on: 1, now: ['1@script'], wait: 0 }) + [['$ uv run python -m cases.score --case code-review --file code-review.md', 1, 0, [], 0], ['code-review: 10/10 pass  assumptions 2  flow 2  tests 2  failures 2  cost 2', 2, 0, [], 0], ['$ uv run python -m cases.score --case code-review --file code-review.md', 3, '@runs', [], 0], ['code-review: 8/10 FAIL   assumptions 2  flow 2  tests 2  failures 2  cost 0', 4, '@eight', ['4@eight', '5@fails'], 1]].map(function (q, i) { return w.cmd(X + 12, 164 + i * 32, W - 24, i === 3 ? q[0].replace('FAIL', '    ') : q[0], { on: q[1], off: i === 3 ? 5 : undefined, now: q[3], wait: q[2] }, 0) + (i === 3 ? w.cmd(X + 12, 260, W - 24, '<tspan fill="#FFA39A">' + q[0] + '</tspan>', { on: 5, now: ['5@fails'], wait: 0 }, 1) : ''); }).join('');
    s += FIVE.map(function (q, i) { return w.txt(330 + i * 176, 332, q, { on: 1, wait: '@part' }, { a: 'middle', c: 'k' }); }).join('') + w.txt(X, y(0), 'Design 1', { on: 2, wait: 0 }, B) + FIVE.map(function (q, i) { return cell(330 + i * 176, y(0), 2, { on: 2, wait: i * 120 }); }).join('') + w.txt(X, y(1), 'No cost', { on: 3, wait: '@takes' }, B) + FIVE.map(function (q, i) { return cell(330 + i * 176, y(1), i === 4 ? 0 : 2, { on: 3, wait: L(3, '@runs', 0) + i * 120 }); }).join('');
    s += w.card(X, 472, 344, ['1 point: a general sentence', '2: what this case needs'], { on: 2, now: ['2@one', '2@two'], wait: '@one' }) + w.card(468, 472, 344, ['Rule 1: 7 points or more', 'Of ten in all'], { on: 1, now: ['1@seven', '4@eight'], wait: '@seven' }) + w.card(840, 472, 344, ['Rule 2: no part has 0', 'So this design fails'], { on: 5, now: ['5@second', '5@zero'], wait: '@second' }, RED) + tag(640, 604, 'Is this design good enough?', { on: 4, off: 5, now: ['4@guess', '4@good'], wait: '@guess' });
    return { s: s };
  };

  // step 9: two halves
  S[9] = function () {
    var s = '', tr = {}, GL = A({ x: 330, y: 262, z: 0, rx: -9, ry: 12 }), GR = A({ x: 950, y: 262, z: 0, rx: -9, ry: -12 }), at = function (g, j) { return v.on(g, { x: 0, y: -34 + j * 72, z: -10 }); };
    s += v.scene(v.shade('n9s', 1060, 46, .13) + v.solid('n9a', 'Read the change', 340, 58, 'violet', { d: 50, fs: 26, r: 15 }) + v.solid('n9b', 'Write a comment', 340, 58, 'violet', { d: 50, fs: 26, r: 15 }) + v.solid('n9c', 'Run the tests', 340, 58, 'sky', { d: 50, fs: 26, r: 15 }) + v.solid('n9d', 'Count', 340, 58, 'sky', { d: 50, fs: 26, r: 15 }) + v.glass('n9l', 460, 290, D.txt(0, -104, 29, k.signed('llm', 'Model: the language', 32), '#17233F', 700), { d: 100, r: 30, e: 8 }) + v.glass('n9r', 460, 290, D.txt(0, -104, 29, k.signed('source', 'Code: the exact work', 32), '#17233F', 700), { d: 100, r: 30, e: 8 }), { on: 0 }, 'n9', [2600, '50% 38%']);
    s += w.card(96, 462, 530, ['A person approves each comment', 'Before the author sees it'], { on: 4, now: ['4@person', '4@approves'], wait: '@person' }, GREEN) + w.card(654, 462, 530, ['A bot for fees', 'Code looks for each fee in a table'], { on: 5, now: ['5@fees', '5@table'], wait: '@bot' }) + tag(640, 608, 'Who does what?', { on: 1, now: ['1@question'], wait: '@question' });
    tr.n9s = { 0: AT({ x: 640, y: 436, z: -110 }) }; tr.n9l = { 0: H0, 1: function () { return v.slide(GL, L(1, '@model', 0) - 300, 660, -240); } }; tr.n9r = { 0: H0, 1: function () { return v.slide(GR, L(1, '@code', 0) - 300, 660, 240); } };
    [['n9a', GL, 0, 2, '@reads'], ['n9b', GL, 1, 2, '@writes'], ['n9c', GR, 0, 3, '@runs'], ['n9d', GR, 1, 3, '@counts']].forEach(function (q) { var i = ['n9a', 'n9c', 'n9b', 'n9d'].indexOf(q[0]), W9 = { x: 226 + i * 276, y: 486, z: 30, s: .76 }; tr[q[0]] = { 0: H0, 1: function () { return v.slide(W9, L(1, '@question', 0) + i * 160, 600, -120); } }; tr[q[0]][q[3]] = function () { var a = L(q[3], q[4], 0), e = at(q[1], q[2]); return [[0, W9], [a, W9, v.IO], [a + 700, e]]; }; });
    return { s: s, go: D.play(tr, 5) };
  };
})();
