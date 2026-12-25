/* Steps 9 to 16 */
(function () {
  var k = KIT, S = k.S, t = k.t3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold;

  // step 9: the real run
  S[9] = function () {
    var s = '', R = [[3928, '3,928', 0], [3931, '3,931', 0], [21, '21', '3,912'], [17, '17', '3,912'], [20, '20', '3,912']], y = function (i) { return 246 + i * 56; }, X = 250, W = 560, on = [2, 3, 4, 4, 4], at = ['@read', '@two', '@three', '@rest', '@rest'];
    s += part(k.paper(96, 106, 1094, 414, '5 calls, the same 200 rules, a new question each time', '#5B7195'), { on: 1, cls: 'keep', wait: '@tried' });
    s += part([['Read new', NAVY], ['From the cache', '#A9CAC6']].map(function (q, i) { var x = 250 + i * 176; return '<rect x="' + x + '" y="186" width="22" height="22" rx="5" fill="' + q[1] + '"/>' + text(x + 32, 205.2, q[0], { c: 'k' }); }).join('') + text(1166, 205.2, 'Time', { a: 'end', c: 'k' }), { on: 2, cls: 'keep', wait: '@read' });
    s += R.map(function (r, i) { var v = r[0] / 3940, w = Math.max(8, W * v); return part('<rect class="hl" x="108" y="' + (y(i) - 26) + '" width="1070" height="52" rx="8"/>' + text(122, y(i) + 8.2, 'Call ' + (i + 1)) + '<rect x="' + X + '" y="' + (y(i) - 14) + '" width="' + w + '" height="28" rx="5" fill="' + NAVY + '"/>' + (r[2] ? '<rect x="' + (X + w + 2) + '" y="' + (y(i) - 14) + '" width="' + (W - w - 2) + '" height="28" rx="5" fill="#A9CAC6"/>' : '') + text(X + W + 18, y(i) + 8.2, r[1] + (r[2] ? ' new' : ''), { s: bold }), { on: on[i], now: i < 3 ? [on[i] + at[i], '5@second'].slice(0, i === 2 ? 2 : 1) : [], cls: 'keep', wait: i > 2 ? L(4, '@rest', 0) + 500 + (i - 3) * 260 : at[i] }) + part(text(1166, y(i) + 8.2, r[2] ? 'under 1 s' : 'over 4 s', { a: 'end', s: r[2] ? 'fill:' + GREEN : 'fill:' + BAD }), { on: i > 1 ? 5 : on[i], cls: 'keep', wait: i > 1 ? '@less' : i ? '@again' : '@seconds' }); }).join('');
    s += part(label(0, 570, 'Look at the numbers, do not guess', null, { left: 96 }), { on: 6, now: ['6@look'], wait: '@look' }) + part(t.small(96, 626, 'Real run of a small model on our computer'), { on: 2, cls: 'keep', wait: '@seconds' });
    return { s: s };
  };

  // step 10: the prices of the cache
  S[10] = function () {
    var s = '', X = 330, R = [['Normal input', 2, '$2.00', t.IN, 2, '@normal'], ['Write', 2.5, '$2.50', '#C07F6E', 2, '@fifty'], ['Read', .1, '$0.10', '#5E9698', 3, '@ten']];
    s += part(k.paper(96, 106, 1094, 238, 'Price of one million input tokens: Claude Sonnet 5.5', '#5B7195'), { on: 1, cls: 'keep', wait: '@price' }) + R.map(function (r, i) { var y = 206 + i * 50; return part(k.hi(108, y, 1070) + text(122, y + 8.2, r[0]) + t.bar(X, y, r[1] * 256, 1, r[3], 26, 0) + text(1160, y + 8.2, r[2], { a: 'end', s: bold }), { on: r[4], now: [r[4] + r[5]], cls: 'keep', wait: r[5] }); }).join('');
    s += part(text(96, 400, 'One chat with 20 questions', B), { on: 4, cls: 'keep', wait: '@input' }) + part(text(122, 448, 'No cache') + t.bar(X, 440, 504, 1, t.IN, 28, 0) + t.bar(X + 506, 440, 108, 1, t.AC, 28, 0) + text(X + 630, 448, '34 cents', { s: bold }), { on: 4, cls: 'keep', wait: '@falls' }) + part('<rect class="hl" x="90" y="470" width="1106" height="56" rx="10"/>' + text(122, 506, 'With the cache') + t.bar(X, 498, 81, 1, t.IN, 28, 0), { on: 4, now: ['4@less', '5@ten'], cls: 'keep', wait: '@less' }) + part(t.bar(X + 83, 498, 108, 1, t.AC, 28, 0) + text(X + 207, 506, '10 cents', { s: bold }), { on: 5, cls: 'keep', wait: '@answers' });
    s += part([['Input', t.IN], ['Output', t.AC]].map(function (q, i) { var x = 960 + i * 116; return '<rect x="' + x + '" y="380" width="22" height="22" rx="5" fill="' + q[1] + '"/>' + text(x + 30, 399.2, q[0], { c: 'k' }); }).join(''), { on: 4, cls: 'keep', wait: '@input' });
    s += part(label(0, 578, 'Input: 28 cents, then less than 5', null, { left: 96 }), { on: 4, now: ['4@five'], wait: '@five' }) + part(label(0, 578, 'About one third of the price', null, { left: 520 }), { on: 5, now: ['5@thirty'], wait: '@thirty' });
    return { s: s };
  };

  // step 11: the time at the top
  S[11] = function () {
    var s = '', X = 96, W = 480, y = function (i) { return 204 + i * 50; }, N = ['Time: 10:41:07', 'You answer questions …', 'Rule 1: …', 'Rule 2: …', 'The chat until now', 'New question'], n = 5;
    s += part(k.paper(X, 106, W, 420, 'The prompt of the shop', '#5B7195'), { on: 1, cls: 'keep', wait: '@program' });
    s += part(k.hi(X + 12, y(0), W - 24) + '', { on: 1, now: ['1@time', '2@line', '3@mistake'], cls: 'keep', wait: '@time' }) + part(text(X + 28, y(0) + 8.2, N[0], B), { on: 1, off: '2@different', cls: 'keep', wait: '@time' }) + part(text(X + 28, y(0) + 8.2, 'Time: 10:41:52', { s: bold + ';fill:' + BAD }), { on: 2, cls: 'keep', wait: '@different' });
    s += N.slice(1).map(function (q, i) { return part(text(X + 28, y(i + 1) + 8.2, q), { on: 1, off: '3@below', cls: 'keep', wait: L(1, '@prompt', 0) + i * 130 }) + part(text(X + 28, y(i + 1) + 8.2, q, { s: 'fill:' + BAD }) + k.xmark(X + W - 40, y(i + 1)), { on: 3, cls: 'keep', wait: L(3, '@below', 0) + i * 180 }); }).join('');
    s += part(arrow('M76,' + y(0) + ' V' + (y(5) - 12), [76, y(5)], BAD, { a: 90 }), { on: 3, cls: 'draw keep', wait: '@below' });
    s += part(k.paper(630, 106, 560, 356, 'Our test with the time at the top', '#C07F6E'), { on: 4, cls: 'keep', wait: '@test' }) + [0, 1, 2, 3, 4].map(function (i) { var yy = 204 + i * 50; return part('<rect class="hl" x="642" y="' + (yy - 23) + '" width="536" height="46" rx="8"/>' + text(656, yy + 8.2, 'Call ' + (i + 1)) + t.bar(740, yy, 270, 1, NAVY, 26, 0), { on: 5, now: ['5@all'], cls: 'keep', wait: L(5, '@each', 0) + i * 200 }) + part(text(1166, yy + 8.2, 'about 5 s', { a: 'end', s: 'fill:' + BAD }), { on: 5, cls: 'keep', wait: L(5, '@five', 200) + i * 120 }); }).join('');
    s += part(text(630, 506, 'Each call read all 3,950 tokens again'), { on: 5, cls: 'keep', wait: '@tokens' });
    s += part(label(0, 580, 'The start must be exactly the same', null, { left: 96 }), { on: 6, now: ['6@same'], wait: '@same' }) + part(t.small(1190, 626, 'Real run of a small model on our computer', 'end'), { on: 5, cls: 'keep', wait: '@tokens' });
    return { s: s };
  };

  // step 12: the order
  S[12] = function () {
    var s = '', X = 96, W = 470, H = 50, y = function (i) { return 112 + i * 64 + (i > 2 ? 22 : 0); }, N = [['Tools', t.SYS, 2, '@tools'], ['Instructions', t.SYS, 2, '@instructions'], ['Long documents', t.SYS, 2, '@documents'], ['The chat until now', t.IN, 3, '@chat'], ['Time', '#C07F6E', 4, '@time'], ['New question', t.QC, 4, '@new']];
    s += N.map(function (q, i) { return t.block(X, y(i), W, H, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, { b: i === 5 }); }).join('');
    s += part(arrow('M76,118 V' + (y(5) + 30), [76, y(5) + 44], NAVY, { a: 90 }), { on: 1, cls: 'draw keep', wait: '@order' }) + part(label(0, 134, 'Like the cash book: new things at the end', null, { left: 640 }), { on: 1, now: ['1@cash'], wait: '@cash' });
    s += part(label(0, 192, 'Never changes', null, { left: 640 }), { on: 2, now: ['2@never'], wait: '@never' }) + part(label(0, y(5) + 25, 'Changes each time', null, { left: 640 }), { on: 4, now: ['4@last'], wait: '@last' });
    s += part('<path d="M584,' + y(0) + ' h14 V' + (y(2) + H) + ' h-14" fill="none" stroke="#5E9698" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>', { on: 5, cls: 'keep', wait: '@start' }) + part(label(0, 250, 'Prefix', null, { left: 640 }), { on: 5, now: ['5@prefix'], wait: '@prefix' }) + part(text(744, 258.2, 'pre = before'), { on: 5, cls: 'keep', wait: '@pre' });
    s += part('<path d="M84,' + (y(2) + H + 18) + ' H' + (X + W + 40) + '" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="8 7" stroke-linecap="round"/>', { on: 6, cls: 'keep', wait: '@mark' }) + part(label(0, y(2) + H + 18, 'The part to keep ends here', null, { left: 640 }), { on: 6, now: ['6@part'], wait: '@part' }) + part(t.small(642, y(2) + H + 64, 'In the call: "cache_control"'), { on: 6, cls: 'keep', wait: '@mark' });
    return { s: s };
  };

  // step 13: the short life
  S[13] = function () {
    var s = '', X = 96, W = 1094, y = 470, cx = 900, cy = 214, P = [170, 560, 960], hand = function (a, l) { return 'M' + cx + ',' + cy + ' l' + (l * Math.sin(a * Math.PI / 180)).toFixed(1) + ',' + (-l * Math.cos(a * Math.PI / 180)).toFixed(1); };
    s += part(k.draw('CashBook', 330, 214, 4.2), { on: 1, cls: 'keep', wait: '@book' }) + part(label(330, 330, 'The balances stay for years'), { on: 1, now: ['1@years'], wait: '@years' });
    s += part('<circle cx="' + cx + '" cy="' + cy + '" r="66" fill="#fff" stroke="#8793AC" stroke-width="2.4"/><path d="M' + cx + ',' + cy + ' V' + (cy - 60) + ' A60,60 0 0 1 ' + (cx + 30) + ',' + (cy - 52) + ' Z" fill="#C6DAD8"/>' + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(function (a) { var q = a * Math.PI / 180; return '<path d="M' + (cx + 56 * Math.sin(q)).toFixed(1) + ',' + (cy - 56 * Math.cos(q)).toFixed(1) + ' L' + (cx + 62 * Math.sin(q)).toFixed(1) + ',' + (cy - 62 * Math.cos(q)).toFixed(1) + '" stroke="#8793AC" stroke-width="2" stroke-linecap="round"/>'; }).join('') + '<path d="' + hand(30, 50) + '" stroke="' + NAVY + '" stroke-width="3.4" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="' + NAVY + '"/>', { on: 2, cls: 'keep', wait: '@cache' }) + part(label(cx, 330, 'Often only 5 minutes'), { on: 2, now: ['2@five'], wait: '@five' });
    s += part('<path d="M' + X + ',' + y + ' H' + (X + W) + '" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>', { on: 3, cls: 'keep', wait: 0 }) + part('<rect x="' + P[0] + '" y="' + (y - 7) + '" width="90" height="14" rx="7" fill="#5E9698"/>', { on: 3, cls: 'keep', wait: '@customer+300' }) + part('<circle cx="' + P[0] + '" cy="' + y + '" r="10" fill="' + NAVY + '" stroke="#fff" stroke-width="2"/>' + text(P[0], y - 28, '12:00', { a: 'middle' }) + label(P[0], y + 42, 'Question'), { on: 3, cls: 'keep', wait: '@customer' });
    s += part(label(P[1], y + 42, 'Lunch'), { on: 3, now: ['3@lunch'], wait: '@lunch' }) + part('<circle cx="' + P[2] + '" cy="' + y + '" r="10" fill="' + BAD + '" stroke="#fff" stroke-width="2"/>' + text(P[2], y - 28, '12:45', { a: 'middle' }), { on: 3, cls: 'keep', wait: '@back' }) + part(label(P[2], y + 42, 'The cache is empty'), { on: 3, now: ['3@empty'], wait: '@empty' });
    s += part(label(P[2], 594, 'Pays for the write again'), { on: 4, now: ['4@pays'], wait: '@pays' }) + part(label(0, 594, 'Under 512 tokens: not kept', null, { left: 96 }), { on: 5, now: ['5@short'], wait: '@short' }) + part(t.small(476, 601, 'on the newest Claude models'), { on: 5, cls: 'keep', wait: '@claude' });
    return { s: s };
  };

  // step 14: the wait
  S[14] = function () {
    var s = '', X = 360, z = 150;
    s += part(k.paper(96, 106, 1094, 218, 'Time of two calls', '#5B7195'), { on: 1, cls: 'keep', wait: '@wait' }) + part(k.hi(108, 214, 1070) + text(122, 222.2, 'Read 3,996 tokens') + t.bar(X, 214, 4.6 * z, 1, t.IN, 28, 0) + text(X + 4.6 * z + 16, 222.2, '4.6 s', { s: bold }), { on: 2, now: ['2@read'], cls: 'keep', wait: '@read' }) + part(k.hi(108, 274, 1070) + text(122, 282.2, 'Write 249 tokens') + t.bar(X, 274, 3.5 * z, 1, t.AC, 28, 0) + text(X + 3.5 * z + 16, 282.2, '3.5 s', { s: bold }), { on: 3, now: ['3@write'], cls: 'keep', wait: '@write' });
    s += part('<rect x="96" y="366" width="34" height="34" rx="6" fill="' + t.AC + '"/>' + text(146, 391.2, '1 token written'), { on: 4, cls: 'keep', wait: '@one' }) + part(text(344, 391.2, '=', B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return '<rect x="' + (384 + i * 42) + '" y="366" width="34" height="34" rx="6" fill="' + t.IN + '"/>'; }).join('') + text(900, 391.2, '12 tokens read'), { on: 4, cls: 'keep', wait: '@twelve' });
    s += part('<rect class="hl" x="90" y="432" width="1106" height="74" rx="14"/><rect class="sheet" x="96" y="438" width="1094" height="62" rx="10"/>' + text(122, 477.2, 'The answer: 40', { s: bold }), { on: 5, now: ['5@think'], cls: 'keep', wait: '@think' }) + part('<rect x="' + X + '" y="455" width="580" height="28" rx="5" fill="#D9CDE4"/><rect x="' + (X + 582) + '" y="455" width="8" height="28" rx="2" fill="' + t.AC + '"/>' + text(X + 606, 477.2, '232 hidden + 2', { s: bold }), { on: 5, cls: 'keep', wait: '@hidden' });
    s += part(label(0, 562, 'Ask for two sentences', null, { left: 96 }), { on: 6, now: ['6@short', '6@two'], wait: '@short' }) + part(t.small(1190, 626, 'Real runs of a small model on our computer', 'end'), { on: 2, cls: 'keep', wait: '@read' });
    return { s: s };
  };

  // step 15: the batch
  S[15] = function () {
    var s = '', R = [5, 2, 6, 1, 4, 3], y = function (i) { return 170 + i * 56; }, note = function (x, yy, m, c, w) { return '<rect x="' + x + '" y="' + (yy - 21) + '" width="' + (w || 214) + '" height="42" rx="8" fill="#fff" stroke="' + (c || '#8793AC') + '" stroke-width="1.4"/><circle cx="' + (x + 24) + '" cy="' + yy + '" r="14" fill="#E3E9F6"/>' + text(x + 24, yy + 7.6, String(m), { a: 'middle', s: bold + ';font-size:21px' }); };
    s += part(label(560, 118, 'No customer waits'), { on: 1, now: ['1@customer'], wait: '@customer' }) + part(text(96, 134, 'Messages of the day', B), { on: 2, cls: 'keep', wait: '@night' }) + [1, 2, 3, 4, 5, 6].map(function (m, i) { return part(note(96, y(i), m) + t.lines(148, y(i) - 9, 140, 2, 14, '#C9D3E6'), { on: 2, cls: 'keep', wait: L(2, '@message', 0) + i * 130 }); }).join('');
    s += part('<rect x="84" y="142" width="238" height="336" rx="14" fill="none" stroke="' + NAVY + '" stroke-width="2.2"/>', { on: 3, cls: 'keep', wait: '@all' }) + part(label(203, 516, 'Batch'), { on: 3, now: ['3@batch'], wait: '@batch' }) + part(arrow('M334,310 H458', [470, 310], NAVY), { on: 3, cls: 'draw keep', wait: '@send' }) + t.model(560, 300, .84, 'm15', { on: 3, now: ['3@one'], wait: '@send' });
    s += part(label(560, 172, '24 hours or less'), { on: 4, now: ['4@day'], wait: '@day' }) + part(label(560, 466, 'Half the price'), { on: 4, now: ['4@half'], wait: '@half' }) + part(arrow('M652,310 H728', [740, 310], GREEN), { on: 4, cls: 'draw keep', wait: '@back' });
    s += part(text(752, 134, 'Results', B), { on: 5, cls: 'keep', wait: '@results' }) + R.map(function (m, i) { return part(note(752, y(i), m, t.AC, 170) + '<rect x="' + (752 + 56) + '" y="' + (y(i) - 8) + '" width="90" height="16" rx="8" fill="#C5D3C2"/>', { on: 5, cls: 'keep', wait: L(5, '@results', 0) + 200 + i * 220 }); }).join('') + part(label(837, 516, 'Another order'), { on: 5, now: ['5@different'], wait: '@different' });
    s += part(arrow('M934,310 H966', [978, 310], NAVY), { on: 6, cls: 'draw keep', wait: '@puts' }) + [1, 2, 3, 4, 5, 6].map(function (m, i) { return part(note(990, y(i), m, NAVY, 170) + '<rect x="' + (990 + 56) + '" y="' + (y(i) - 8) + '" width="90" height="16" rx="8" fill="#C5D3C2"/>', { on: 6, cls: 'keep', wait: L(6, '@puts', 0) + 300 + i * 160 }); }).join('') + part(label(1075, 516, 'Sorted by number'), { on: 6, now: ['6@number', '6@place'], wait: '@number' });
    s += part(t.small(752, 588, 'Order of a real run on our computer'), { on: 5, cls: 'keep', wait: '@different' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m15', mv, [L(3, '@one', 0)]); } } };
  };

  // step 16: the pairs, and what to do
  S[16] = function () {
    var s = '', R = [['The lines', 'The text', '@lines', '@text'], ['The balances', 'The cache', '@balances', '@cache']], X = 640, W = 550, y = function (i) { return 210 + i * 52; };
    s += t.model(180, 166, .64, 'm16', { on: 1, now: ['1@model'], wait: 0 }) + part(label(0, 166, 'Read the same text again and again', null, { left: 270 }), { on: 1, off: 2, now: ['1@same'], wait: '@same' });
    s += R.map(function (r, i) { var yy = 316 + i * 62; return part(label(0, yy, r[0], null, { left: 96 }), { on: 2, now: ['2' + r[2]], wait: r[2] }) + part(arrow('M288,' + yy + ' H318', [330, yy], NAVY), { on: 2, cls: 'draw keep', wait: r[3] }) + part(label(0, yy, r[1], null, { left: 344 }), { on: 2, now: ['2' + r[3]], wait: r[3] }); }).join('');
    s += part('<rect class="hl" x="90" y="446" width="482" height="96" rx="14"/><rect class="sheet" x="96" y="452" width="470" height="84" rx="10"/>' + text(116, 486, 'Numbers with each answer', B) + [['Input', t.IN, 116], ['Cache read', '#5E9698', 230], ['Output', t.AC, 408]].map(function (q) { return '<rect x="' + q[2] + '" y="501" width="20" height="20" rx="5" fill="' + q[1] + '"/>' + text(q[2] + 28, 520, q[0], { c: 'k' }); }).join(''), { on: 3, now: ['3@number'], cls: 'keep', wait: '@answer' });
    s += part(k.paper(X, 106, W, 354, 'Your prompt', '#5B7195') + text(X + 28, y(1) + 8.2, 'Instructions') + text(X + 28, y(2) + 8.2, 'Long documents') + text(X + 28, y(3) + 8.2, 'New question'), { on: 4, cls: 'keep', wait: '@open' }) + part(k.hi(X + 12, y(0), W - 24), { on: 4, off: '5@move', now: ['4@first', '5@date'], cls: 'keep', wait: '@first' });
    s += part('<g id="date16">' + text(X + 28, y(0) + 8.2, 'Date: December 23', { s: bold + ';fill:' + BAD }) + '</g>', { on: 4, off: '5@move', cls: 'keep', wait: '@first' }) + part(arrow('M' + (X + 420) + ',' + y(0) + ' h50 V' + y(4) + ' H' + (X + 312), [X + 300, y(4)], NAVY, { a: 180 }), { on: 5, cls: 'draw keep', wait: '@move' }) + part(text(X + 28, y(4) + 8.2, 'Date: December 23', { s: bold + ';fill:' + GREEN }), { on: 5, cls: 'keep', wait: '@end' });
    s += part(label(0, 506, 'Ask two questions', null, { left: X }), { on: 6, now: ['6@ask'], wait: '@ask' }) + part(text(X, 576, 'Cache read') + t.bar(X + 150, 568, 14, 1, '#A9CAC6', 28, 0) + text(X + 178, 576, '0', { s: bold }), { on: 6, off: '6@up', cls: 'keep', wait: '@number' }) + part(t.bar(X + 150, 568, 300, 1, '#5E9698', 28, 0) + k.tick(X + 476, 568), { on: 6, cls: 'keep', wait: '@up' });
    return { s: s };
  };
})();
