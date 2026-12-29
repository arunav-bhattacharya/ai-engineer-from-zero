/* Steps 2 to 8 */
(function () {
  var k = KIT, m = k.my, S = k.S, h = k.h, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, B = w.B, KP = w.KP, C = k.tokd, OLI = k.CAST.Olivia, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }

  // step 2: the report, the saved photo, the answer
  S[2] = function () {
    var s = '', X = 324, W = 860;
    s += k.person('Olivia', 180, 250, 1.5, { on: 0, now: ['1@olivia'] }) + w.issue(X, 110, W, 132, 'Wrong amount from a photo', 318, { on: 1, now: ['1@report'], wait: '@report' }, { by: 'support', repo: 'billbird / app' });
    s += w.txt(X, 296, 'The saved photo', { on: 2, wait: '@saved' }, B) + h.photo(X, 316, 100, 62, { on: 2, now: ['2@photo'], wait: '@photo' }, {}) + w.txt(X + 120, 356, '100 px wide', { on: 2, wait: '@hundred' }) + w.txt(652, 296, 'The answer of the model', { on: 3, wait: '@answer' }, B) + w.block(652, 316, 532, 62, '{"amount_due": 84.29, …}', d.CLI[0], d.CLI[1], { on: 3, now: ['3@json', '3@number'], wait: '@json' });
    s += d.duo(X, 416, W, 'The check of the form', 'JSON: ok. A number: ok. Nothing to report', { on: 4, now: ['4@code', '4@form'], wait: '@code' }, '#C9B07F', { c: 'k' }, { on: 4, wait: '@problem' });
    s += [['What the model sees', '@sees'], ['How small it can be', '@small'], ['What to check', '@check']].map(function (q, i) { return w.tag(q[0], 310 + i * 330, 560, { on: 5, now: ['5' + q[1]], wait: q[1] }); }).join('');
    return { s: s };
  };

  // step 3: the photo opens into solid squares
  S[3] = function () {
    var s = '', N = [], r, c, i, COL = ['sky', 'sand', 'violet', 'mint'], at = function (i, g) { var q = N[i]; return { x: 380 + (q[1] - 2.5) * (82 + g), y: 330 + (q[0] - 1.5) * (74 + g), z: 0, rx: -10, ry: 12 }; };
    for (r = 0; r < 4; r++) for (c = 0; c < 6; c++) N.push([r, c, COL[(r * 2 + c * 3 + (r * c) % 3) % 4]]);
    s += h.photo(140, 178, 470, 300, { on: 0, off: '2@cuts' }, {}) + v.scene(v.shade('p3sh', 460, 70, .14) + N.map(function (q, i) { return v.solid('p3q' + i, '', 80, 72, q[2], { d: 30, fs: 24, r: 10 }); }).join(''), { on: 2, wait: '@cuts' }, 'p3z', [2600, '28% 46%']);
    s += w.tag('You pay for each token', 930, 130, { on: 1, now: ['1@pay'], wait: '@pay' }) + d.duo(700, 178, 484, 'One square', '[0.12, -0.80, 0.33, …]', { on: 3, now: ['3@square'], wait: '@square' }, '#8DA3C4', { c: 'k' }, { on: 3, wait: '@list' }) + w.ar('M942,280 V318', [942, 330], { on: 3, wait: '@one' }, NAVY, { a: 90 }) + w.block(842, 336, 200, 54, '1 token', d.LOC[0], d.LOC[1], { on: 3, now: ['3@token'], wait: '@token' });
    s += m.box(700, 424, 484, 118, { on: 4, wait: '@claude' }) + part(k.logo('claude', 738, 482, 38) + text(774, 476, 'For Claude, one square', B) + text(774, 510, '28 pixels wide, 28 pixels high', { c: 'k' }), KP({ on: 4, now: ['4@pixels', '4@high'], wait: '@square' })) + w.tag('One square = one token', 380, 586, { on: 3, now: ['3@token'], wait: '@token' });
    function rest(n) { v.move('p3sh', false, [[0, { x: 380, y: 510, z: -80 }]]); N.forEach(function (q, i) { v.move('p3q' + i, false, [[0, n > 1 ? at(i, 12) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) { var a = L(2, '@cuts', 0); N.forEach(function (q, i) { v.move('p3q' + i, true, [[0, at(i, 0)], [a + 500, at(i, 0), v.IO], [a + 1500, at(i, 12)]]); }); } }, 3: function (mv) { rest(3); if (mv) { var a = L(3, '@square', 0), p = at(5, 12); v.move('p3q5', true, [[0, p], [a, p, v.IO], [a + 420, Object.assign({}, p, { y: p.y - 14, z: 70 }), v.IO], [a + 1100, p]]); } }, 4: function () { rest(4); } } };
  };

  // step 5: the copy shop
  S[5] = function () {
    var R = { x: 340, y: 388, f: 1.4 }, CLERK = { top: '#6E86AB', topD: '#566E93', hair: '#4A3325', cut: 'crop', wears: 'shirt' };
    // the tiny poster on the counter, between the two
    var c = [[-7, -5], [7, -5], [7, 5], [-7, 5]].map(function (q) { return h.at(R, 42 + q[0], -6 + q[1], 33.4).map(function (n) { return n.toFixed(1); }).join(','); }), mini = part('<path d="M' + c.join(' L') + ' Z" fill="#fff" stroke="#8793AC" stroke-width="1.4" stroke-linejoin="round"/>', KP({ on: 4, now: [], wait: '@stamp' }));
    var s = part(k.under(R.x, R.y, 104, 62, R.f) + draw('CopyShop', R.x, R.y, R.f), KP({ on: 0 })) + h.thing('ShopCopier', R, -48, 14, 0, { on: 0, now: ['1@prints'] }, { sheet: 1 }) + h.who(R, 42, 20, CLERK, { on: 0, now: ['5@person', '5@tells'] }) + h.thing('ShopCounter', R, 42, -6, 0, { on: 0, now: ['5@counter'] }) + mini + h.who(R, 40, -42, 'Olivia', { on: 0, now: ['1@olivia', '2@she', '5@her'] }) + h.tag('Copy shop', 400, 604, { on: 0, now: ['1@shop'] });
    s += h.photo(690, 116, 324, 216, { on: 1, now: ['1@poster', '2@sheets'], wait: '@poster' }, { plain: 1, n: [6, 4], gap: 1 }) + h.txt(1040, 200, '24 sheets', { on: 2, wait: '@pays' }, { s: h.bold }) + h.photo(690, 364, 162, 108, { on: 3, now: ['3@smaller'], wait: '@smaller' }, { n: [3, 2], gap: 1 }) + h.txt(880, 412, '6 sheets: costs less', { on: 3, wait: '@fewer' }, { s: h.bold });
    s += h.photo(690, 516, 45, 30, { on: 4, now: ['4@stamp'], wait: '@small' }) + h.txt(760, 540, 'Like a stamp', { on: 4, wait: '@stamp' }, { s: h.bold }) + h.msg(392, 204, ['I cannot read this.'], { on: 5, now: ['5@tells'], wait: '@cannot' }, { fill: '#EEF1F7' });
    return { s: s };
  };

  // step 6: the pairs
  S[6] = function () {
    return { s: d.table(96, 104, 1088, [132, 500], ['At the copy shop', 'In the app'], [
      [['The poster', 1, '@poster'], ['The photo', 1, '@photo']], [['One sheet', 1, '@sheet'], ['One square, so one token', 1, '@square']], [['The price of all sheets', 2, '@price'], ['The price in tokens', 2, '@tokens']],
      [['The stamp', 3, '@stamp'], ['A photo that is too small', 3, '@photo']], [['"I cannot read this."', 4, '@different'], ['No warning: it writes a number', 4, '@writes']]], { H: 86, HD: 56 }) };
  };

  // step 7: the price of one phone photo, as solid bars
  S[7] = function () {
    var s = '', N = [['a', 'Claude, older models', '1,564 tokens', 110, 'sky', 2, '@older'], ['b', 'Claude, newer models', '4,740 tokens', 330, 'blue', 3, '@newer'], ['c', 'Our local model', '11,896 tokens', 830, 'sand', 4, '@local']], y = function (i) { return 280 + i * 126; }, pos = function (i) { return { x: 110 + N[i][3] / 2, y: y(i), rx: -14, ry: -5 }; };
    s += h.photo(96, 100, 120, 88, { on: 1, now: ['1@photo'], wait: '@photo' }, {}) + w.txt(240, 158, '4,032 × 3,024 pixels', { on: 1, wait: '@pixels' }, B) + w.txt(620, 158, 'much larger than a model needs', { on: 1, wait: '@larger' }, { c: 'k' });
    s += v.scene(N.map(function (n) { return v.solid('b6' + n[0], '', n[3], 50, n[4], { d: 40, fs: 24, r: 12 }); }).join(''), { on: 0 }, 'b6z', [2600, '40% 56%']) + N.map(function (n, i) { return w.txt(96, y(i) - 54, n[1], { on: n[5], wait: n[6] }, B) + w.txt(140 + n[3], y(i) + 9, n[2], { on: n[5], wait: L(n[5], n[6], 500) }, B); }).join('');
    s += w.tag('Count the tokens of your own model', 640, 618, { on: 5, now: ['5@count'], wait: '@count' });
    function rest(n) { N.forEach(function (q, i) { v.move('b6' + q[0], false, [[0, n >= q[5] ? pos(i) : GONE]]); }); }
    var come = function (n) { N.forEach(function (q, i) { if (q[5] === n) v.move('b6' + q[0], true, v.slide(pos(i), L(n, q[6], 0), 760, -300)); }); };
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) come(2); }, 3: function (mv) { rest(3); if (mv) come(3); }, 4: function (mv) { rest(4); if (mv) come(4); }, 5: function () { rest(5); } } };
  };

  // step 8: the way, and the request in code (shortened from w11/read_bill.py)
  S[8] = function () {
    var s = '', X = 96, W = 740, q = C.s, box = function (x, a, wd, ww) { return w.block(x, 110, ww, 60, a, d.LOC[0], d.LOC[1], { on: 1, now: ['1' + wd], wait: wd }); }, T = [['messages=[{' + q('"role"') + ': ' + q('"user"') + ', ' + q('"content"') + ': [', 2, '@message', ['2@message']], ['    {' + q('"type"') + ': ' + q('"image"') + ',', 3, '@image', ['3@image']], ['     ' + q('"data"') + ': b64, …},', 4, '@text#2', ['4@text#2', '4@base']], ['    {' + q('"type"') + ': ' + q('"text"') + ', ' + q('"text"') + ': ASK},', 3, '@question', ['3@question', '5@question']], [']}]', 2, '@parts', []]];
    s += box(96, 'Phone', '@phone', 150) + w.ar('M258,140 H322', [334, 140], { on: 1, wait: '@goes' }, NAVY) + box(348, 'Server: make it smaller', '@server', 330) + w.ar('M690,140 H754', [766, 140], { on: 2, wait: '@message' }, NAVY) + w.block(780, 110, 170, 60, 'Model', d.GIT[0], d.GIT[1], { on: 2, now: [], wait: '@message' }, 'llm');
    s += w.ide(X, 206, W, 262, 'read_bill.py', { on: 0 }, 'Python') + code(X, 284, W, T, 36) + w.note(X, 502, 'Shortened from the code of the lesson', { on: 2, wait: '@message' });
    s += w.txt(866, 240, '1. the image', { on: 3, wait: '@first' }, B) + w.txt(866, 280, '2. the question', { on: 3, wait: '@second' }, B) + d.duo(866, 312, 318, 'Base64', '35 KB → 47 KB of text', { on: 4, now: ['4@base'], wait: '@base' }, '#C9B07F', { c: 'k' }, { on: 4, wait: '@sixty' });
    s += d.duo(X, 532, 740, 'ASK: biller, due_date, amount_due', 'JSON only, and null for all that you cannot read', { on: 5, now: ['5@values', '6@null'], wait: '@values' }, '#84749B', { c: 'k' }, { on: 6, wait: '@asks' });
    return { s: s };
  };

  // step 9: the same bill in four sizes
  S[9] = function () {
    var s = '', X = function (i) { return 96 + i * 276; }, N = [['4,032 px', 232, 174, 2, '@full', '4 of 5 tries: error', 'or over a minute', '@four', 0], ['1,000 px', 132, 99, 3, '@pixels', 'Right', '2 to 3 seconds', '@right', 1], ['150 px', 40, 25, 4, '@pixels', 'Right', '10 of 10 answers', '@right', 1], ['100 px', 27, 17, 5, '@pixels', 'Wrong', '9 of 10 answers', '@only', 0]];
    s += N.map(function (n, i) { return h.photo(X(i) + 130 - n[1] / 2, 300 - n[2], n[1], n[2], { on: n[3], now: [n[3] + n[4]], wait: n[4] }, {}) + w.txt(X(i) + 130, 346, n[0], { on: n[3], wait: n[4] }, { a: 'middle', s: 'font-weight:650' }) + d.duo(X(i) + 6, 376, 248, n[5], n[6], { on: n[3], now: [n[3] + n[7]], wait: n[7] }, n[8] ? '#7FA487' : '#C79C8C', { c: 'k' }, { on: n[3], wait: n[7] }); }).join('');
    s += w.block(96, 104, 250, 46, 'read_bill.py', d.WARM[0], d.WARM[1], { on: 1, off: 2, now: ['1@script'], wait: '@script' }) + [[200, 150, 96], [120, 90, 330], [44, 32, 484], [28, 20, 562]].map(function (q, i) { return h.photo(q[2], 400 - q[1], q[0], q[1], { on: 1, off: 2, now: ['1@sizes'], wait: L(1, '@different', 0) + i * 160 }, {}); }).join('') + w.txt(96, 446, 'The same bill in different sizes', { on: 1, off: 2, wait: '@different' }) + w.ar('M620,325 H752', [764, 325], { on: 1, off: 2, wait: '@small#2' }, NAVY) + w.block(780, 292, 320, 66, 'Small local model', d.GIT[0], d.GIT[1], { on: 1, off: 2, now: ['1@local'], wait: '@small#2' }, 'llm') + w.tag('Smaller is faster, down to a limit', 400, 530, { on: 6, now: ['6@limit'], wait: '@faster' }) + w.tag('Stay far above it', 780, 530, { on: 6, now: ['6@above'], wait: '@above' });
    s += w.note(96, 612, 'Small local model on our computer. 4,032 and 1,000 px: a photo on a desk. 150 and 100 px: the drawn bill', { on: 2, wait: '@full' });
    return { s: s };
  };
})();
