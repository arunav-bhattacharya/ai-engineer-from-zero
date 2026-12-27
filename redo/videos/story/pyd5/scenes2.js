/* Steps 10 to 17: the retry, what never gets better, three calls together, the forgotten word, the full job, do you need async, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.h7, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  function track(id, B, y, H, W0, wd) { // solid blocks on one line. B: [name, colour, beat, word]
    var n = B.length, st = 1088 / n, xs = function (i) { return 96 + st * i + st / 2; }, q = function (i) { return { x: xs(i), y: y, z: 0, rx: -14, ry: -4 }; };
    return { xs: xs, q: q, s: v.scene(v.shade(id + 'g', 1100, 60, .1) + B.map(function (b, i) { return v.solid(id + 'b' + i, b[0], W0, H, b[1], { d: 62, fs: 29, r: 18 }); }).join(''), { on: 0 }, id, [2600, '50% 25%']) + B.slice(1).map(function (b, i) { return w.ar('M' + (xs(i) + W0 / 2 + 14) + ',' + (y + 2) + ' H' + (xs(i + 1) - W0 / 2 - 24), [xs(i + 1) - W0 / 2 - 10, y + 2], { on: b[4] || b[2], wait: b[5] || b[3] }); }).join(''),
      go: [{ id: id + 'g', at: function () { return { x: 640, y: y + H / 2 + 30, z: -220 }; } }].concat(B.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 120); }; return { id: id + 'b' + i, at: function (nn) { return nn >= b[2] && q(i); }, m: m }; })) };
  }

  // step 10: three tries, each wait is longer
  S[10] = function () {
    var s = '', X = 96, W = 1088, BL = [['503', 'clay', 176, 5, '@first'], ['503', 'clay', 428, 5, '@two'], ['200', 'mint', 740, 5, '@third']], q = function (i) { return { x: BL[i][2], y: 200, z: 0, rx: -14, ry: -4 }; };
    s += v.scene(v.shade('g10g', 1080, 60, .1) + BL.map(function (b, i) { return v.solid('g10a' + i, 'Try ' + (i + 1), 160, 104, 'sky', { d: 62, fs: 34, r: 19 }) + v.solid('g10b' + i, b[0], 160, 104, b[1], { d: 62, fs: 42, r: 19 }); }).join('') + v.solid('g10h', '503', 230, 116, 'clay', { d: 66, fs: 46, r: 21 }), { on: 0 }, 'g10', [2600, '50% 28%']) + w.ar('M270,202 H322', [336, 202], { on: 3, wait: '@waits' }) + w.ar('M522,202 H634', [648, 202], { on: 3, wait: '@double' }) + w.ar('M834,202 H1000', [1014, 202], { on: 3, wait: '@before' }, '#8793AC') + part('<rect x="1026" y="150" width="158" height="104" rx="19" fill="#F6F8FC" stroke="#8DA3C4" stroke-width="2.4" stroke-dasharray="9 8"/>' + text(1105, 213, 'Try 4', { a: 'middle', s: 'font-size:32px;font-weight:650;fill:#7385A6' }), KP({ on: 2, wait: '@four' })) + w.txt(1105, 286, 'The last one', { on: 2, now: [], wait: '@four' }, { a: 'middle', c: 'k' }) + w.txt(924, 174, '0.8 s', { on: 3, now: [], wait: '@before' }, { a: 'middle', c: 'k' }) + w.txt(303, 174, '0.2 s', { on: 3, now: ['3@waits'], wait: '@waits' }, mid) + w.txt(585, 174, '0.4 s', { on: 3, now: ['3@double'], wait: '@double' }, mid);
    s += w.term(X, 300, W, 188, 'uv run python pya/retry_http.py', { on: 5, now: [], wait: 0 }) + [['attempt 1: HTTP 503', '@two', 1], ['attempt 2: HTTP 503', '@fail', 1], ["success: {'ok': True, 'call': 3}", '@third', 0]].map(function (r, i) { return w.cmd(X + 12, 376 + i * 43, W - 24, nb(r[0]), { on: 5, now: ['5' + r[1]], wait: r[1] }, r[2]); }).join('');
    s += t.duo(X, 508, 350, '503: busy now', 'A second try can help', { on: 1, now: ['1@busy'], wait: '@busy' }, EDGE, 0, { on: 1, wait: '@help' }) + t.duo(X + 369, 508, 350, 'A longer wait', 'The partner can recover', { on: 4, now: ['4@recover'], wait: '@time' }, GREEN, 0, { on: 4, wait: '@recover' }) + t.duo(X + 738, 508, 350, 'At most four tries', 'Then it gives up', { on: 2, now: ['2@four', '6@limit'], wait: '@four' }, BAD, 0, { on: 2, wait: '@tries' });
    return { s: s, go: t.act(6, [{ id: 'g10g', at: function () { return { x: 640, y: 288, z: -220 }; } }, { id: 'g10h', at: function (n) { return n === 1 && { x: 640, y: 200, z: 0, rx: -14, ry: -4 }; }, m: { 1: function () { return v.drop({ x: 640, y: 200, z: 0, rx: -14, ry: -4 }, L(1, '@three', -200), 640, 120); }, 2: function () { return t.goes({ x: 640, y: 200, z: 0, rx: -14, ry: -4 }, 0); } } }].concat(BL.map(function (b, i) { return { id: 'g10a' + i, at: function (n) { return n > 1 && n < 5 && q(i); }, m: { 2: function () { return v.drop(q(i), L(2, '@loop', 0) + i * 260, 640, 130); }, 5: function () { return t.goes(q(i), L(5, i < 2 ? '@two' : '@third', 0) + (i === 1 ? 420 : 0)); } } }; })).concat(BL.map(function (b, i) { return { id: 'g10b' + i, at: function (n) { return n > 4 && q(i); }, m: { 5: function () { var a = L(5, i < 2 ? '@two' : '@third', 0) + (i === 1 ? 420 : 0); return t.comes(q(i), a, [[a + 260, mix(q(i), { y: 182, z: 26 }), v.IO], [a + 640, q(i)]]); } } }; }))) };
  };

  // step 11: what to repeat, and a payment with a key
  S[11] = function () {
    var s = '', X = 96, BL = [['Timeout', 3, '@timeout', 1], ['No link', 3, '@lost', 1], ['429', 3, '@many', 1], ['503', 3, '@server', 1], ['404', 2, '@four', 0], ['422', 2, '@wrong', 0]], q = function (i) { return { x: X + 88 + i * 176 + (i > 3 ? 32 : 0), y: 196, z: 0, rx: -14, ry: -4 }; }, K1 = { x: 230, y: 432, z: 0, rx: -14, ry: -4 }, K2 = { x: 530, y: 432, z: 0, rx: -14, ry: -4 }, ONE = { x: 1010, y: 432, z: 0, rx: -14, ry: -4 };
    s += v.scene(v.shade('g11g', 1100, 50, .1) + BL.map(function (b, i) { return v.solid('g11a' + i, b[0], 152, 92, 'slate', { d: 56, fs: 31, r: 17 }) + v.solid('g11b' + i, b[0], 152, 92, b[3] ? 'mint' : 'clay', { d: 56, fs: 31, r: 17 }); }).join('') + v.solid('g11p', 'Pay, key 7', 236, 82, 'blue', { d: 52, fs: 30, r: 17 }) + v.solid('g11q', 'Pay, key 7', 236, 82, 'sky', { d: 52, fs: 30, r: 17 }) + v.solid('g11o', 'One payment', 270, 82, 'mint', { d: 52, fs: 31, r: 17 }), { on: 0 }, 'g11', [2600, '50% 42%']);
    s += w.txt(X + 6, 126, 'Repeat', { on: 3, now: ['3@repeat'], wait: '@repeat' }, w.G) + w.txt(q(4).x - 76, 126, 'Never repeat', { on: 2, now: ['2@stays'], wait: '@wrong' }, w.BAD) + part(label(360, 288, 'It can get better'), { on: 3, now: ['3@only'], wait: '@only' }) + part(label(q(4).x + 88, 288, 'The same again tomorrow'), { on: 2, now: ['2@again'], wait: '@again' });
    s += w.txt(X, 362, 'A payment, two tries', { on: 4, now: ['4@payment'], wait: '@payment' }, B) + w.ar('M664,434 H846', [860, 434], { on: 6, wait: '@sees' });
    s += t.duo(X, 506, 530, 'The answer is lost, you try again', 'The partner can pay two times', { on: 5, now: ['5@lost'], wait: '@lost' }, BAD, 0, { on: 5, wait: '@two' }) + t.duo(X + 558, 506, 530, 'One unique key for this payment', 'The partner sees the repeat', { on: 6, now: ['6@unique'], wait: '@unique' }, GREEN, 0, { on: 6, wait: '@repeat' });
    var list = [{ id: 'g11g', at: function () { return { x: 640, y: 262, z: -220 }; } }]; BL.forEach(function (b, i) { list.push({ id: 'g11a' + i, at: function (n) { return n > 0 && n < b[1] && q(i); }, m: (function () { var m = { 1: function () { return v.drop(q(i), L(1, '@each', 0) + i * 120, 560, 120); } }; m[b[1]] = function () { return t.goes(q(i), L(b[1], b[2], 0)); }; return m; })() }, { id: 'g11b' + i, at: function (n) { return n >= b[1] && q(i); }, m: (function () { var m = {}; m[b[1]] = function () { var a = L(b[1], b[2], 0); return t.comes(q(i), a, [[a + 260, mix(q(i), { y: 180, z: 24 }), v.IO], [a + 640, q(i)]]); }; return m; })() }); });
    list.push({ id: 'g11p', at: function (n) { return n > 3 && K1; }, m: { 4: function () { return v.slide(K1, L(4, '@payment', 0), 700, -160); } } }, { id: 'g11q', at: function (n) { return n > 4 && K2; }, m: { 5: function () { return v.slide(K2, L(5, '@again', 0), 700, -240); }, 6: function () { return hop(K2, L(6, '@key', 0), 12); } } }, { id: 'g11o', at: function (n) { return n > 5 && ONE; }, m: { 6: function () { return v.slide(ONE, L(6, '@sees', 0), 700, 160); } } });
    return { s: s, dy: -4, go: t.act(6, list) };
  };

  // step 12: one by one, and together
  S[12] = function () {
    var s = '', X = 96, W = 1088, U = 262, html = '', list = [];
    [0, 1, 2].forEach(function (i) { var a = { x: X + 10 + U / 2 + i * U, y: 172, z: 0, rx: -12, ry: -3 }, b = { x: X + 10 + U / 2, y: 262 + i * 46, z: 0, rx: -12, ry: -3 }; html += v.solid('g12a' + i, 'Call ' + (i + 1), U - 10, 46, 'sand', { d: 34, fs: 25, r: 12 }) + v.solid('g12b' + i, 'Call ' + (i + 1), U - 10, 38, 'mint', { d: 30, fs: 24, r: 11 }); list.push({ id: 'g12a' + i, at: function (n) { return n > 0 && a; }, m: { 1: function () { return v.slide(a, L(1, '@three', 0) + i * 700, 660, -200); } } }, { id: 'g12b' + i, at: function (n) { return n > 2 && b; }, m: { 3: function () { return v.slide(b, L(3, '@three', 0) + i * 90, 660, -200); }, 5: function () { return hop(b, L(5, '@together', 0) + i * 60, 8); } } }); });
    s += w.txt(X, 126, 'One after the other', { on: 1, wait: '@three' }, B) + w.txt(X, 226, 'Together', { on: 3, now: ['3@all'], wait: '@three' }, B) + v.scene(html, { on: 0 }, 'g12', [2600, '40% 36%']) + w.txt(930, 180, '3.2 seconds', { on: 1, now: ['1@seconds'], wait: '@seconds' }, w.BAD) + w.txt(930, 316, '1.0 second', { on: 6, now: ['6@one'], wait: '@one' }, w.G);
    s += part('<rect x="96" y="513" width="1088" height="92" rx="12" fill="#05080B"/>', KP({ on: 5, now: [], wait: '@gather' })) + t.duo(X, 398, 350, 'Almost nothing to do', 'The computer only waits', { on: 2, now: ['2@nothing'], wait: '@nothing' }, EDGE, 0, { on: 2, wait: '@waits' }) + t.duo(X + 369, 398, 350, 'async def', 'Kotlin: suspend fun', { on: 4, now: ['4@async'], wait: '@suspend' }, NAVY, 0, { on: 4, wait: '@kotlin' }) + t.duo(X + 738, 398, 350, 'gather', 'The same order', { on: 5, now: ['5@gather'], wait: '@gather' }, GREEN, 0, { on: 5, wait: '@order' });
    s += w.cmd(X, 536, W, nb('results = await asyncio.gather(fetch(client, 1), fetch(client, 1), fetch(client, 1))'), { on: 5, now: ['5@gather'], wait: '@gather' }) + w.cmd(X, 582, W, nb('one by one: 3.2 s     gather: 1.0 s, results [1.0, 1.0, 1.0]'), { on: 6, now: ['6@second'], wait: '@took' }) + w.note(X, 632, 'Real output of pya/async_demo.py', { on: 6, wait: '@took' });
    return { s: s, dy: -4, go: t.act(6, list) };
  };

  // step 13: the forgotten word, and a sleep that stops all
  S[13] = function () {
    var s = '', X = 96, W = 1088, A = { x: 230, y: 188, z: 0, rx: -14, ry: -4 }, B1 = { x: 520, y: 188, z: 0, rx: -14, ry: -4 }, SL = { x: 780, y: 188, z: 0, rx: -14, ry: -8 }, CL = [0, 1, 2].map(function (i) { return { x: 930 + i * 96, y: 188, z: 0, rx: -14, ry: -4 }; });
    s += v.scene(v.shade('g13g', 1080, 60, .1) + v.solid('g13a', 'fetch(...)', 230, 100, 'sky', { d: 60, fs: 31, r: 18 }) + v.solid('g13b', 'Not sent', 210, 100, 'clay', { d: 60, fs: 31, r: 18 }) + v.solid('g13s', 'sleep', 130, 130, 'clay', { d: 50, fs: 30, r: 18 }) + CL.map(function (c, i) { return v.solid('g13c' + i, 'Call', 82, 84, 'sand', { d: 46, fs: 25, r: 14 }); }).join('') + v.solid('g13h', 'Trap 1', 230, 100, 'clay', { d: 60, fs: 33, r: 18 }) + v.solid('g13i', 'Trap 2', 230, 100, 'clay', { d: 60, fs: 33, r: 18 }), { on: 0 }, 'g13', [2600, '50% 28%']) + w.ar('M356,190 H390', [404, 190], { on: 3, wait: '@never' }) + w.txt(230, 288, 'No await', { on: 2, now: ['2@await'], wait: '@forgets' }, mid) + w.txt(870, 288, 'All calls stand still', { on: 6, now: ['6@stop'], wait: '@calls' }, mid);
    s += t.duo(X, 324, 530, 'Trap 1: the word await is missing', 'What happens? Make a guess', { on: 2, now: ['2@forgets'], wait: '@forgets' }, BAD, 0, { on: 2, wait: '@guess' }) + t.duo(X + 558, 324, 530, 'Trap 2: time.sleep in async code', 'Use await asyncio.sleep', { on: 5, now: ['5@sleep'], wait: '@sleep' }, BAD, 0, { on: 6, wait: '@stops' });
    s += w.term(X, 436, W, 146, 'The same script with one word less', { on: 3, now: [], wait: 0 }) + w.cmd(X + 12, 512, W - 24, nb("RuntimeWarning: coroutine 'fetch' was never awaited"), { on: 3, now: ['3@warning', '4@warnings'], wait: '@warning' }, 1) + w.cmd(X + 12, 556, W - 24, 'one by one: 0.0 s', { on: 4, now: ['4@goes'], wait: '@goes' }) + w.note(X, 614, 'Real output. No call went out, so it took no time', { on: 4, wait: '@goes' });
    return { s: s, go: t.act(6, [{ id: 'g13g', at: function () { return { x: 640, y: 274, z: -220 }; } }].concat([['h', 460, 0], ['i', 820, 260]].map(function (b) { var q = { x: b[1], y: 188, z: 0, rx: -14, ry: -4 }; return { id: 'g13' + b[0], at: function (n) { return n === 1 && q; }, m: { 1: function () { return v.drop(q, L(1, '@two', 0) + b[2], 620, 120); }, 2: function () { return t.goes(q, 0); } } }; })).concat([ { id: 'g13a', at: function (n) { return n > 1 && A; }, m: { 2: function () { return v.drop(A, L(2, '@function', 0), 640, 130); } } }, { id: 'g13b', at: function (n) { return n > 2 && B1; }, m: { 3: function () { return v.drop(B1, L(3, '@never', 0), 640, 130); } } }, { id: 'g13s', at: function (n) { return n > 4 && SL; }, m: { 5: function () { return v.drop(SL, L(5, '@sleep', 0), 640, 140); } } }]).concat(CL.map(function (c, i) { return { id: 'g13c' + i, at: function (n) { return n > 5 && c; }, m: { 6: function () { return v.slide(c, L(6, '@other', 0) + i * 140, 640, 200); } } }; }))) };
  };

  // step 14: the code of the new screen, and the real output of both
  S[14] = function () {
    var s = '', X = 96, W = 1088, R = [[23, '    ' + C.k('for') + ' attempt ' + C.k('in') + ' ' + C.f('range') + '(attempts):   ' + C.c('# 4'), ['2@four']], [26, '        ' + C.k('except') + ' httpx.TransportError ' + C.k('as') + ' e:', ['2@except']], [29, '            ' + C.k('if') + ' resp.status_code == ' + C.n('404') + ':   ' + C.c('# return "unknown"'), ['3@unknown', '3@know']], [40, '    ' + C.k('async with') + ' httpx.' + C.f('AsyncClient') + '(base_url=BASE, timeout=' + C.n('2.0') + ') ' + C.k('as') + ' client:', ['2@limit']], [41, '        rows = ' + C.k('await') + ' asyncio.' + C.f('gather') + '(*(' + C.f('one') + '(client, url) ' + C.k('for') + ' url ' + C.k('in') + ' CALLS.values()))', ['4@gather']]];
    s += w.ide(X, 104, W, 264, 'screen.py, five of its lines', { on: 0, now: ['1@screen'] }) + R.map(function (q, i) { return w.src(X + 12, 182 + i * 38, W - 24, q[0], q[1], { on: 0, now: q[2] }); }).join('');
    s += w.term(X, 382, W, 258, 'Real output, with the fake partner service of this course', { on: 5, now: [], wait: 0 }) + [['simple screen: empty, HTTPStatusError 503', 5, '@empty', ['5@empty'], 1], ['P-1001: settled', 6, '@three', ['6@rows'], 0], ['P-1002: ok', 6, '@three', ['6@rows'], 0], ['P-9999: unknown', 6, '@three', ['6@rows'], 0], ['0.5 s', 6, '@half', ['6@half'], 0]].map(function (r, i) { return w.cmd(X + 12, 456 + i * 40, W - 24, nb(r[0]), { on: r[1], now: r[3], wait: L(r[1], r[2]) + (i > 0 && i < 4 ? i * 160 : 0) }, r[4]); }).join('');
    return { s: s };
  };

  // step 15: three questions from top to bottom, and the best choice at the right
  S[15] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['One call at a time?', 'For example, one request', 'Yes', 'Normal code', 'It is easier to read', 2, 3, '@one', '@normal', '@easier', GREEN],
      ['Many slow calls that wait?', 'For example, calls to a model', 'Yes', 'async and gather', 'They wait together', 4, 5, '@many', '@async', '@gather', GREEN],
      ['Is it slow to calculate?', 'It does not wait', 'Yes', 'More processes', 'async does not help', 6, 7, '@calculates', '@processes', '@help', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: i ? 1 : 0, now: [r[5]], wait: i ? '@three+' + i * 250 : 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@three+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: i ? 1 : 0, wait: i ? '@three+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['No', 'No'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 16: two columns. Each rule has its reason under it
  S[16] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Catch the smallest error', 'And write its name', 2, '@smallest', '@name'],
      ['Set a time limit for each call', 'Each developer can see it', 3, '@limit', '@see'],
      ['Give each loop a last try', 'A longer wait each time', 4, '@last', '@longer'],
      ['Open with the word with', 'Files and connections', 5, '@with', '@files']]],
      ['Do not', '#F6E9E3', [
      ['Catch all errors', 'It hides your own mistakes', 7, '@all', '@hides'],
      ['Repeat a wrong request', 'It stays wrong', 8, '@repeat', '@stays'],
      ['Use a normal sleep in async', 'It stops all the calls', 9, '@sleep', '@stops']]]];
    D.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 1, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 17: the path, and the task
  S[17] = function () {
    var s = '', X = 96, TY = 430, T = track('g17', [['3 calls', 'sky', 2, '@three'], ['Limit', 'sand', 2, '@limit'], ['Try again', 'blue', 3, '@second'], ['Except', 'violet', 4, '@bad'], ['3 rows', 'mint', 1, '@three', 4, '@row']], 206, 104, 176);
    s += w.txt(X, 122, 'Three answers for the customer', { on: 1, now: ['1@three'], wait: '@customer' }, B) + T.s + [['Together', 2, '@together'], ['2 seconds', 2, '@time'], ['Only if busy', 3, '@busy'], ['By its name', 4, '@answer'], ['A full screen', 1, '@answers']].map(function (q, i) { return part(label(T.xs(i), 330, q[0]), { on: q[1], now: [q[1] + q[2]], wait: q[2] }); }).join('');
    s += part(k.paper(X, TY, 1088, 200, 'Your turn: one script that calls a service', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Open a script', 'It calls a service', 5, '@open', '@service'], ['Find the gap', 'No limit, or no plan', 6, '@find', '@limit'], ['Repair it, and test', 'Turn the service off', 7, '@add', '@off']].forEach(function (q, i) { var x = X + 26 + [0, 330, 690][i]; s += t.num(x + 16, TY + 102, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 110, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 150, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, go: t.act(7, T.go) };
  };
})();
