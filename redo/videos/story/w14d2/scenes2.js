/* Steps 10 to 17: the filter, the deep part, the cache, the provider, two checks, which design, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.h, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  function track(id, B, y, H, W0, wd) { // solid blocks on one line. B: [name, colour, beat, word]
    var n = B.length, st = 1088 / n, xs = function (i) { return 96 + st * i + st / 2; }, q = function (i) { return { x: xs(i), y: y, z: 0, rx: -14, ry: -4 }; };
    return { xs: xs, q: q, s: v.scene(v.shade(id + 'g', 1100, 60, .1) + B.map(function (b, i) { return v.solid(id + 'b' + i, b[0], W0, H, b[1], { d: 62, fs: 29, r: 18 }); }).join(''), { on: 0 }, id, [2600, '50% 25%']) + B.slice(1).map(function (b, i) { return w.ar('M' + (xs(i) + W0 / 2 + 14) + ',' + (y + 2) + ' H' + (xs(i + 1) - W0 / 2 - 24), [xs(i + 1) - W0 / 2 - 10, y + 2], { on: b[2], wait: b[3] }); }).join(''),
      go: [{ id: id + 'g', at: function () { return { x: 640, y: y + H / 2 + 30, z: -220 }; } }].concat(B.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 120); }; return { id: id + 'b' + i, at: function (nn) { return nn >= b[2] && q(i); }, m: m }; })) };
  }

  // step 10: three places for the filter, eight texts
  S[10] = function () {
    var s = '', X = 96, OWN = [0, 4, 6], R = [['No filter', 3, '@without', [0, 1, 2], '2 of a stranger', BAD, '@two'], ['After the search', 4, '@after', [0], 'Only 1 is left', BAD, '@one'], ['Inside the search', 5, '@inside', [0, 4, 6], 'All 3 are own', GREEN, '@three']], html = '', list = [], src = function (i) { return { x: X + 72 + i * 135, y: 184, z: 0, rx: -14, ry: -3 }; };
    for (var i = 0; i < 8; i++) (function (i) { var own = OWN.indexOf(i) >= 0; html += v.solid('g10a' + i, own ? 'Own' : 'Stranger', 122, 74, own ? 'blue' : 'sand', { d: 44, fs: 25, r: 14 }); list.push({ id: 'g10a' + i, at: function (n) { return n > 0 && src(i); }, m: { 1: function () { return v.drop(src(i), L(1, '@permission', 0) + i * 110, 480, 100); }, 2: function () { return hop(src(i), L(2, '@eight', 0) + i * 80, 10); } } }); })(i);
    R.forEach(function (r, j) { r[3].forEach(function (i, c) { var own = OWN.indexOf(i) >= 0, q = { x: X + 62 + j * 369 + c * 112, y: 372, z: 0, rx: -14, ry: -3 }, m = {}; html += v.solid('g10r' + j + c, own ? 'Own' : 'Stranger', 104, 68, own ? 'blue' : 'clay', { d: 40, fs: 22, r: 13 }); m[r[1]] = function () { var a = L(r[1], r[2], 0) + c * 200, p = mix(src(i), { s: .85 }); return [[0, mix(p, { o: 0 })], [a, mix(p, { o: 0 }), v.IO], [a + 120, p, v.IO], [a + 760, q]]; }; list.push({ id: 'g10r' + j + c, at: function (n) { return n >= r[1] && q; }, m: m }); }); });
    s += w.txt(X, 124, 'The eight texts, the best match first', { on: 2, wait: '@eight' }, B) + v.scene(html, { on: 0 }, 'g10', [2600, '50% 38%']);
    s += R.map(function (r, j) { return w.txt(X + 6 + j * 369, 292, r[0], { on: r[1], now: [r[1] + r[2]], wait: r[2] }, B) + t.duo(X + j * 369, 430, 350, r[4], ['The model reads them', 'The answer is weak', 'The model reads only these'][j], { on: r[1], now: [r[1] + r[6]], wait: r[6] }, r[5], 0, { on: r[1], wait: r[6] }); }).join('');
    s += t.duo(X, 540, 1088, 'Each text holds the id of its customer', 'The search gets the id from the login', { on: 6, now: ['6@id', '7@never'], wait: '@holds' }, NAVY, 0, { on: 6, wait: '@login' }) + w.txt(X, 124, 'Where does the check go?', { on: 1, off: 2, now: ['1@where'], wait: '@where' }, B) + w.note(1184 - 316, 124, 'filter_demo.py, made-up texts', { on: 2, wait: '@eight' });
    return { s: s, dy: -6, go: t.act(7, list) };
  };

  // step 11: two lists, fifty, five
  S[11] = function () {
    var s = '', X = 96, q = { a: { x: 236, y: 158 }, b: { x: 236, y: 268 }, m: { x: 620, y: 212 }, r: { x: 1020, y: 212 } }; Object.keys(q).forEach(function (o) { Object.assign(q[o], { z: 0, rx: -14, ry: -4 }); });
    s += v.scene(v.shade('g11g', 1080, 60, .1) + v.solid('g11a', 'Same words', 250, 80, 'sky', { d: 56, fs: 29, r: 16 }) + v.solid('g11b', 'Same meaning', 250, 80, 'violet', { d: 56, fs: 29, r: 16 }) + v.solid('g11m', 'Best 50', 250, 124, 'sand', { d: 64, fs: 34, r: 20 }) + v.solid('g11r', 'Best 5', 210, 124, 'mint', { d: 64, fs: 34, r: 20 }) + v.solid('g11s', 'The search', 280, 124, 'blue', { d: 64, fs: 34, r: 20 }), { on: 0 }, 'g11', [2600, '50% 28%']);
    s += part(k.halo(196, 172, 72, 72) + k.ink.portrait(196, 230, 1.35, 'cu6', 1, {}) + label(196, 270, 'Interviewer'), { on: 0, off: 3, now: ['1@interviewer'] }) + f.msg(284, 152, ['Explain one part', 'in depth.'], { on: 1, off: '2@picks', now: ['1@explain'], wait: '@explain' }) + w.who('Zoe', 1084, 230, 1.35, { on: 0, off: 3, now: ['2@zoe'] });
    s += w.ar('M376,162 H430 V200 H460', [474, 200], { on: 3, wait: '@merges' }) + w.ar('M376,270 H430 V230 H460', [474, 230], { on: 3, wait: '@merges' }) + w.ar('M760,214 H880', [894, 214], { on: 4, wait: '@ranks' });
    s += t.duo(X, 346, 530, 'The wrong text comes', 'No prompt can save the answer', { on: 2, now: ['2@without'], wait: '@without' }, BAD, 0, { on: 2, wait: '@save' }) + t.duo(X + 558, 346, 530, 'A second model ranks again', 'Slower, but more careful', { on: 4, now: ['4@second'], wait: '@second' }, NAVY, 0, { on: 4, wait: '@five' });
    s += t.duo(X, 456, 1088, 'Recall: is the correct text in the results?', 'Count it for each test question', { on: 5, now: ['5@measure'], wait: '@measure' }, GREEN, 0, { on: 5, wait: '@questions' }) + t.duo(X, 562, 1088, 'First this number, then the prompt', 'One change at a time', { on: 6, now: ['6@first'], wait: '@first' }, EDGE, 0, { on: 6, wait: '@prompt' });
    return { s: s, dy: -14, go: t.act(6, [{ id: 'g11g', at: function () { return { x: 640, y: 322, z: -220 }; } }, { id: 'g11s', at: function (n) { return n === 2 && q.m; }, m: { 2: function () { return v.drop(q.m, L(2, '@search', 0), 640, 100); }, 3: function () { return t.goes(q.m, 0); } } }].concat([['a', 3, '@words'], ['b', 3, '@meaning'], ['m', 3, '@merges'], ['r', 4, '@five']].map(function (b) { var m = {}; m[b[1]] = function () { return v.drop(q[b[0]], L(b[1], b[2], 0), 640, 130); }; return { id: 'g11' + b[0], at: function (n) { return n >= b[1] && q[b[0]]; }, m: m }; }))) };
  };

  // step 12: a cache that mixes on and off
  S[12] = function () {
    var s = '', X = 96, W = 1088, C1 = { x: 640, y: 206, z: 0, rx: -14, ry: -4 }, ON = { x: 220, y: 158, z: 0, rx: -14, ry: -4 }, OF = { x: 220, y: 262, z: 0, rx: -14, ry: -4 }, OUT = { x: 1060, y: 206, z: 0, rx: -14, ry: -4 };
    s += v.scene(v.shade('g12g', 1080, 60, .1) + v.solid('g12o', 'Turn on?', 230, 76, 'sky', { d: 52, fs: 30, r: 16 }) + v.solid('g12f', 'Turn off?', 230, 76, 'clay', { d: 52, fs: 30, r: 16 }) + v.solid('g12c', 'Old answers', 260, 130, 'sand', { d: 70, fs: 33, r: 21 }) + v.solid('g12y', '“Turn it on”', 236, 100, 'mint', { d: 60, fs: 29, r: 18 }) + v.solid('g12x', '“Turn it on”', 236, 100, 'clay', { d: 60, fs: 29, r: 18 }), { on: 0 }, 'g12', [2600, '50% 28%']);
    s += w.ar('M352,160 H416 V194 H478', [492, 194], { on: 2, wait: '@old' }) + w.ar('M352,264 H416 V222 H478', [492, 222], { on: 3, wait: '@off' }) + w.ar('M790,208 H912', [926, 208], { on: 2, wait: '@goes' });
    s += w.term(X, 332, W, 146, 'uv run python cache_trap.py', { on: 3, now: [], wait: '@on' }) + [['1.00  How do I turn on AutoPay?    -> Go to Settings, then AutoPay ...', 3, '@on', ['3@on'], 0], ['0.71  How do I turn off AutoPay?   -> Go to Settings, then AutoPay ...', 4, '@off', ['4@off', '4@steps'], 1]].map(function (q, i) { return w.cmd(X + 12, 408 + i * 44, W - 24, nb(q[0]), { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += t.duo(X, 498, 530, 'A few general questions only', 'Tested, and never private data', { on: 5, now: ['5@general'], wait: '@general' }, GREEN, 0, { on: 5, wait: '@never' }) + t.duo(X + 558, 498, 530, 'A cache for the start of the prompt', 'The model still writes each answer', { on: 6, now: ['6@start'], wait: '@start' }, GREEN, 0, { on: 6, wait: '@writes' }) + w.note(X, 632, 'Real output, shorter. The cache accepts a score of 0.6 or more', { on: 3, wait: '@same' });
    return { s: s, dy: -4, go: t.act(6, [{ id: 'g12g', at: function () { return { x: 640, y: 318, z: -220 }; } }, { id: 'g12y', at: function (n) { return (n === 2 || n === 3) && OUT; }, m: { 2: function () { return v.slide(OUT, L(2, '@goes', 0), 640, -200); }, 4: function () { return t.goes(OUT, L(4, '@gets', 0) - 200); } } }].concat([['c', C1, 1, '@cache'], ['o', ON, 2, '@question'], ['f', OF, 3, '@off'], ['x', OUT, 4, '@gets']].map(function (b) { var m = {}; m[b[2]] = function () { return v.drop(b[1], L(b[2], b[3], 0), 640, 130); }; return { id: 'g12' + b[0], at: function (n) { return n >= b[2] && b[1]; }, m: m }; }))) };
  };

  // step 13: four steps down, and never an empty page
  S[13] = function () {
    var s = '', X = 96, BL = [['Try again', 'sky', 2, '@tries', 3, '@stops'], ['Provider 2', 'sky', 3, '@second', 4, '@fails'], ['Search only', 'sand', 4, '@results', 0, ''], ['A person', 'mint', 5, '@person', 0, '']], q = function (i) { return { x: X + 136 + i * 272, y: 206 + i * 42, z: 0, rx: -14, ry: -4 }; }, list = [{ id: 'g13g', at: function () { return { x: 640, y: 430, z: -240 }; } }], html = v.shade('g13g', 1100, 60, .1) + v.solid('g13p', 'Provider 1', 236, 98, 'clay', { d: 62, fs: 30, r: 18 }), P1 = { x: 1040, y: 200, z: 0, rx: -14, ry: -4 };
    /* the first provider goes down, and it leaves when the calls to it stop */ list.push({ id: 'g13p', at: function (n) { return n > 0 && n < 3 && P1; }, m: { 1: function () { var d = v.drop(P1, L(1, '@provider', 0), 600, 110), e = Math.max(d[d.length - 1][0] + 200, L(1, '@down', 0)); return d; }, 3: function () { return t.goes(P1, L(3, '@stops', 0)); } } });
    BL.forEach(function (b, i) { html += v.solid('g13b' + i, b[0], 226, 98, b[1], { d: 62, fs: 30, r: 18 }) + (b[4] ? v.solid('g13x' + i, b[0], 226, 98, 'clay', { d: 62, fs: 30, r: 18 }) : ''); var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 130); }; if (b[4]) m[b[4]] = function () { return t.goes(q(i), L(b[4], b[5], 0)); }; list.push({ id: 'g13b' + i, at: function (n) { return n >= b[2] && !(b[4] && n >= b[4]) && q(i); }, m: m }); if (b[4]) { var z = {}; z[b[4]] = function () { return t.comes(q(i), L(b[4], b[5], 0), [[L(b[4], b[5], 300), q(i)]]); }; list.push({ id: 'g13x' + i, at: function (n) { return n >= b[4] && q(i); }, m: z }); } });
    s += w.txt(X, 120, 'The model does not answer', { on: 1, now: ['1@down'], wait: '@down' }, B) + v.scene(html, { on: 0 }, 'g13', [2600, '50% 38%']) + w.no(1172, 140, { on: 1, off: 3, wait: '@down' });
    s += [['Wait a little longer', 'Each time', 2, '@waits', '@longer', EDGE], ['Stop the calls', 'Take another one', 3, '@stops', '@second', EDGE], ['Results only', 'With the same filter', 4, '@results', '@filter', EDGE], ['Always possible', 'A person takes over', 5, '@always', '@take', GREEN]].map(function (r, i) { return t.duo(X + i * 276, 442, 260, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[5], 0, { on: r[2], wait: r[4] }); }).join('');
    s += t.duo(X, 548, 1088, 'Each step is worse than the one before', 'But the customer never gets an empty page', { on: 6, now: ['6@worse', '6@never'], wait: '@worse' }, NAVY, 0, { on: 6, wait: '@never' });
    return { s: s, dy: -6, go: t.act(6, list) };
  };

  // step 14: a judge for each answer, or a cheap check first
  S[14] = function () {
    var s = '', X = 96, html = '', list = [], FA = { x: 940, y: 330, z: -10, rx: -13, ry: -4 }, C = [['600 ms', 200, 'clay', 2, '@six', 860], ['80 ms', 44, 'mint', 5, '@eighty', 1040]];
    for (var i = 0; i < 10; i++) (function (i) { var q = { x: X + 40 + i * 62, y: 208, z: 0, rx: -14, ry: -3 }, up = mix(q, { y: 170, z: 40 }), odd = i === 6; html += v.solid('g14t' + i, '', 52, 62, 'sky', { d: 40, r: 12 }) + (odd ? v.solid('g14x', '?', 52, 62, 'clay', { d: 40, fs: 30, r: 12 }) : ''); list.push({ id: 'g14t' + i, at: function (n) { return n > 0 && !(odd && n > 3) && q; }, m: { 1: function () { return v.drop(q, L(1, '@answer', 0) + i * 90, 480, 100); }, 3: function () { return hop(q, L(3, '@looks', 0) + i * 90, 10); }, 4: odd ? function () { return t.goes(q, L(4, '@one', 0)); } : function () { return [[0, q], [10, q]]; } } }); if (odd) list.push({ id: 'g14x', at: function (n) { return n > 3 && up; }, m: { 4: function () { var a = L(4, '@one', 0); return t.comes(q, a, [[a + 300, q, v.IO], [a + 800, up]]); } } }); })(i);
    html += v.solid('g14f', '', 440, 16, 'slate', { d: 100, r: 8 }) + C.map(function (c, j) { return v.solid('g14c' + j, c[0], 150, c[1], c[2], { d: 72, fs: 30, r: 16 }); }).join(''); list.push({ id: 'g14f', at: function () { return FA; } }); C.forEach(function (c, j) { var q = { x: c[5], y: 318 - c[1] / 2, z: 0, rx: -13, ry: -4 }, m = {}; m[c[3]] = function () { return v.drop(q, L(c[3], c[4], 0), 700, 150); }; list.push({ id: 'g14c' + j, at: function (n) { return n >= c[3] && q; }, m: m }); });
    s += w.txt(X, 128, 'Ten answers', { on: 1, wait: '@answer' }, B) + v.scene(html, { on: 0 }, 'g14', [2600, '50% 38%']) + w.txt(860, 382, '$1,600 a day', { on: 2, now: ['2@sixteen'], wait: '@sixteen' }, mid) + w.txt(1040, 382, '$160 a day', { on: 5, now: ['5@tenth'], wait: '@tenth' }, mid);
    s += t.duo(X, 282, 588, 'A cheap check looks at each answer', 'Does it use the words of the sources?', { on: 3, now: ['3@cheap'], wait: '@cheap' }, GREEN, 0, { on: 3, wait: '@words' });
    s += t.duo(X, 410, 530, 'A judge reads each answer', 'Slow and expensive', { on: 1, now: ['1@judge', '2@adds'], wait: '@judge' }, BAD, 0, { on: 2, wait: '@dollars' }) + t.duo(X + 558, 410, 530, 'The judge reads 1 of 10', 'Only the strange one', { on: 4, now: ['4@judge'], wait: '@judge' }, GREEN, 0, { on: 4, wait: '@judge' });
    s += t.duo(X, 512, 1088, 'DoorDash built its support bot in this way', 'A cheap check first, then the judge', { on: 6, now: ['6@company'], wait: '@company' }, EDGE, 0, { on: 6, wait: '@way' }) + w.note(X, 648, 'guard_cost.py: example numbers. The cheap check takes 20 ms', { on: 2, wait: '@six' });
    return { s: s, dy: -8, go: t.act(6, list) };
  };

  // step 15: three questions from top to bottom, and the best choice at the right
  S[15] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['Is there little text?', 'Less than about 500 pages', 'Yes', 'One prompt with a cache', 'No search at all', 2, 3, '@little', '@cache', '@skip', GREEN],
      ['Does it depend on the customer?', 'For example, a payment date', 'Yes', 'A filter', 'Inside the search', 4, 5, '@depend', '@filter', '@inside', GREEN],
      ['Can a wrong answer hurt?', 'It costs money, or harms a person', 'Yes', 'A check', 'And a way to a person', 6, 7, '@wrong', '@check', '@way', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: r[5], now: [r[5]], wait: 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@three+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: r[5], wait: r[7] });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['Next', 'Next'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 16: two columns. Each rule has its reason under it
  S[16] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Ask first', 'Draw second', 2, '@ask', '@draw'],
      ['Say each number', 'Others can correct it', 3, '@number', '@correct'],
      ['Test with two customers', 'One never shows a leak', 4, '@two', '@leak'],
      ['Say what you give up', 'Each choice has a price', 5, '@give', '@price']]],
      ['Do not', '#F6E9E3', [
      ['Trust a sentence in the prompt', 'Not with private data', 7, '@trust', '@private'],
      ['Go deep on each part', 'No time is left for failures', 8, '@deep', '@time'],
      ['Stop at the boxes', 'Say how you measure the bot', 9, '@boxes', '@measure']]]];
    D.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) - 1 : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) - 1 : 1, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 17: the path, and the task
  S[17] = function () {
    var s = '', X = 96, TY = 430, T = track('g17', [['Ask', 'sky', 2, '@asks'], ['Count', 'sand', 2, '@counts'], ['Draw', 'blue', 2, '@draws'], ['Go deep', 'violet', 3, '@deep'], ['Break it', 'clay', 3, '@breaks']], 206, 104, 170);
    // sentence 1: a stranger comes to the search, and the filter in it stops him
    var P = { a: { x: 250, y: 238 }, b: { x: 494, y: 238 }, c: { x: 470, y: 238 }, f: { x: 716, y: 238 }, z: { x: 950, y: 238 } }; Object.keys(P).forEach(function (o) { Object.assign(P[o], { z: 0, rx: -14, ry: -4 }); });
    s += v.scene(v.solid('g17z', 'The search', 350, 124, 'sky', { d: 62, fs: 32, r: 20 }) + v.solid('g17f', 'Filter', 150, 150, 'blue', { d: 72, fs: 32, r: 20 }) + v.solid('g17x', 'Stranger', 220, 96, 'clay', { d: 56, fs: 30, r: 18 }), { on: 0 }, 'g17s', [2600, '50% 28%']) + w.no(P.c.x + 128, 182, { on: 1, off: 2, wait: L(1, '@stays', 0) + 700 });
    s += w.txt(X, 122, 'The stranger stays out: the filter is inside the search', { on: 1, now: ['1@stranger'], wait: '@stranger' }, B) + T.s + [['Questions', 2, '@asks'], ['Calls, dollars', 2, '@counts'], ['One message', 2, '@message'], ['The search', 3, '@search'], ['Failures', 3, '@own']].map(function (q, i) { return part(label(T.xs(i), 330, q[0]), { on: q[1], now: [q[1] + q[2]], wait: q[2] }); }).join('');
    s += part(k.paper(X, TY, 1088, 200, 'Your turn: ten minutes on a clock', NAVY), KP({ on: 4, now: [], wait: 0 }));
    [['Take a chatbot', 'Or our support bot', 4, '@take', '@support'], ['Draw the path', 'Of one message', 5, '@draw', '@message'], ['Mark the check', 'Who may read what?', 6, '@mark', '@who']].forEach(function (q, i) { var x = X + 26 + [0, 350, 710][i]; s += t.num(x + 16, TY + 102, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 110, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 150, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, go: t.act(6, T.go.concat([['z', P.z], ['f', P.f]].map(function (b) { return { id: 'g17' + b[0], at: function (n) { return n <= 1 && b[1]; }, m: { 2: function () { return t.goes(b[1], 0); } } }; }), [{ id: 'g17x', at: function (n) { return n === 0 ? P.a : n === 1 && P.c; }, m: { 1: function () { var a = L(1, '@stays', 0) - 100; return [[0, P.a], [a, P.a, v.IO], [a + 700, P.b, v.OUT], [a + 1000, P.c]]; }, 2: function () { return t.goes(P.c, 0); } } }])) };
  };
})();
