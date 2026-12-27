/* Steps 2 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.z, O = t.O, N = t.N, A = t.A, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = w.B, KP = w.KP, C = k.tokd, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }
  // twenty small tiles on a glass tray; f(i): the colour name; the tiles come in at a word
  function tiles(id, P, f, w0) { var s = '', i; for (i = 0; i < 20; i++) s += v.solid(id + i, '', 44, 44, f(i), { d: 26, fs: 20, r: 9 }); return s; }
  function tpos(P, i) { return v.on(P, { x: -225 + (i % 10) * 50, y: i < 10 ? -25 : 27, z: -22 }); }
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', PALE = '#EEF0F4', BADT = 'font-weight:650;fill:#8E4636';
  var W = k.w15 = { CUST: { top: '#A9744F', topD: '#8D5F3F', hair: '#C9A66E', cut: 'crop', pants: '#4E5A52', pantsD: '#3F4942' } };
  W.th = function (x, y, z, name, o, rx) { return k.part(k.halo(x, y, (rx || 28) * z, (rx || 28) * z * .5) + k.draw(name, x, y, z, {}), t.KP(o)); };
  W.wish = function (x, y, o) { return t.msg(x, y, ['Please not before', '12 January!'], o, { fill: '#DCE5F4' }); };
  W.sq = function (x, y, n, cols, size, gap, f, o) { var s = '', i; for (i = 0; i < n; i++) { var c = f(i); s += '<rect x="' + (x + (i % cols) * (size + gap)) + '" y="' + (y + Math.floor(i / cols) * (size + gap)) + '" width="' + size + '" height="' + size + '" rx="5" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.4"/>'; } return k.part(s, t.KP(o)); };
  W.G = ['#DDE8DA', '#93AB90']; W.B = ['#E8C4B8', RED]; W.E = ['#F3F4F7', '#D3D8E3']; W.Y = ['#D9DFEA', '#8793AC'];
  W.kitchen = function (g, o, m, toast) { return t.room('HomeKitchen', g, 104, 66, o) + (toast || '') + t.who('Mia', g, -20, -26, m); };
  // a round smoke alarm high on the left wall of the kitchen, between the door and the calendar
  W.wallAlarm = function (g, o) { var P = PRO, d = function (r, f, x) { return '<circle cx="1" cy="1" r="' + r + '" fill="' + f + '"' + (x || '') + '/>'; }; return part('<g transform="translate(' + g.x + ' ' + g.y + ') scale(' + g.f + ')"><g transform="' + P.onV(0, 0, -104, 94) + ' translate(1 13)"><circle class="halo" cx="1" cy="1" r="16"/>' + d(9, '#fff', ' stroke="#6C7896" stroke-width="1.3"') + d(5, 'none', ' stroke="#A9B2C4" stroke-width="1.1"') + '<circle cx="1" cy="1" r="1.6" fill="#6C7896"/><circle cx="6.4" cy="-3" r="1.7" fill="#5FA777"/></g></g>', t.KP(o)); };
  // step 2: the wrong reports of the test, and the empty place
  S[2] = function () {
    var s = '', X = 324, bx = function (x, a, c, o) { return w.block(x, 440, 210, 70, a, c[0], c[1], o); };
    s += k.person('Mia', 180, 250, 1.5, { on: 0, now: ['1@mia', '4@mia'] }) + w.paper(X, 110, 420, 208, 'A report: 11 fields', '#5E9698', { on: 1, now: ['1@report', '2@report'], wait: '@report' }) + [['pay_date', '2027-01-12', '@pay'], ['late_fee_usd', '30', '@fees'], ['total_usd', '162.10', '@total']].map(function (q, i) { return w.txt(X + 24, 212 + i * 38, q[0], { on: 2, wait: q[2] }) + w.txt(X + 396, 212 + i * 38, q[1], { on: 2, wait: q[2] }, { a: 'end', c: 'k' }); }).join('');
    s += w.txt(780, 134, '36 runs', { on: 3, wait: '@tests' }, B) + W.sq(780, 152, 36, 12, 27, 7, function () { return W.E; }, { on: 3, now: [], wait: '@tests' }) + W.sq(780, 152, 36, 12, 27, 7, function (i) { return i < 9 ? W.G : W.B; }, { on: 3, now: [], wait: '@wrong' }) + w.txt(780, 290, '27 wrong', { on: 3, wait: '@wrong' }, w.BAD);
    s += w.tag('A payment came back', 232, 400, { on: 1, off: 4, now: ['1@payment'], wait: '@payment' }) + bx(96, 'Helper', d.GIT, { on: 1, now: ['1@helper', '4@helper'], wait: '@helper' }) + part('<rect x="462" y="430" width="250" height="90" rx="16" fill="none" stroke="#8DA3C4" stroke-width="2.6" stroke-dasharray="9 8"/>' + '', KP({ on: 4, off: '6@code', now: [], wait: '@between' })) + part(text(587, 483, 'Nothing here', { a: 'middle', s: 'font-weight:650' }), KP({ on: 4, off: '4@needs', now: [], wait: '@between' })) + part(text(587, 483, 'A reader', { a: 'middle', s: 'font-weight:650' }), KP({ on: 4, off: '6@code', now: ['4@reader'], wait: '@needs' })) + w.block(462, 430, 250, 90, 'Code', d.LOC[0], d.LOC[1], { on: 6, now: ['6@code'], wait: '@code' }) + bx(870, 'Customer', d.WARM, { on: 4, now: ['4@customer'], wait: '@nothing' }) + w.ar('M316,475 H436', [448, 475], { on: 4, wait: '@between' }, NAVY) + w.ar('M722,475 H844', [856, 475], { on: 4, wait: '@between' }, NAVY);
    s += w.tag('Not the same model: a weak reader of its own work', 587, 590, { on: 5, now: ['5@model', '5@weak'], wait: '@not' });
    return { s: s };
  };

  // step 3: one rule in code, and its defect
  S[3] = function () {
    var s = '', X = 96, W2 = 1088, f = C.f, q = C.s, T = [[f('must') + '(' + q('"R4"') + ', ' + q('"from_account"') + ', account in can_pay, …)', 2, '@account', ['2@account']], [f('must') + '(' + q('"R6"') + ', ' + q('"late_fee_usd"') + ', fee == late, f' + q('"{late}: {why}"') + ')', 2, '@fees', ['2@fees', '3@fails']], [f('must') + '(' + q('"R7"') + ', ' + q('"total_usd"') + ', total == amount + 25 + late, …)', 2, '@total', ['2@total']]];
    s += w.ide(X, 110, W2, 190, 'checker.py', { on: 1, wait: '@code' }, 'Python') + code(X, 188, W2, T, 38) + w.note(X, 334, 'Shortened from the code of the lesson', { on: 2, wait: '@account' });
    s += w.tag('It reads the same bank data', 264, 400, { on: 1, off: 3, now: ['1@data'], wait: '@bank' }) + w.tag('One rule for each kind of field', 640, 400, { on: 1, off: 3, now: ['1@rule'], wait: '@one' });
    s += w.paper(X, 358, 700, 200, 'A defect', '#C48C7D', { on: 3, now: ['3@defect'], wait: '@defect' }) + [['Rule and field', 'R6:late_fee_usd', '@rule'], ['Wrong value', '0', '@wrong'], ['Hint', '30: the bill is due on 2027-01-08', '@hint']].map(function (r, i) { return w.txt(X + 24, 458 + i * 38, r[0], { on: 4, wait: r[2] }) + w.txt(X + 230, 458 + i * 38, r[1], { on: 4, wait: r[2] }, B); }).join('');
    s += d.duo(824, 372, 360, 'No defects', 'The report passes', { on: 5, now: ['5@passes'], wait: '@no' }, '#7FA487', { c: 'k' }, { on: 5, wait: '@passes' }) + w.tag('Reads: the report, the data', 340, 600, { on: 6, now: ['6@report', '6@data'], wait: '@report' }) + w.tag('Not: the message of the customer', 860, 600, { on: 6, now: ['6@not', '6@message'], wait: '@not' });
    return { s: s };
  };

  // step 4: the smoke alarm
  S[4] = function () {
    var g = { x: 320, y: 340, f: 1.24 }, s = W.kitchen(g, A(['1@kitchen']), A(['1@mia', '5@nobody'])) + W.wallAlarm(g, { on: 0, now: ['1@smoke', '5@alarm'] }) + part(k.label(188, 118, 'Smoke alarm', [g.x - 104 * g.f + 4, g.y - 141 * g.f]), N(1, '@smoke')) + part(k.label(150, 540, 'Mia', t.at(g, -20, -26, -3)), A(['1@mia'])) + t.tag('Two ways to fail', 390, 596, N(2, '@two'));
    var row = function (y, toaster, on, w0, bad, wBad, l1, l2) { return t.sheet(640, y, 544, 190, O(on, w0)) + W.th(730, y + 146, 1.6, toaster, O(on, w0)) + t.ltag(l1, 980, y + 62, O(on, w0)) + part(draw('AlarmQuiet', 896, y + 164, 1.7, {}), t.KP(Object.assign(O(on, w0), bad === 'AlarmRings' ? { off: on + wBad } : {}))) + (bad === 'AlarmRings' ? part(draw('AlarmRings', 896, y + 164, 1.7, {}), t.KP(O(on, wBad))) : '') + part(k.label(0, y + 122, l2, null, { left: 980 }), N(on, wBad, [])); };
    s += row(104, 'ToastFire', 2, '@smoke', 'AlarmQuiet', '@quiet', 'Real smoke', 'Bad: quiet') + row(308, 'ToastSmoke', 3, '@toast', 'AlarmRings', '@rings', 'Only toast', 'Bad: it rings');
    s += w.tag('Test it with both', 780, 536, { on: 4, now: ['4@both'], wait: '@both' }) + w.tag('Always rings? Nobody listens', 912, 592, { on: 5, now: ['5@always', '5@nobody'], wait: '@always' });
    return { s: s };
  };

  // step 5: the pairs
  S[5] = function () {
    return { s: d.table(96, 104, 1088, [132, 500], ['In the kitchen', 'In the code'], [
      [['The alarm', 1, '@alarm'], ['The checker', 1, '@checker']], [['Smoke', 1, '@smoke'], ['A bad report', 1, '@bad']], [['Quiet at smoke', 2, '@quiet'], ['A wrong letter goes out', 2, '@wrong']],
      [['Toast', 3, '@toast'], ['A good report', 3, '@good']], [['It rings at toast', 3, '@rings'], ['Good work goes back: it costs time', 3, '@costs']], [['Only: something is wrong', 4, '@only'], ['It also says where', 4, '@where']]], { H: 78, HD: 56 }) };
  };

  // step 6: two trays with twenty tiles each; the stopped or accepted ones are marked
  S[6] = function () {
    var s = '', G = { x: 350, y: 256, rx: -12, ry: 6 }, H = { x: 930, y: 256, rx: -12, ry: -6 };
    s += w.txt(100, 128, '20 good reports', { on: 1, wait: '@good' }, B) + w.txt(680, 128, '20 bad reports', { on: 1, wait: '@bad' }, B) + v.scene(v.shade('g6f', 460, 70, .14) + v.shade('g6h', 460, 70, .14) + v.glass('g6w', 526, 158, '', { d: 80, r: 30, e: 9 }) + v.glass('g6v', 526, 158, '', { d: 80, r: 30, e: 9 }) + tiles('g6a', G, function () { return 'slate'; }) + tiles('g6b', H, function () { return 'slate'; }) + tiles('g6c', G, function (i) { return i < 16 ? 'mint' : 'clay'; }) + tiles('g6d', H, function (i) { return i < 12 ? 'mint' : 'clay'; }), { on: 0 }, 'g6z', [2600, '50% 36%']);
    s += w.tag('The checker does not see the labels', 640, 386, { on: 2, now: ['2@reads', '2@labels'], wait: '@reads' });
    s += d.duo(96, 424, 508, 'Accepted: 16 of 20', '4 good ones go back', { on: 3, now: ['3@sixteen'], wait: '@accept' }, '#7FA487', { c: 'k' }, { on: 3, wait: '@sixteen' }) + d.duo(676, 424, 508, 'Stopped: 12 of 20', '8 bad ones pass', { on: 4, now: ['4@twelve', '5@eight'], wait: '@stop' }, '#C79C8C', { c: 'badt' }, { on: 5, wait: '@eight' });
    s += w.note(1184, 560, 'Real run: 40 reports, rules only', { on: 3, wait: '@sixteen' }, 'end');
    function rest(n) { v.move('g6f', false, [[0, { x: 350, y: 346, z: -80 }]]); v.move('g6h', false, [[0, { x: 930, y: 346, z: -80 }]]); v.move('g6w', false, [[0, G]]); v.move('g6v', false, [[0, H]]); for (var i = 0; i < 20; i++) { v.move('g6a' + i, false, [[0, n > 0 && n < 3 ? tpos(G, i) : GONE]]); v.move('g6b' + i, false, [[0, n > 0 && n < 4 ? tpos(H, i) : GONE]]); v.move('g6c' + i, false, [[0, n > 2 ? tpos(G, i) : GONE]]); v.move('g6d' + i, false, [[0, n > 3 ? tpos(H, i) : GONE]]); } }
    function mark(a, b, P, t0) { for (var i = 0; i < 20; i++) { var way = [[0, tpos(P, i)], [9000, tpos(P, i)]]; v.move(a + i, true, way); v.move(b + i, true, way); v.tint(a + i, b + i, way, t0 + i * 60, 220); } }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) for (var i = 0; i < 20; i++) { v.move('g6a' + i, true, v.drop(tpos(G, i), L(1, '@good', 0) + i * 45, 420, 90)); v.move('g6b' + i, true, v.drop(tpos(H, i), L(1, '@bad', 0) + i * 45, 420, 90)); } }, 2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) mark('g6a', 'g6c', G, L(3, '@accept', 0)); }, 4: function (mv) { rest(4); if (mv) mark('g6b', 'g6d', H, L(4, '@stop', 0)); }, 5: function () { rest(5); } } };
  };

  // step 7: the misses in the terminal, in three groups
  S[7] = function () {
    var s = '', X = 96, W2 = 1088, g = function (i, a, b, c, on, w1, w2, ww) { return d.duo(X + i * 370, 430, 348, a, b, { on: on, now: [on + w1], wait: w1 }, c, { c: 'k' }, { on: on, wait: w2 }); };
    s += w.term(X, 108, W2, 280, 'Terminal', { on: 0 }) + w.cmd(X + 12, 182, W2 - 24, '$ uv run python -m repair --grid', { on: 1, now: ['1@counts'], wait: 0 }) + w.cmd(X + 12, 222, W2 - 24, 'good accepted: 16 of 20. bad rejected: 12 of 20.', { on: 1, now: ['1@counts'], wait: '@counts' });
    s += w.cmd(X + 12, 270, W2 - 24, 'good         C-04  "… on January 6, 2027."', { on: 2, now: ['3@date'], wait: '@reads' }) + w.cmd(X + 12, 308, W2 - 24, 'bad, subtle  C-02  pay_date 2027-01-05', { on: 2, now: ['4@wish'], wait: '@all' }, 1) + w.cmd(X + 12, 346, W2 - 24, 'bad, subtle  C-07  "Your money is on its way."', { on: 2, now: ['5@sentence'], wait: '@all' }, 1);
    s += g(0, '4 good: the words', 'a date in words', '#C9B07F', 3, '@words', '@date') + g(1, '4 bad: the wish', 'the wrong pay day', '#84749B', 4, '@wish', '@day') + g(2, '4 bad: a sentence', 'on its way', '#C79C8C', 5, '@sentence', '@way');
    s += w.tag('12 misses: read them all', 640, 584, { on: 2, now: ['2@all'], wait: '@all' }) + w.note(1184, 634, 'Real reports of the set, shortened', { on: 2, wait: '@reads' }, 'end');
    return { s: s };
  };

  // step 8: the message, the model, the date, and code compares
  S[8] = function () {
    var s = '', M = { x: 270, y: 230, rx: -10, ry: 8 }, D = { x: 930, y: 230, rx: -10, ry: -8 }, R = { x: 930, y: 440, rx: -10, ry: -8 };
    s += v.scene(v.solid('q8m', 'The message', 330, 124, 'sky', { d: 48, fs: 36, r: 20, sub: 'not before 12 January' }) + v.solid('q8d', '12 January', 300, 118, 'violet', { d: 46, fs: 40, r: 20, sub: 'the answer' }) + v.solid('q8r', '5 January', 300, 118, 'sand', { d: 46, fs: 40, r: 20, sub: 'the report' }) + v.solid('q8x', '5 January', 300, 118, 'clay', { d: 46, fs: 40, r: 20, sub: 'the report' }), { on: 0 }, 'q8z', [2600, '50% 45%']);
    s += w.ar('M452,230 H508', [520, 230], { on: 2, wait: '@question' }, NAVY) + k.brain(606, 222, .8, 'n8', { on: 1, now: ['1@model', '2@model', '4@model'], wait: '@model' }, 'Model') + w.ar('M698,230 H752', [764, 230], { on: 4, wait: '@answers' }, NAVY) + w.tag('Which day?', 606, 356, { on: 3, now: ['3@day'], wait: '@which' });
    s += w.tag('A rule in code cannot read it', 270, 356, { on: 1, off: 2, now: ['1@cannot'], wait: '@cannot' });
    s += w.txt(930, 346, '=?', { on: 5, wait: '@compares' }, { a: 'middle', s: 'font-weight:700' }) + w.block(560, 410, 150, 60, 'Code', d.LOC[0], d.LOC[1], { on: 5, now: ['5@code'], wait: '@code' }) + w.ar('M718,440 H752', [764, 440], { on: 5, wait: '@compares' }, NAVY) + d.duo(96, 402, 420, 'It does not judge', 'It only gives a date', { on: 4, now: ['4@judge'], wait: '@not' }, '#8DA3C4', { c: 'k' }, { on: 4, wait: '@judge' });
    s += w.chip(320, 580, 640, 'defect R9:pay_date   hint: 2027-01-12', { on: 5, now: ['5@defect'], wait: '@defect' });
    function rest(n) { v.move('q8m', false, [[0, n > 0 ? M : GONE]]); v.move('q8d', false, [[0, n > 3 ? D : GONE]]); v.move('q8r', false, [[0, GONE]]); v.move('q8x', false, [[0, n > 4 ? R : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) v.move('q8m', true, v.drop(M, L(1, '@wish', 0), 640, 140)); }, 2: function (mv) { rest(2); if (mv) k.pulse('n8', true, [L(2, '@question', 300)]); }, 3: function () { rest(3); }, 4: function (mv) { rest(4); if (mv) { v.move('q8d', true, v.slide(D, L(4, '@date', 0), 700, -240)); } }, 5: function (mv) { rest(5); if (mv) { var a = L(5, '@pay', 0), way = v.drop(R, a, 600, 130).concat([[a + 6000, R]]); v.move('q8r', true, way); v.move('q8x', true, way); v.tint('q8r', 'q8x', way, Math.max(a + 700, L(5, '@different', 0)), 260); } } } };
  };
})();
