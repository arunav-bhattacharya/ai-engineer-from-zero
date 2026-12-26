/* Steps 2 to 9: the slow query, distance in numbers, the old press (one time), one search in the index, the layers, the miss, the candidates.
   The plan is from a real run: 300,000 rows with 384 numbers, Postgres 18, pgvector 1.0. The small numbers of step 3 are an example. */
(function () {
  var k = KIT, S = k.S, t = k.g, h = k.so, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd, PETER = Object.assign({}, k.CAST.Peter, { hat: undefined });

  // step 2: the issue, and the plan of the query
  S[2] = function () {
    var s = '', X = 96, IW = 520, y = function (i) { return 408 + i * 36; };
    s += part(k.halo(1010, 284, 42, 18) + k.draw('Figure', 1010, 284, 1.7, PETER) + label(1010, 316, 'Peter'), { on: 0, now: ['1@peter', '3@peter'] });
    s += w.issue(X, 106, IW, 218, 'Search gets slower each month', 214, { on: 0, now: ['2@issue'] }, { repo: 'farm-market / search', by: 'this morning' }) + w.comment(X + 16, 236, IW - 32, 'support', [['Customers say', 'the list comes late', { on: 2, now: [], wait: '@slower' }, '#8E4636']], { on: 2, wait: '@issue' });
    s += t.term(X, 344, 1088, 258, 'Terminal: psql', { on: 3, now: ['3@terminal'], wait: 0 });
    [['market=# EXPLAIN ANALYZE SELECT id FROM offers ORDER BY embedding &lt;=&gt; $1 LIMIT 10;', 3, '@plan', []], ['Limit (actual time=140.645..143.006 rows=10)', 4, '@list', ['4@time']], ['  -&gt; Sort: top-N heapsort', 4, '@steps', ['4@steps']], ['     -&gt; Parallel Seq Scan on offers (rows=100000 loops=3)', 4, '@steps+300', ['5@sequential', '5@full']], ['Execution Time: 143.033 ms', 4, '@time', ['4@time']]].forEach(function (l, i) { s += t.cmd(X + 12, y(i) + 12, 1064, l[0], { on: l[1], now: l[3], wait: l[2] }, 0); });
    s += part(label(0, 246, 'It reads the full table', null, { left: 640 }), { on: 5, now: ['5@full'], wait: '@full' }) + t.note(1184, 632, 'Our test: 300,000 rows. The plan is shortened', { on: 4, wait: '@steps' }, 'end');
    return { s: s, dy: 2 };
  };

  // step 3: distance in numbers
  S[3] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 28, X + 420, X + 800];
    s += t.grid(X, 104, W, 54, 66, CC, [['The text', { on: 0 }], ['Its vector', { on: 2, wait: '@vector' }], ['Distance to the question', { on: 4, wait: '@distance' }]], [
      [['“Light wooden ladder”', { on: 0, now: ['1@question', '4@question'] }, B, 360], ['[0.8, 0.3, 0.0]', { on: 3, now: ['4@question'], wait: '@three' }, {}, 220], ['the question', { on: 1, now: [], wait: '@question' }, t.GREY, 220]],
      [['Wooden ladder', { on: 0, now: ['1@offers', '4@ladder'] }, B, 360], ['[0.9, 0.1, 0.0]', { on: 3, now: ['4@numbers'], wait: '@three+250' }, {}, 220], ['0.031', { on: 4, now: ['4@small'], wait: '@small' }, t.G, 90]],
      [['Apple press', { on: 0, now: ['1@offers', '5@press'] }, B, 360], ['[0.1, 0.9, 0.1]', { on: 3, now: ['5@numbers'], wait: '@three+500' }, {}, 220], ['0.550', { on: 5, now: ['5@large'], wait: '@large' }, t.BAD, 90]]], { on: 0 });
    s += part('<rect class="bar" x="' + (X + 912) + '" y="247" width="8" height="24" rx="4"/>', KP({ on: 4, wait: '@small' })) + part('<rect class="bar" x="' + (X + 912) + '" y="313" width="138" height="24" rx="4"/>', KP({ on: 5, wait: '@large' }));
    s += [193, 259, 325].map(function (y, i) { return part(text(CC[1], y + 8, '[ …, …, … ]'), KP({ on: 2, off: '3@three', wait: L(2, '@list', 0) + i * 200 })); }).join('') + t.duo(X, 384, 470, 'A model', 'Text in, a list of numbers out', { on: 2, off: 6, now: ['2@model'], wait: '@model' }, NAVY, 0, { on: 2, off: 6, wait: '@list' });
    s += t.ide(X, 384, 640, 224, 'search.sql', { on: 6, now: ['6@query'], wait: 0 });
    [[C.k('SELECT') + ' id ' + C.k('FROM') + ' offers', '@query', []], [C.k('ORDER BY') + ' embedding &lt;=&gt; question', '@sorts', ['6@sorts', '7@sort']], [C.k('LIMIT') + ' ' + C.n('10'), '@ten', ['6@ten']]].forEach(function (l, i) { s += t.src(X + 12, 468 + i * 44, 616, i + 1, l[0], { on: 6, now: l[2], wait: l[1] }); });
    s += t.duo(760, 384, 424, 'To sort all rows', 'It must read all rows', { on: 7, now: ['7@read'], wait: 0 }, NAVY, 0, { on: 7, wait: '@read' }) + t.duo(760, 502, 424, 'Exact search', 'Slow, and it never misses', { on: 8, now: ['8@exact'], wait: '@exact' }, '#7FA487', 0, { on: 8, wait: '@slow' });
    s += t.note(1184, 634, 'Example numbers. Real vectors have hundreds', { on: 3, wait: '@example' }, 'end');
    return { s: s, dy: 2 };
  };

  // step 4: four calls from person to person, each one closer to the press
  S[4] = function () {
    var s = h.barn({ on: 0, off: 4 }) + h.bpress({ on: 0, off: 4, now: ['2@press'] }) + h.bpeter(PETER, { on: 0, off: '3@phone', now: ['1@peter'] }) + h.bpeter(PETER, { on: 3, off: 4, now: ['3@he'], wait: '@phone' }, 'phone') + part(label(716, 616, 'Peter'), { on: 0, off: 4, now: ['1@peter', '3@he'] }) + part(label(0, 150, 'It does not turn', [h.bat(60, 8, 84)[0], h.bat(60, 8, 84)[1]], { right: 1184, from: [1100, 170] }), { on: 2, off: 4, now: ['2@turn'], wait: '@turn' });
    s += h.press({ on: 4, now: ['6@closer'] }) + h.yard({ on: 4, wait: 0 }) + h.tractor({ on: 4, wait: '@woman' }) + h.winep({ on: 5, wait: '@wine' }), WHO = { peter: PETER, dealer: h.DEALER, woman: h.WOMAN, wine: h.WINE, apple: h.APPLE };
    [['peter', 4, 0, ['4@he']], ['dealer', 4, 0, ['4@dealer']], ['woman', 4, '@woman', ['4@woman']], ['wine', 5, '@man', ['5@man']], ['apple', 5, '@man#2', ['5@apple']]].forEach(function (q) { var o = { on: q[1], now: q[3], wait: q[2] }; s += h.who(q[0], WHO[q[0]], o) + h.name(q[0], o); });
    s += t.duo(96, 108, 470, 'Phone every workshop', 'The best person, but it takes months', { on: 3, off: '4@dealer', now: ['3@every'], wait: '@phone' }, RED, 0, { on: 3, off: '4@dealer', wait: '@best' }) + t.duo(96, 108, 470, 'Ask somebody who knows people', 'Each call brings him closer', { on: 4, now: ['4@asks', '6@call'], wait: '@dealer' }, '#7FA487', 0, { on: 4, wait: '@names' });
    s += h.call('peter', 'dealer', 1, { on: 4, wait: '@asks' }) + h.call('dealer', 'woman', 2, { on: 4, wait: '@names' }) + h.call('woman', 'wine', 3, { on: 5, wait: '@names' }) + h.call('wine', 'apple', 4, { on: 5, wait: '@names#2' });
    s += part(label(0, 150, 'It does not turn', null, { right: 1184 }), { on: 4 });
    return { s: s };
  };

  // step 5: the parts of the story get their place in the database
  S[5] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 68, CC = [X + 110, X + 430, X + 700], y = function (i) { return Y + HD + 2 + i * H + H / 2; }, fig = function (i, look, o) { return part(k.ink.portrait(X + 60, y(i) + 26, .6, look.who, 1, {}), KP(o)); };
    s += t.grid(X, Y, W, HD, H, CC, [['In his story', { on: 4 }], ['In the database', { on: 4, wait: '@database' }], ['What it does', { on: 4, wait: '@database+200' }]], [
      [['A person', { on: 4, wait: 0, now: ['4@person'] }], ['One offer', { on: 4, now: ['4@offer'], wait: '@offer' }, B, 230], ['Knows only a few others', { on: 5, wait: '@few' }]],
      [['A call', { on: 4, wait: 0 }], ['One step of the search', { on: 4, now: ['4@search'], wait: '@search' }, B, 262], ['Goes to a closer offer', { on: 4, wait: '@search+500' }]],
      [['The press', { on: 4, now: ['4@press'], wait: '@press' }], ['The question', { on: 4, now: ['4@question'], wait: '@question' }, B, 230], ['What the search must reach', { on: 4, wait: '@press' }]],
      [['The address book', { on: 5, wait: '@address' }], ['The index', { on: 5, now: ['5@index'], wait: '@index' }, B, 230], ['Stores who is close to whom', { on: 5, wait: '@stores' }]],
      [['The old man', { on: 4, wait: 0 }], ['The row that is missed', { on: 6, now: ['6@risk'], wait: '@risk' }, B, 262], ['Nobody names it, no error', { on: 6, wait: '@best' }, t.BAD]]], { on: 4 });
    s += fig(0, h.WINE, { on: 4, wait: 0 }) + part(k.draw('DeskPhone', X + 60, y(1) + 16, .34), KP({ on: 4, wait: 0 })) + part(k.draw('ApplePress', X + 58, y(2) + 20, .52), KP({ on: 4, wait: '@press' })) + part(k.draw('PhoneBook', X + 60, y(3) + 18, .56), KP({ on: 5, wait: '@address' })) + fig(4, h.OLD, { on: 4, wait: 0 });
    // sentences 2 and 3: he meets the old man; the four of the chain stand apart, and none of them knew him
    var man = function (look, x, z, o, f) { return k.solid(k.draw('Figure', x, 436, z, Object.assign({}, look, f)), o, k.halo(x, 436, 30 * z, 14 * z)); };
    s += man(PETER, 800, 2.1, { on: 2, off: 4, now: ['2@he'], wait: 0 }) + part(label(800, 482, 'Peter'), { on: 2, off: 4, now: ['2@he'], wait: 0 }) + man(h.OLD, 1000, 2.1, { on: 2, off: 4, now: ['2@old', '3@man'], wait: '@meets' }, { flip: 1 }) + part(label(1000, 482, 'The old man'), { on: 2, off: 4, now: ['2@old', '3@man'], wait: '@old' });
    s += [h.DEALER, h.WOMAN, h.WINE, h.APPLE].map(function (q, i) { return man(q, 150 + i * 116, 1.5, { on: 3, off: 4, now: ['3@others', '3@chain'], wait: L(3, '@all', 0) + i * 90 }); }).join('') + part(label(324, 482, 'The chain of calls'), { on: 3, off: 4, now: ['3@chain'], wait: '@others' });
    s += t.duo(X, 522, 532, 'The old man', 'He built such presses for 30 years', { on: 2, now: ['2@thirty'], wait: '@old' }, '#8DA3C4', 0, { on: 2, wait: '@thirty' }) + t.duo(652, 522, 532, 'Nobody in the chain knew him', 'So Peter did not find him', { on: 3, now: ['3@nobody'], wait: '@nobody' }, RED, 0, { on: 3, wait: '@knew' });
    // sentence 1: the end of the story, the press turns again and gives juice
    s = h.barn({ on: 0, off: 2 }) + h.bpress({ on: 0, off: '1@turns' }) + h.bpress({ on: 1, off: 2, now: ['1@turns'], wait: '@turns' }, { wheel: 'wheel5', juice: .8 }) + h.bpeter(PETER, { on: 0, off: 2 }) + part(label(716, 616, 'Peter'), { on: 0, off: 2 }) + part(label(0, 150, 'It turns again', [h.bat(60, 8, 84)[0], h.bat(60, 8, 84)[1]], { right: 1184, from: [1100, 170] }), { on: 1, off: 2, now: ['1@turns'], wait: '@turns' }) + s;
    return { s: s, dy: 2, go: { 1: function (mv) { if (mv) k.el('wheel5').animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 3000, fill: 'forwards' }); } } };
  };

  // the board of the index: offers as blocks, and links between offers that are close. The question is the violet block. Nodes: [x, y, name, width]
  var N = { chair: [-216, 118, 'Garden chair', 164], a: [-250, 12], b: [-86, 164], steel: [-78, 30, 'Steel ladder', 160], c: [44, 128], d: [-130, -82], wood: [118, 4, 'Wooden ladder', 178], e: [212, 104], f: [62, -98], p: [-250, -96], r: [-180, -160], u: [252, -70], z: [150, 178], x: [232, 180] };
  var LINK = [['chair', 'a'], ['chair', 'b'], ['chair', 'steel'], ['steel', 'c'], ['steel', 'd'], ['steel', 'wood'], ['wood', 'e'], ['wood', 'f'], ['a', 'p'], ['p', 'r'], ['r', 'd'], ['e', 'x'], ['x', 'z'], ['c', 'z'], ['e', 'u']];
  var svg = function (id, inner) { return '<div class="a" id="' + id + '" style="left:0;top:0"><svg class="a" style="left:-330px;top:-230px;overflow:visible" width="660" height="460" viewBox="-330 -230 660 460">' + inner + '</svg></div>'; };
  var net = function (id, P, o, stepOf, best) {      // stepOf: { chair: [sentence, ms], ... } when a node is compared; its walk gets the blue colour
    var items = [{ k: 'slab', t: '', w: 660, h: 440, c: k.PALE, f: { d: 76, r: 40 }, x: 0, y: 0, z: 0, path: [[0]] }], n;
    for (n in N) { var q = N[n], big = !!q[2], at = stepOf[n]; items.push({ k: n, t: q[2] || '', w: big ? q[3] : 44, h: big ? 52 : 38, c: big ? 'white' : 'slate', c2: at ? (big ? 'blue' : 'sky') : 0, f: { d: 20, r: 12, fs: 23 }, x: q[0], y: q[1], z: 24, path: at ? (at[0] ? [[0], [at[0], 'hop', at[1], 760, 0, 1]] : [[0, 'x', 0, 0, 0, 1]]) : [[0]] }); }
    items.push({ k: 'ask', t: 'Question', w: 124, h: 48, c: 'violet', f: { d: 20, r: 24, fs: 22 }, x: 176, y: -148, z: 30, path: [[0]] });
    if (best) items.push(best);
    var grey = '<path d="' + LINK.map(function (l) { var a = N[l[0]], b = N[l[1]]; return 'M' + a[0] + ',' + a[1] + ' L' + b[0] + ',' + b[1]; }).join(' ') + '" stroke="#9FB2D3" stroke-width="3" fill="none"/>';
    var d = k.d3({ id: id, g: 0, P: P, W: 660, H: 440, items: items, cam: [2400, '34% 42%'], o: o, pre: v.shade(id + 'F', 700, 54, .13) + svg(id + 'L', grey) });
    d.extra = function () { v.move(id + 'F', false, [[0, { x: P.x + 8, y: P.y + 262, z: -200 }]]); v.move(id + 'L', false, [[0, v.on(P, { x: 0, y: 0, z: 2 })]]); };
    return d;
  };
  var withL = function (d) { var g = {}, n; for (n in d.go) (function (n) { g[n] = function (mv) { d.go[n](mv); d.extra(); }; })(n); return g; };

  // step 6: one search, from neighbor to neighbor
  S[6] = function () {
    var P = { x: 442, y: 330, rx: 8, ry: 15 }, T = { chair: [2, L(2, '@garden', 100)], a: [2, L(2, '@neighbors', 0)], b: [2, L(2, '@neighbors', -200)], steel: [3, L(3, '@steel', 100)], c: [4, L(4, '@neighbors', 0)], d: [4, L(4, '@neighbors', -200)], wood: [4, L(4, '@wooden', 100)], e: [5, L(5, '@neighbor', 0)], f: [5, L(5, '@neighbor', -250)] };
    var d = net('k6', P, { on: 0 }, T), s = d.s, X = 824, W = 360;
    s += t.duo(X, 108, W, '1. Garden chair', 'Compare its neighbors', { on: 2, now: ['2@garden'], wait: '@garden' }, '#8DA3C4', 0, { on: 2, wait: '@compares' }) + t.duo(X, 220, W, '2. Steel ladder', 'Closer, so go there', { on: 3, now: ['3@steel'], wait: '@steel' }, '#8DA3C4', 0, { on: 3, wait: '@goes' });
    s += t.duo(X, 332, W, '3. Wooden ladder', 'Closer again', { on: 4, now: ['4@wooden'], wait: '@wooden' }, '#8DA3C4', 0, { on: 4, wait: '@closer' }) + t.duo(X, 444, W, 'Stop', 'No neighbor is closer', { on: 5, now: ['5@stops'], wait: '@stops' }, NAVY, 0, { on: 5, wait: '@stops+200' });
    s += part(label(0, 592, '9 offers compared, all others skipped', null, { right: 1184 }), { on: 6, now: ['6@nine'], wait: '@nine' });
    return { s: s, go: withL(d) };
  };

  // step 7: three plates of glass that lie, one over the other, and one search that goes down
  S[7] = function () {
    var X = 398, Yl = [176, 330, 492], WP = 600, HP = 268, cam = [2200, '32% 40%'], P = function (l) { return { x: X, y: Yl[l], z: -l * 6, rx: 63, rz: 0 }; }, items = [], pre = '', i, l;
    var D = [[[-200, 40], [-20, -60], [170, 50]], [[-230, -70], [-200, 40], [-90, 70], [-20, -60], [90, 60], [170, 50], [120, -80]], [[-250, 80], [-230, -70], [-200, 40], [-150, -100], [-90, 70], [-70, -10], [-20, -60], [20, 90], [90, 60], [60, -20], [120, -80], [170, 50], [200, -40], [240, 90], [250, -100], [150, 105]]];
    var LK = [[[0, 1], [1, 2]], [[0, 1], [1, 2], [1, 3], [2, 4], [4, 5], [3, 6], [5, 6]], [[0, 2], [1, 2], [1, 3], [2, 4], [4, 5], [5, 6], [3, 6], [4, 7], [7, 8], [8, 9], [9, 10], [8, 11], [11, 12], [12, 10], [11, 13], [12, 14], [13, 15], [6, 9]]];
    for (l = 0; l < 3; l++) {
      pre += svg('k7n' + l, '<path d="' + LK[l].map(function (q) { var a = D[l][q[0]], b = D[l][q[1]]; return 'M' + a + ' L' + b; }).join(' ') + '" stroke="#8FA6CF" stroke-width="4" fill="none"/>');
      items.push({ k: 'p' + l, t: '', w: WP, h: HP, c: k.PALE, f: { d: 16, r: 34 }, at: P(l), path: [[0]] });
      D[l].forEach(function (q, i) { items.push({ k: 'd' + l + '_' + i, t: '', w: 30, h: 30, c: 'slate', f: { d: 14, r: 9 }, at: v.on(P(l), { x: q[0], y: q[1], z: 18 }), path: [[0]] }); });
    }
    var on = function (l, i, z) { var q = D[l][i]; return v.on(P(l), { x: q[0], y: q[1], z: z || 36 }); }, WAY = [on(0, 0), on(0, 1), on(1, 3), on(1, 6), on(2, 10), on(2, 12)], up = function (p, m) { return Object.assign({}, p, { y: p.y - (m || 34) }); };
    items.push({ k: 'ball', t: '', w: 42, h: 42, c: 'blue', f: { d: 26, r: 13 }, at: WAY[0], path: [[2, 'drop', L(2, '@top', 0), 700], [3, 'go', L(3, '@step', 0), 900, WAY[1]], [4, 'go', L(4, '@down', 0), 900, WAY[3]], [5, 'go', L(5, '@bottom', 0), 900, WAY[5]]], up: 30 });
    var d = k.d3({ id: 'k7', g: 0, items: items, cam: cam, pre: pre }), s = d.s, R = 760, W = 424;
    var go = {}; for (var n in d.go) (function (n) { go[n] = function (mv) {
      d.go[n](mv); for (var l = 0; l < 3; l++) v.move('k7n' + l, false, [[0, v.on(P(l), { x: 0, y: 0, z: 2 })]]); if (!mv) return;
      if (n === '4') { var b = L(4, '@down', 0), c = Math.max(b + 1000, L(4, '@smaller', -100)); v.move('k7ball', true, [[0, WAY[1]], [b, WAY[1], v.IO], [b + 700, WAY[2]], [c, WAY[2], v.IO], [c + 300, up(WAY[3], 20), v.IO], [c + 650, WAY[3]]]); }
      if (n === '5') { var e = L(5, '@bottom', 0), f = Math.max(e + 1000, L(5, '@finds', -100)); v.move('k7ball', true, [[0, WAY[3]], [e, WAY[3], v.IO], [e + 700, WAY[4]], [f, WAY[4], v.IO], [f + 600, WAY[5]]]); }
    }; })(n);
    s += t.duo(R, 108, W, 'Top layer: a few offers', 'Long links: from chairs to tools', { on: 2, now: ['2@top', '3@step'], wait: '@top' }, '#8DA3C4', 0, { on: 3, wait: '@chairs' }) + t.duo(R, 262, W, 'Middle layer: more offers', 'Shorter: from tools to ladders', { on: 4, now: ['4@down'], wait: '@down' }, '#8DA3C4', 0, { on: 4, wait: '@tools' });
    s += t.duo(R, 416, W, 'Bottom layer: all offers', 'Short links: the closest ladder', { on: 5, now: ['5@bottom'], wait: '@bottom' }, '#8DA3C4', 0, { on: 5, wait: '@finds' }) + t.duo(R, 526, W, 'HNSW', 'hierarchical navigable small world', { on: 6, now: ['6@name'], wait: '@name' }, '#7FA487', 0, { on: 7, wait: '@full' });
    s += t.duo(R, 416, W, 'Only small steps', 'Too slow with many offers', { on: 1, off: 2, now: ['1@small'], wait: '@small' }, RED, 0, { on: 1, off: 2, wait: '@take' });
    return { s: s, go: go, dy: 2 };
  };

  // step 8: the best ladder has no link to the place where the search stops
  S[8] = function () {
    var P = { x: 442, y: 330, rx: 8, ry: 15 }, Z = [0, 0], bp = v.on(P, { x: -216, y: -28, z: 24 });
    N.p[0] = -262; var d = net('k8', P, { on: 0 }, { chair: Z, a: Z, b: Z, steel: Z, c: Z, d: Z, wood: Z, e: Z, f: Z }, { k: 'best', t: 'Best ladder', w: 152, h: 52, c: 'white', c2: 'clay', f: { d: 20, r: 12, fs: 23 }, at: v.on(P, { x: 2, y: -176, z: 24 }), path: [[0], [1, 'hop', L(1, '@best', 0)], [3, 'hop', L(3, '@best', 0), 760, 0, 1]] }), s = d.s, X = 824, W = 360;
    s += t.duo(X, 108, W, 'No link leads to it', 'The best ladder is alone', { on: 1, now: ['1@link'], wait: '@best' }, RED, 0, { on: 1, wait: '@link' }) + t.duo(X, 220, W, 'The search stops', 'Wooden ladder: a good one', { on: 2, now: ['2@stops'], wait: 0 }, NAVY, 0, { on: 2, wait: '@stops' });
    s += t.duo(X, 332, W, 'Nobody looked there', 'And no error comes', { on: 3, now: ['3@nobody'], wait: '@nobody' }, RED, t.BAD, { on: 4, wait: '@complete' }) + t.duo(X, 444, W, 'Approximate search', 'Near the exact answer', { on: 5, now: ['5@approximate'], wait: '@approximate' }, '#7FA487', 0, { on: 5, wait: '@near' });
    return { s: s, go: withL(d) };
  };

  // step 9: the list of candidates as a tray of glass: forty places, then one hundred
  S[9] = function () {
    var items = [], i, X = 96;
    for (i = 0; i < 100; i++) { var c = i % 20, r = Math.floor(i / 20), first = i < 40; items.push({ k: 'c' + i, t: '', w: 24, h: 32, c: first ? 'sky' : 'violet', f: { d: 12, r: 7 }, x: -318 + c * 33.5, y: -64 + r * 40 + (r > 1 ? 8 : 0), z: -6, up: 90, path: [first ? [i < 10 ? 2 : 3, 'drop', i < 10 ? L(2, '@list', 0) + i * 90 : L(3, '@forty', -300) + (i - 10) * 35, 560] : [4, 'drop', L(4, '@more', 0) + (i - 40) * 28, 520]] }); }
    var d = k.d3({ id: 'k9', P: { x: 462, y: 262, rx: -12, ry: 8 }, W: 724, H: 292, g: { d: 58 }, title: 'The best offers so far: the candidates', items: items, cam: [2600, '36% 38%'] }), s = d.s, R = 868, W = 316;
    s += t.duo(R, 124, W, '40 places', 'The value of Postgres', { on: 3, now: ['3@forty'], wait: '@forty' }, '#8DA3C4', 0, { on: 3, wait: '@postgres' }) + t.duo(R, 242, W, '100 places', 'If you set more', { on: 4, now: ['4@places'], wait: '@more' }, '#84749B', 0, { on: 4, wait: '@more+300' });
    s += t.duo(X, 448, 532, 'It looks at more neighbors', 'So it finds more of the best offers', { on: 4, now: ['4@finds'], wait: '@neighbors' }, '#7FA487', t.G, { on: 4, wait: '@finds' }) + t.duo(652, 448, 532, 'It compares more', 'So it takes more time', { on: 4, now: ['4@time'], wait: '@takes' }, RED, t.BAD, { on: 4, wait: '@time' });
    s += part(label(640, 586, 'Is forty enough? Count it'), { on: 5, now: ['5@enough', '5@count'], wait: '@enough' });
    return { s: s, go: d.go };
  };
})();
