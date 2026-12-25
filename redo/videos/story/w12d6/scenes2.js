/* Steps 9 to 16: the new database, the flaky task, three times parking, two scores, the margin, the growing set, the rules, the task. */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP, tok = k.tok;
  var db = function (x, y, p) { return part('<g transform="translate(' + x + ' ' + y + ') scale(3.6)"><path d="M-8,-6 V6.5 a8,3 0 0 0 16,0 V-6" fill="#DCE5F4" stroke="#6E86AB" stroke-width=".5"/><ellipse cx="0" cy="-6" rx="8" ry="3" fill="#fff" stroke="#6E86AB" stroke-width=".5"/></g>', KP(p)); };
  S[9] = function () {
    var s = '', X = [96, 470, 844], W = 340;
    X.forEach(function (x, i) { var p = Object.assign(o('1@new'), { wait: k.when(1, '@new') + i * 300 }); s += h.paper(x, 112, W, 170, 'Trial ' + (i + 1), C.sand, o(0, '1@trial')) + db(x + 70, 226, p) + h.txt(x + 120, 236, 'new database', p); });
    s += h.paper(96, 330, 526, 210, '1. Checks in code', C.teal, o('2@code', '.')) + h.badge(140, 438, 1, o('2@cost')) + h.txt(170, 446, 'cost nothing', o('2@cost')) + h.badge(140, 494, 1, o('2@same')) + h.txt(170, 502, 'always the same verdict', o('2@same'));
    s += h.paper(658, 330, 526, 210, '2. A second model as judge', C.plum, o('3@second', '.')) + h.net(738, 456, .62, '', o('3@second', '3@model')) + h.txt(830, 446, 'Do the facts come', o('3@facts')) + h.txt(830, 482, 'from the cited page?', o('3@page'));
    s += h.tag('First compare it with the labels of Zoe', 921, 596, o('4@compare', '.'));
    return { s: s };
  };
  S[10] = function () {
    var s = h.person('Zoe', 150, 430, 1.45, o(0, '2@zoe'), {}), X = [280, 594, 908], W = 276;
    s += h.paper(280, 112, 904, 140, 'Task: order-number', C.sand, o(0, '1@task 3@task')) + h.txt(306, 218, '"My order 1234-5678-9012-3456 is late. What do I owe City Power?"', o(0));
    X.forEach(function (x, i) { var w = ['3@passes', '3@times', '3@fails'][i]; s += h.paper(x, 290, W, 190, 'Trial ' + (i + 1), C.grey, o('2@three', i === 2 ? '3@fails' : '3@passes')) + h.sq(x + 66, 416, 56, i < 2, o(w)) + h.b(x + 114, 426, i < 2 ? 'pass' : 'fail', o(w)); });
    s += h.tag('Three times each', 1070, 146, o('2@three', '.')) + h.tag('Is it a pass?', 520, 556, o('5@pass', '.')) + h.tag('Or a fail?', 940, 556, o('5@fail', '.'));
    return { s: s };
  };
  S[11] = function () {
    var s = '', X = [250, 640, 1030];
    X.forEach(function (x, i) { var w = ['2@two', '2@two', '2@over'][i]; s += h.obj('ParkBay', x, 250, 1.62, o(0, w + (i < 2 ? ' 3@one' : '')), { over: i === 2 }, 30, 14) + h.b(x - 20, 396, ['First time', 'Second time', 'Third time'][i], o(0), 'middle') + h.badge(x + 90, 388, i < 2, o(w)); });
    s += h.card(96, 450, 526, ['Can she park?', 'at least one time'], o(0, '3@park')) + h.b(596, 506, 'Yes', o('3@yes'), 'end') + h.card(658, 450, 526, ['Does she park well each time?', 'all three times'], o(0, '4@well 5@second')) + h.b(1158, 506, 'No', o('4@no'), 'end');
    s += h.tag('On a real street: one try', 921, 600, o('5@street', '.'));
    return { s: s };
  };
  S[12] = function () {
    var s = '', i, j, X = 96, w = 47.5;
    s += h.b(X, 134, '23 tasks, three trials each', o(0));
    for (i = 0; i < 23; i++) for (j = 0; j < 3; j++) s += h.sq(X + 20 + i * w, 176 + j * 44, 38, i < 20 || (i === 20 && j < 2), o(0));
    s += part('<rect x="' + (X + 20 * w - 5) + '" y="150" width="50" height="142" rx="9" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', KP(o('6@difference'))) + h.tag('order-number', X + 20 * w + 20, 326, o('6@order', '.'));
    s += h.paper(X, 366, 526, 170, 'pass@3: one of three is enough', C.sand, o('2@first', '.')) + h.bar(X + 26, 456, 440 * .91, 44, '#C9B08F', '91%', o('5@other', '.')) + h.tag('For drafts', 266, 584, o('2@drafts', '.')) + h.b(122, 488, '21 of 23 tasks', o('2@counts', '', 5));
    s += h.paper(658, 366, 526, 170, 'pass^3: all three must pass', NAVY, o('3@strict', '3@strict 4@strict')) + h.bar(684, 456, 440 * .87, 44, NAVY, '87%', o('5@eighty', '.')) + h.tag('For customers: they get one try', 921, 584, o('4@customer', '.')) + h.b(684, 488, '20 of 23 tasks', o('3@counts', '', 5));
    return { s: s };
  };
  S[13] = function () {
    var s = '', X = 96, y0 = 356, P = [[90, 'one pass', '2@nine'], [81, 'two in a row', '3@three'], [73, 'three in a row', '3@seventy']];
    s += h.paper(X, 112, 1088, 310, 'A task that passes 9 times in 10', C.teal, o(0, '1@strict 2@task'));
    P.forEach(function (q, i) { var x = 240 + i * 330, H = q[0] * 1.72; s += h.bar(x, y0 - H, 120, H, ['#B9C5DA', '#8DA3C4', NAVY][i], '', o(q[2], '.')) + h.b(x + 140, y0 - H + 28, 'about '.slice(0, i === 2 ? 6 : 0) + q[0] + '%', o(q[2])) + h.txt(x + 60, y0 + 38, q[1], o(q[2]), { a: 'middle' }); });
    var U = 900, Z = 190, px = function (v) { return Z + U * v / 100; };
    s += part('<path d="M' + Z + ',520 H' + (Z + U) + '" stroke="#D3D8E3" stroke-width="8" stroke-linecap="round"/>' + text(Z, 562, '0%', { a: 'middle' }) + text(Z + U, 562, '100%', { a: 'middle' }), KP(o(0)));
    s += part('<path d="M' + px(73) + ',520 H' + px(100) + '" stroke="#8DA3C4" stroke-width="16" stroke-linecap="round"/>', KP(o('5@fourteen'))) + part('<circle cx="' + px(87) + '" cy="520" r="14" fill="' + NAVY + '" stroke="#fff" stroke-width="2.4"/>', KP(o('4@twenty'))) + h.b(px(87), 484, '87%', o('4@twenty'), 'middle') + h.tag('Margin: about 14 points up or down', px(68), 600, o('5@points', '4@margin 5@points'));
    s += h.b(Z, 484, 'The strict score of 23 tasks', o('4@twenty'));
    return { s: s };
  };
  S[14] = function () {
    var s = h.person('Zoe', 640, 262, 1.35, o(0, '2@person'), {}), Y = 160;
    s += h.paper(96, Y, 370, 210, 'Real conversations', C.sand, o(0, '2@real')) + h.skel(122, Y + 98, [290, 210, 260, 180], o(0), 0, 26) + part('<rect x="112" y="' + (Y + 136) + '" width="330" height="30" rx="7" fill="none" stroke="' + h.RED + '" stroke-width="2.6"/>', KP(o('3@surprise')));
    s += h.ar('M478,260 H556', [568, 260], o('2@reads')) + h.tag('Every week', 640, 354, o('2@week', '.')) + h.ar('M712,260 H790', [802, 260], o('3@becomes')) + h.tag('A surprise', 752, 126, o('3@surprise', '.'));
    s += h.paper(816, Y, 368, 210, 'The test set', C.teal, o(0, '1@set 3@set')) + h.txt(842, Y + 106, '23 tasks', o(0)) + h.b(842, Y + 156, '+ 1 new task', o('3@task')) + h.tag('Only what Zoe thought of', 1000, 116, o('1@thought', '.', '3@each'));
    s += h.paper(96, 416, 1088, 170, 'The cost of one run', NAVY, o('4@cost', '.')) + h.b(122, 526, '23 tasks × 3 trials = 69 turns', o('4@sixty')) + h.txt(560, 526, 'local model qwen3.5:9b', o('5@local')) + h.b(1158, 526, '$0.0', o('5@nothing'), 'end');
    return { s: s };
  };
  S[15] = function () {
    var s = h.street() + h.man(h.TEACH, -86, 48, o(0, ''), {}) + h.man('Zoe', -34, 48, o(0, '1@zoe 2@she'), {}) + h.car(-42, 8, o(0, '')), X = 700, W = 484;
    s += h.tag('Zoe', 306, 610, o(0, '1@zoe')) + h.tag('Teacher', 190, 610, o(0, '')) + h.paper(X, 112, W, 480, 'The rules of Zoe', NAVY, o(0, ''));
    [['1. Read first', '2@reads'], ['2. Real failures become tasks', '2@failures'], ['3. Grade the result in code', '3@code'], ['4. Run each task three times', '4@three'], ['5. Report the strict score', '4@strict'], ['6. Surprises make the set grow', '5@grows']].forEach(function (q, i) { s += h.row(X, 220 + i * 66, W, q[0], '', o(q[1], '.')); });
    return { s: s };
  };
  S[16] = function () {
    var P = tok.d('$') + ' uv run python -m evals.run_helper ', s = h.person('Zoe', 150, 400, 1.45, o(0), {}) + h.code(260, 112, 924, 'The task', [[P + '--lint', 0, '2@check'], [P + '--trials 3', 0, '2@run']], o(0, '1@task'), 50);
    s += h.paper(260, 330, 924, 180, 'The last line of a real run', C.teal, o('2@run', '2@scores')) + h.mono(286, 432, 'pass^3 87% (margin about +/- 14%)', o('2@keep')) + h.mono(286, 478, 'pass@3 91%   cost $0.0 on qwen3.5:9b', o('2@keep'));
    s += h.tag('Fix the largest cause', 404, 572, o('3@fix', '.')) + h.ar('M561,572 H604', [616, 572], o('3@again')) + h.tag('Run it again', 718, 572, o('3@again', '.')) + h.ar('M822,572 H864', [876, 572], o('3@write')) + h.tag('Write both numbers', 1032, 572, o('3@numbers', '.'));
    return { s: s };
  };
})();
