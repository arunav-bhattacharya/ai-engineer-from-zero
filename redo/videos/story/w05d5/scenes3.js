/* Steps 6 to 8: from a text to three numbers, the rule (multiply at each place, add), and the scores of three pages by hand. labs/w05/score_steps.py */
(function () {
  var k = KIT, S = k.S, w = k.work, e = k.v5, n = k.nums, C = n.C, KP = w.KP, part = k.part, text = k.text, L = k.when, B = e.B, M = e.M;

  // step 6: a text, the model, a list; then the rule with the numbers 1 and 0
  S[6] = function () {
    var T = e.lists({ y: 262, w: 640, head: 50, rh: 50, rows: ['Text 1', 'Text 2'], yE: 470, yR: 540 }), s = '', V = [[1, 1, 0], [1, 0, 0]], t3 = { on: 3, wait: '@three' };
    s += w.card(96, 112, 330, ['A help page', 'AutoPay runs 2 days ...'], { on: 0, now: ['1@page', '2@text'] });
    s += w.ar('M440,160 H492', [506, 160], { on: 1, off: 2, wait: '@number' }) + e.open(574, 160, { on: 1, off: 2, wait: '@number' }, 112) + w.txt(650, 168, 'Its score', { on: 1, off: 2, wait: '@number' }, B);
    s += w.ar('M440,152 H490', [504, 152], { on: 2, wait: '@model' }) + part('<rect class="hl" x="510" y="102" width="100" height="100" rx="26"/>' + k.known('embedding', 560, 152, 84), KP({ on: 2, now: ['2@embedding'], wait: 0 })) + w.txt(560, 228, 'Embedding model', { on: 2, wait: 0 }, M);
    s += w.ar('M622,152 H668', [682, 152], { on: 2, wait: '@vector' }) + part('<rect class="hl" x="690" y="126" width="498" height="52" rx="10"/>' + e.strip(698, 152, 24, 16.4), KP({ on: 2, now: ['2@list', '3@real'], wait: '@vector' })) + w.txt(698, 216, 'A vector: a list of numbers', { on: 2, wait: '@list' }, B) + w.txt(1184, 216, 'Hundreds', { on: 3, wait: '@hundreds' }, { a: 'end' });
    // the question goes the same way
    var q2 = { on: 2, off: '3@three', wait: '@each' }, g2 = { on: 0, off: '3@three' };
    s += w.card(96, 282, 330, ['The question', 'When does automatic ...'], Object.assign({ now: ['2@text'] }, g2)) + w.ar('M440,322 H490', [504, 322], q2) + part(k.known('embedding', 560, 322, 84), KP(q2)) + w.txt(560, 398, 'The same model', q2, M) + w.ar('M622,322 H668', [682, 322], q2) + part(e.strip(698, 322, 24, 16.4, 4), KP({ on: 2, off: '3@three', wait: '@vector' }));
    s += T.sheet(t3) + T.colhl(1, ['4@numbers'], { on: 3 }) + T.colhl(2, ['4@same'], { on: 3 }) + T.colhl(3, ['4@place'], { on: 3 }) + T.names(t3, [['6@both'], ['6@texts']]) + [0, 1, 2, 3].map(function (c) { return T.head(c, t3); }).join('') + V.map(function (v, r) { return T.row(r, v, function (i) { return { on: 3, wait: L(3, '@three', 0) + 200 + (r * 3 + i) * 110 }; }); }).join('');
    s += w.ltag('Only three: easy to check', 780, 300, { on: 3, off: 4, now: ['3@check'], wait: '@three' });
    s += w.ltag('1. Multiply at the same place', 780, 316, { on: 4, now: ['4@multiply', '5@multiply'], wait: '@multiply' }) + w.ltag('2. Add the results', 780, 374, { on: 4, now: ['4@add', '7@sum'], wait: '@add' });
    s += T.ring(0, 1, { on: 5, off: '5@but', wait: '@one' }) + T.ring(1, 1, { on: 5, off: '5@but', wait: '@one#2' }) + T.ring(0, 2, { on: 5, off: 6, wait: '@one#4' }) + T.ring(1, 2, { on: 5, off: 6, wait: '@zero' });
    s += T.prod(1, '1 × 1', 1, 5, '@one', '@one#3') + T.prod(2, '1 × 0', 0, 5, '@one#4', '@zero#2');
    s += w.tag('Both high: points', 316, 606, { on: 6, now: ['6@high'], wait: '@many' }) + w.tag('One is zero: no points', 586, 606, { on: 6, now: [], wait: '@only' });
    s += T.prod(3, '0 × 0', 0, 7, 0, 250) + T.sum(1, 7, '@collects', '@all') + w.txt(906, 549, 'All points together', { on: 7, wait: '@points' }, B);
    return { s: s };
  };

  // the table of steps 7 and 8, always at the same place
  var ROWS = ['Question', 'Page A', 'Page B', 'Page C'], T0 = function () { return e.lists({ y: 112, w: 1088, score: 1, rows: ROWS, yE: 452, yR: 524 }); };
  var rules = function (n1, n2) { return w.ltag('1. Multiply', 96, 452, { on: 0, now: n1 }) + w.ltag('2. Add', 96, 524, { on: 0, now: n2 }); };

  // step 7: the question and page A, place by place
  S[7] = function () {
    var T = T0(), s = '', z = function (i) { return { on: 2, wait: ['@eight', '@six', '@zero#3'][i] }; }, za = function (i) { return { on: 3, wait: ['@six', '@eight', '@zero#3'][i] }; };
    s += T.sheet({ on: 0 }) + T.names(function (r) { return { on: 1, wait: r ? L(1, '@three', 0) + r * 180 : '@one#2' }; }, [['2@question'], ['3@page', '8@page']]) + [0, 1, 2, 3].map(function (c) { return T.head(c, { on: 0 }); }).join('') + T.head(4, { on: 1, wait: '@pages' });
    s += [1, 2, 3].map(function (r) { return T.ask(r, 4, { on: 1, off: r === 1 ? '8@nine' : 99, wait: L(1, '@pages', 0) + r * 150 }) + T.bar(r, 0, { on: 1, wait: L(1, '@pages', 0) + r * 150 }); }).join('');
    s += T.row(0, e.V[0], z) + T.row(1, e.V[1], za) + rules(['4@times', '5@times', '6@times'], ['7@add']);
    s += T.pair(1, 1, { on: 4, off: 5, wait: '@first' }) + T.pair(1, 2, { on: 5, off: 6, wait: '@second' }) + T.pair(1, 3, { on: 6, off: 7, wait: '@third' });
    s += T.prod(1, '0.8 × 0.6', 0.48, 4, '@times', '@four') + T.prod(2, '0.6 × 0.8', 0.48, 5, '@times', '@four') + T.prod(3, '0 × 0', 0, 6, '@times', '@is');
    s += T.plus(7, '@add') + e.open(T.SX, T.yR, { on: 7, off: '8@nine', wait: '@points' }) + T.res('0.96', 8, '@nine') + T.chip(1, 4, '0.96', { on: 8, wait: '@nine+500' }) + T.bar(1, .96, { on: 8, wait: '@nine+500' });
    s += w.ltag('The question and page A', 220, 598, { on: 8, now: ['8@question'], wait: '@question' });
    return { s: s };
  };

  // step 8: page B, page C, and the three scores
  S[8] = function () {
    var T = T0(), s = '', b = { on: 0 };
    s += T.sheet(b) + T.names(b, [['6@question'], ['8@closest'], ['1@page', '7@page'], ['4@page', '6@page', '7@only']]) + [0, 1, 2, 3, 4].map(function (c) { return T.head(c, b); }).join('') + T.row(0, e.V[0], b) + T.row(1, e.V[1], b) + T.chip(1, 4, '0.96', b) + T.bar(1, .96, b) + T.bar(2, 0, b) + T.bar(3, 0, b) + rules(['3@times', '5@times'], ['3@is', '7@only']);
    s += T.row(2, e.V[2], function (i) { return { on: 1, wait: ['@one', '@zero', '@zero#2'][i] }; }) + T.ask(2, 4, { on: 0, off: '3@eight#2' }) + T.ask(3, 4, { on: 0, off: '7@three' }) + T.ring(2, 4, { on: 1, off: 2, wait: '@what' });
    s += T.pair(2, 1, { on: 2, off: 4, wait: '@first' }) + T.prod(2, '0.6 × 0', 0, 2, '@other', '@zero', 4) + T.prod(3, '0 × 0', 0, 2, '@other', '@zero', 4);
    s += T.prod(1, '1 × 0.8', 0.8, 3, '@one', '@eight#2', 4) + T.sum('0.80', 3, '@eight#2+150', '@eight#2+300', 4) + T.chip(2, 4, '0.80', { on: 3, wait: '@eight#2+450' }) + T.bar(2, .8, { on: 3, wait: '@eight#2+450' });
    s += T.row(3, e.V[3], function (i) { return { on: 4, wait: ['@zero', '@six', '@eight'][i] }; });
    s += T.pair(3, 1, { on: 5, off: '5@then', wait: '@first' }) + T.prod(1, '0 × 0.8', 0, 5, '@first', '@gives') + T.pair(3, 2, { on: 5, off: 6, wait: '@then' }) + T.prod(2, '0.6 × 0.6', 0.36, 5, '@times', '@three');
    s += T.ring(3, 3, { on: 6, off: 7, wait: '@high' }) + T.ring(0, 3, { on: 6, off: 7, wait: '@question' }) + T.prod(3, '0.8 × 0', 0, 6, '@but', '@nothing');
    s += T.sum('0.36', 7, '@page', '@three') + T.chip(3, 4, '0.36', { on: 7, wait: '@three+400' }) + T.bar(3, .36, { on: 7, wait: '@three+400' });
    s += w.ltag('Page A is the closest one', 220, 598, { on: 8, now: ['8@closest'], wait: '@closest' }) + w.ltag('This sum is the dot product', 720, 598, { on: 8, now: ['8@dot'], wait: '@sum' });
    return { s: s };
  };
})();
