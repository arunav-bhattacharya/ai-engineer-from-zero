/* Steps 13 to 15 and 19: a miss by hand in a net of five offers, two places in the list, more candidates, and two distances for one question. labs/w05/graph_steps.py */
(function () {
  var k = KIT, S = k.S, w = k.work, t = k.g, e = k.v5, n = k.nums, C = n.C, KP = w.KP, part = k.part, text = k.text, L = k.when, B = e.B, M = e.M, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', eas = 'cubic-bezier(.4,0,.3,1)', LX = e.LX, BL = '#4680DB';
  var fly = function (id, plan, N) { var go = {}, i; for (i = 0; i <= N; i++) (function (i) { go[i] = function (mv) { var c = i, q = plan[i]; if (q) { var a = L(i, q[1], 0) + (q[2] || 0); k.fly(id, mv, [[0, e.go(q[0]), 1], [a, e.go(q[0]), 1, eas], [a + 700, e.go(q[3]), 1]]); return; } while (c > 0 && !plan[c]) c--; k.fly(id, false, [[0, e.go(plan[c] ? plan[c][3] : plan.start), 1]]); }; })(i); return go; };

  // step 13: the search keeps only one offer
  S[13] = function () {
    var s = '', all = { on: 0 }, o0 = e.links(all);
    s += o0 + e.link('chair', 'steel', { on: 2, off: 4, wait: '@links' }, BL, 6) + e.link('chair', 'stool', { on: 2, off: 4, wait: '@links' }, BL, 6) + e.link('steel', 'roof', { on: 5, off: 7, wait: '@link' }, BL, 6) + e.link('stool', 'best', { on: 7, wait: '@link' }, BL, 6);
    s += e.node('chair', all, ['2@chair']) + e.node('steel', all, ['3@steel', '4@steel', '6@answer']) + e.node('stool', { on: 0, off: '4@forgets' }, ['3@stool']) + e.node('stool', { on: 4, wait: '@forgets' }, ['7@stool'], 'off') + e.node('roof', all, ['5@roof']) + e.node('best', { on: 0, off: '8@never' }, ['7@best']) + e.node('best', { on: 8, wait: '@never' }, [], 'dead');
    s += [['chair', 9, 2, '@nine'], ['steel', 4, 3, '@four'], ['stool', 5, 3, '@five'], ['roof', 6, 5, '@six'], ['best', 1, 7, '@one']].map(function (q) { return e.dask(q[0], { on: 0, off: q[2] + q[3] }) + e.dist(q[0], q[1], { on: q[2], wait: q[3] }); }).join('');
    s += w.ltag('The number: the distance to the question', 96, 134, { on: 0, now: ['1@distances'] }) + e.here('h13', { on: 2, wait: '@starts' });
    // the list with one place
    s += w.paper(LX, 112, 378, 134, 'The search keeps 1 offer', NAVY, { on: 0 }) + e.slot(0, { on: 0 });
    s += e.item(0, 'Garden chair', 9, { on: 2, off: '4@goes', wait: '@nine' }) + e.item(0, 'Steel ladder', 4, { on: 4, wait: '@goes' }, ['6@answer']);
    s += w.txt(LX + 20, 306, '4 is less than 5', { on: 4, wait: '@smaller' }, B) + w.txt(LX + 20, 340, 'So it forgets the stool', { on: 4, wait: '@forgets' }) + w.txt(LX + 20, 396, '6 is more than 4', { on: 6, wait: '@more' }, B) + w.txt(LX + 20, 430, 'So the search stops', { on: 6, wait: '@stops' });
    s += w.txt(LX + 20, 486, 'Offers compared', { on: 6, wait: '@answer' }) + part(n.chip(LX + 278, 478, 60, 4, BL, 38), KP({ on: 6, wait: '@answer' }));
    s += w.ltag('The answer: the steel ladder', 96, 574, { on: 6, now: ['6@answer'], wait: '@answer' }) + w.ltag('Never seen: the best ladder', 560, 574, { on: 8, now: ['8@never'], wait: '@never' }) + w.txt(560, 626, 'Its only link was at the stool', { on: 8, wait: '@because' });
    return { s: s, go: fly('h13', { start: 'chair', 4: ['chair', '@goes', 0, 'steel'] }, 8) };
  };

  var NUM = [['chair', 9], ['steel', 4], ['stool', 5], ['roof', 6], ['best', 1]];
  // step 14: two places in the list
  S[14] = function () {
    var s = '', all = { on: 0 };
    s += e.links(all) + e.link('chair', 'steel', { on: 3, off: 5, wait: '@start' }, BL, 6) + e.link('chair', 'stool', { on: 3, off: 5, wait: '@start' }, BL, 6) + e.link('steel', 'roof', { on: 5, off: 7, wait: '@link' }, BL, 6) + e.link('stool', 'best', { on: 7, wait: '@link' }, BL, 6);
    s += e.node('chair', all, ['3@chair']) + e.node('steel', all, ['4@steel', '5@steel']) + e.node('stool', all, ['4@stool', '7@stool', '8@weaker']) + e.node('roof', all, ['5@roof', '6@roof']) + e.node('best', all, ['8@best']) + NUM.map(function (q) { return e.dist(q[0], q[1], q[0] === 'best' ? { on: 8, wait: '@one' } : all); }).join('') + e.dask('best', { on: 0, off: '8@one' }) + e.here('h14', { on: 3, wait: '@start' });
    s += w.ltag('Not only one offer', 96, 134, { on: 2, now: ['2@not'], wait: '@not' });
    s += w.paper(LX, 112, 378, 134, 'The search keeps 1 offer', NAVY, { on: 0, off: '2@list' }) + e.slot(0, { on: 0 }) + e.item(0, 'Steel ladder', 4, { on: 0, off: '2@list' }) + w.paper(LX, 112, 378, 134, 'The candidates', NAVY, { on: 2, off: '3@two', now: ['2@candidates'], wait: '@list+260' }) + w.paper(LX, 112, 378, 200, 'The candidates', NAVY, { on: 3, now: ['3@list'], wait: '@two' }) + e.slot(0, { on: 2, wait: '@list' }) + e.slot(1, { on: 3, wait: '@two' });
    s += e.item(0, 'Garden chair', 9, { on: 3, off: '4@now', wait: '@chair' }) + e.item(0, 'Steel ladder', 4, { on: 4, off: '8@one', wait: '@steel' }, ['5@steel']) + e.item(1, 'Wooden stool', 5, { on: 4, off: '8@one', wait: '@stool' }, ['7@stool']) + e.item(0, 'Best ladder', 1, { on: 8, wait: '@one' }, ['8@best'], C.green) + e.item(1, 'Steel ladder', 4, { on: 8, wait: '@one+200' });
    s += w.txt(LX + 20, 352, 'The chair goes out', { on: 4, off: 5, wait: '@out' }, B) + w.txt(LX + 20, 352, 'Roof ladder: 6', { on: 5, wait: '@finds' }, B) + w.txt(LX + 20, 386, '4 and 5 are smaller: no place', { on: 6, wait: '@four' });
    s += w.txt(LX + 20, 442, 'The link of the stool:', { on: 7, wait: '@link' }, B) + e.open(LX + 312, 434, { on: 7, off: '8@one', wait: '@what' }, 84);
    s += w.ltag('It finds the best ladder', 96, 562, { on: 8, now: ['8@finds'], wait: '@finds' }) + part(n.chip(LX + 282, 434, 60, 1, C.green, 38), KP({ on: 8, wait: '@one' })) + w.txt(400, 570.4, 'The way goes over the weaker offer', { on: 8, wait: '@way' }, B);
    s += w.txt(96, 628, 'Offers compared:', { on: 9, wait: '@compared' }, B) + part(n.chip(310, 620, 60, 5, BL, 38) + text(384, 628, 'with 2 places'), KP({ on: 9, wait: '@five' })) + part(n.chip(590, 620, 60, 4, BL, 38) + text(664, 628, 'with 1 place'), KP({ on: 9, wait: '@four' }));
    return { s: s, go: fly('h14', { start: 'chair', 5: ['chair', '@follows', 0, 'steel'], 7: ['steel', '@follows', 0, 'stool'], 8: ['stool', '@one', 0, 'best'] }, 9) };
  };

  // step 15: the stool is pushed out; then the tray of glass with forty and one hundred candidates
  S[15] = function () {
    var s = '', a = { on: 0, off: 5 }, O = function (o) { return Object.assign({ off: 5 }, o); };
    s += e.links(a) + e.node('chair', a) + e.node('steel', a) + e.node('stool', { on: 0, off: '3@not' }, ['1@stool']) + e.node('stool', { on: 3, off: '4@longer', wait: '@not' }, [], 'off') + e.node('stool', O({ on: 4, wait: '@longer' })) + e.node('roof', a, ['2@roof']) + e.node('best', { on: 0, off: '3@misses' }) + e.node('best', { on: 3, off: '4@longer', wait: '@misses' }, [], 'dead') + e.node('best', O({ on: 4, wait: '@longer' })) + NUM.map(function (q) { return q[0] === 'stool' ? e.dist('stool', 5, { on: 0, off: '1@seven' }) + e.dist('stool', 7, O({ on: 1, wait: '@seven' })) : e.dist(q[0], q[1], a); }).join('');
    s += e.link('stool', 'best', { on: 3, off: '4@longer', wait: '@link' }, '#D9A08E', 6) + w.ltag('The stool is 7 now, not 5', 96, 134, O({ on: 1, now: ['1@seven'], wait: '@seven' }));
    s += w.paper(LX, 112, 378, 200, 'The candidates: 2 places', NAVY, { on: 0, off: '4@longer', now: ['1@places'] }) + w.paper(LX, 112, 378, 264, 'A longer list: 3 places', NAVY, O({ on: 4, now: ['4@longer'], wait: '@longer+260' })) + e.slot(0, a) + e.slot(1, a) + e.item(0, 'Steel ladder', 4, a) + e.item(1, 'Wooden stool', 5, { on: 0, off: '1@seven' }) + e.item(1, 'Wooden stool', 7, { on: 1, off: '2@takes', wait: '@seven' }) + e.item(1, 'Roof ladder', 6, O({ on: 2, wait: '@takes' }), ['2@takes']) + e.item(2, 'Wooden stool', 7, O({ on: 4, wait: '@longer' }), ['4@smaller'], C.green);
    s += w.txt(LX + 20, 352, '6 is less than 7', { on: 2, off: '4@longer', wait: '@closer' }, B) + w.txt(LX + 20, 386, 'The stool goes out', { on: 2, off: '4@longer', wait: '@place' });
    s += w.ltag('It misses the best ladder again', 500, 574, { on: 3, off: '4@longer', now: ['3@misses'], wait: '@misses' }) + w.ltag('The risk is smaller', LX, 422, O({ on: 4, now: ['4@smaller'], wait: '@smaller' })) + w.txt(LX + 20, 482, 'But it is still there', O({ on: 4, wait: '@not' }), B);
    var items = [], i, X = 96;
    for (i = 0; i < 100; i++) { var c = i % 20, r = Math.floor(i / 20), f = i < 40; items.push({ k: 'c' + i, t: '', w: 24, h: 32, c: f ? 'sky' : 'violet', f: { d: 12, r: 7 }, x: -318 + c * 33.5, y: -64 + r * 40 + (r > 1 ? 8 : 0), z: -6, up: 90, path: [f ? [5, 'drop', L(5, '@forty', -300) + i * 32, 560] : [6, 'drop', L(6, '@more', 0) + (i - 40) * 28, 520]] }); }
    var d = k.d3({ id: 'k15', P: { x: 462, y: 262, rx: -12, ry: 8 }, W: 724, H: 292, g: { d: 58 }, title: 'The best offers so far: the candidates', items: items, cam: [2600, '36% 38%'], o: { on: 5, wait: 0 } }), R = 868, W = 316;
    s += d.s + t.duo(R, 124, W, '40 places', 'The value of Postgres', { on: 5, now: ['5@forty'], wait: '@forty' }, '#8DA3C4', 0, { on: 5, wait: '@places' }) + t.duo(R, 242, W, '100 places', 'If you set more', { on: 6, now: ['6@places'], wait: '@more' }, '#84749B', 0, { on: 6, wait: '@more+300' });
    s += t.duo(X, 448, 532, 'It looks at more neighbors', 'So it finds more of the best offers', { on: 6, now: ['6@finds'], wait: '@neighbors' }, '#7FA487', t.G, { on: 6, wait: '@finds' }) + t.duo(652, 448, 532, 'It compares more', 'So it takes more time', { on: 6, now: ['6@time'], wait: '@takes' }, RED, t.BAD, { on: 6, wait: '@time' });
    s += part(k.label(640, 586, 'Is forty enough? Count it'), { on: 7, now: ['7@enough', '7@count'], wait: '@enough' });
    return { s: s, go: d.go };
  };

  // step 19: the direction, and the gap
  S[19] = function () {
    var PX = 140, PY = 560, U = 128, P = n.plane(PX, PY, U, 3, { on: 0 }), H = n.plane(PX - 5, PY - 5, U, 3, {}), H2 = n.plane(PX + 4, PY + 4, U, 3, {}), s = P.s, q = P.at(1, 1), f1 = P.at(3, 3), f2 = P.at(1, 0), corner = P.at(3, 1), RX = 660, RW = 524, c1 = C.navy, c2 = '#2F8F95';
    var dot = function (p, c, o) { return part('<circle class="own" cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="' + c + '" stroke="#fff" stroke-width="3"/>', KP(o)); }, dash = function (d, c, o) { return part('<path class="own" d="' + d + '" stroke="' + c + '" stroke-width="4" stroke-dasharray="8 7" fill="none"/>', KP(o)); };
    var T = n.table({ x: RX, y: 112, w: RW, head: 54, rh: 60, cols: [{ t: 'Text', x: 24 }, { t: 'Numbers', x: 200, w: 60, c: '#6B7B96' }, { t: '', x: 268, w: 60, c: '#6B7B96' }, { t: 'Distance', x: 398, w: 100, c: e.DIS }], rows: ['Question', 'First offer', 'Second offer'] });
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['1@question'], ['2@offer', '3@first', '7@first'], ['2@another', '6@second', '8@second']]) + T.head(0, { on: 0 }) + part(text(RX + 264, 148, 'Numbers', M), KP({ on: 0 })) + T.head(3, { on: 0, off: '5@straight' }, 'Cosine') + T.head(3, { on: 5, wait: '@straight' }, 'Straight');
    s += T.chip(0, 1, 1, { on: 1, wait: '@one' }) + T.chip(0, 2, 1, { on: 1, wait: '@one#2' }) + T.chip(1, 1, 3, { on: 2, wait: '@three' }) + T.chip(1, 2, 3, { on: 2, wait: '@three#2' }) + T.chip(2, 1, 1, { on: 2, wait: '@one#2' }) + T.chip(2, 2, 0, { on: 2, wait: '@zero' });
    s += P.arrow(3, 3, c1, { on: 3, off: 5, wait: '@first' }) + P.arrow(1, 0, c2, { on: 3, off: 5, wait: '@direction' }) + n.plane(PX - 6, PY - 6, U, 3, {}).arrow(1, 1, C.blue, { on: 3, off: 5, wait: '@direction' });
    s += dash('M' + q + ' L' + f1, c1, { on: 5, off: '7@two', wait: '@gap' }) + dash('M' + q + ' L' + f2, c2, { on: 5, wait: '@gap' });
    s += dash('M' + (q[0] + 13) + ',' + q[1] + ' H' + f1[0], c1, { on: 7, wait: '@two' }) + dash('M' + corner + ' V' + (f1[1] + 13), c1, { on: 7, wait: '@two#2' }) + part(text((q[0] + corner[0]) / 2, corner[1] + 32, '2 to the right', M), KP({ on: 7, wait: '@two' })) + part(text(corner[0] + 16, (corner[1] + f1[1]) / 2 + 8, '2 up', B), KP({ on: 7, wait: '@two#2' })) + part(text(q[0] + 16, (q[1] + f2[1]) / 2 + 8, '1 step', B), KP({ on: 6, wait: '@one' }));
    s += dot(q, C.blue, { on: 1, off: '3@direction', wait: '@one#2' }) + dot(f1, c1, { on: 2, off: '3@first', wait: '@three#2' }) + dot(f2, c2, { on: 2, off: '3@direction', wait: '@zero' }) + [[q, C.blue], [f1, c1], [f2, c2]].map(function (z) { return dot(z[0], z[1], { on: 5, wait: 0 }); }).join('') + part(text(q[0] - 14, q[1] - 20, 'Question', { a: 'end', s: e.bold }), KP({ on: 1, wait: '@one#2' })) + part(text(f1[0] - 22, f1[1] - 14, 'First offer', { a: 'end', s: e.bold }), KP({ on: 2, wait: '@three#2' })) + part(text(f2[0] + 22, f2[1] - 14, 'Second offer', B), KP({ on: 2, wait: '@zero' }));
    s += T.chip(1, 3, 0, { on: 4, off: '5@straight', wait: '@zero' }) + T.ring(1, 3, { on: 4, off: '5@straight', wait: '@zero' }) + T.chip(2, 3, '0.29', { on: 4, off: '5@straight', wait: '@closest' }) + T.ask(1, 3, { on: 5, off: '7@two#2', wait: '@straight' }) + T.ask(2, 3, { on: 5, off: '6@one', wait: '@straight' }) + T.chip(2, 3, 1, { on: 6, wait: '@one' }) + T.chip(1, 3, 'over 2', { on: 7, wait: '@two#2' }) + T.ring(2, 3, { on: 8, off: 9, wait: '@second' });
    s += w.ltag('Cosine: only the direction', RX, 404, { on: 3, now: ['3@direction'], wait: '@direction' }) + w.ltag('The first offer is closest', RX, 456, { on: 4, now: ['4@closest'], wait: '@closest' });
    s += w.ltag('Straight: the gap between two dots', RX, 508, { on: 5, now: ['5@gap'], wait: '@gap' }) + w.ltag('The second offer is closest', RX, 560, { on: 8, now: ['8@closest'], wait: '@closest' });
    s += w.ltag('Links of one distance lead wrong for another', RX, 616, { on: 9, now: ['9@wrong'], wait: '@another' });
    return { s: s };
  };
})();
