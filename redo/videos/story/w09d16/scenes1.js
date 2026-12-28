/* Steps 2 to 9: the issue and the trace, the graph, the plans of a house (the comparison), the stale steps, the key, the Gradle build, the real repair, LangGraph */
(function () {
  var k = KIT, S = k.S, t = k.p6, w = k.z, v = k.studio, G = k.g6, draw = k.draw, part = k.part, text = k.text, arrow = k.arrow, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = t.B, KP = t.KP, C = k.tokd, A = { x: 300, y: 372, f: 1.08 };
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, RIGHT = { s: 'font-weight:650;fill:#4C7A57', a: 'end' }, WRONG = { s: 'font-weight:650;fill:#8E4636', a: 'end' };
  var BLUE = '#8DA3C4', TEAL = '#5E9698', PLUM = '#84749B', FIX = { plan: 'ok', yes: 'run', no: 'ok', fee: 'ok', memo: 'run', check: 'run' }, STALE = { plan: 'base', yes: 'bad', no: 'base', fee: 'base', memo: 'bad', check: 'bad' };
  function steps(n, f) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (m) { f(i, m); }; })(i); return go; }

  // step 2: the issue and the trace
  S[2] = function () {
    var s = '', X = 96, W = 470, R2 = 610, RW = 574;
    s += w.issue(X, 106, W, 238, 'Wrong late fee: $5', 58, { on: 0, now: ['1@issue'] }, { by: 'today', repo: 'bill-app / api' }) + w.comment(X + 16, 236, W - 32, 'support', [['One day late', 'app: $5', { on: 1, wait: '@wrong' }, '#8E4636']], { on: 0 });
    s += w.who('Alice', 330, 572, 2.1, { on: 0, now: ['1@alice'] });
    s += w.paper(R2, 106, RW, 480, 'The trace of this run', PLUM, { on: 2, now: ['2@trace'], wait: '@trace' });
    [['1', 'Plan', 'which facts?', 3, '@plan'], ['2', 'Source: yes', 'a page about fees', 3, '@sources'], ['3', 'Source: no', 'a page about free days', 3, '@sources'], ['4', 'Fees', 'the table of fees', 3, '@table'], ['5', 'Memo', 'the answer', 4, '@memo'], ['6', 'Check', 'pass or fail', 4, '@checks']].forEach(function (r, i) {
      var y = 212 + i * 66; s += w.num(R2 + 36, y - 8, r[0], { on: 2, wait: L(2, '@six') + i * 90 }) + part('<rect class="hl' + '' + '" x="' + (R2 + 62) + '" y="' + (y - 38) + '" width="' + (RW - 76) + '" height="56" rx="10"/>' + text(R2 + 76, y, r[1], B), KP({ on: 2, now: [r[3] + r[4]].concat(i === 1 ? ['5@two'] : []), wait: L(2, '@six') + i * 90 })) + (i === 1 ? w.txt(R2 + RW - 26, y, r[2], { on: 3, off: '5@source', now: [], wait: r[4] }, { a: 'end' }) + w.txt(R2 + RW - 26, y, '6 years old', { on: 5, now: [], wait: '@source' }, WRONG) : w.txt(R2 + RW - 26, y, r[2], { on: r[3], now: [], wait: r[4] }, { a: 'end' })); });
    return { s: s, dy: 0 };
  };

  // step 3: the graph
  S[3] = function () {
    var A3 = Object.assign({}, G.A, { y: 280 }), s = '', AW = { plan: [2, '@plan'], memo: [3, '@reads'], check: [3, '@check'] };
    s += v.scene(G.html('g3', A3, ['base']), { on: 0 }, 'g3m', [2600, '50% 38%']) + G.arrows(A3, function (a, b) { return a === 'plan' ? { on: 1, wait: L(1, '@arrow') + { yes: 0, no: 160, fee: 320 }[b], now: ['2@plan'] } : b === 'memo' ? { on: 3, wait: L(3, '@reads') + { yes: 0, no: 160, fee: 320 }[a] } : { on: 3, wait: '@check' }; });
    s += w.duo(96, 506, 340, 'An arrow', 'This step reads that result', { on: 1, now: ['1@arrow'], wait: '@arrow' }) + w.duo(470, 506, 340, 'Three branches', 'They run at the same time', { on: 2, now: ['2@same', '4@branch'], wait: '@three' }, PLUM, { on: 2, wait: '@same' }) + w.duo(844, 506, 340, 'All of it: a graph', 'Blocks with arrows', { on: 4, now: ['4@graph'], wait: '@blocks' }, TEAL, { on: 4, wait: '@arrows' });
    return { s: s, dy: 0, go: steps(4, function (n, m) { G.set('g3', n ? G.all('base') : {}, A3, ['base']); if (n === 1) G.N.forEach(function (q, i) { v.move('g3' + q + 'base', m, v.drop(G.at(q, A3), L(1, '@blocks', 0) + i * 130, 560, 110)); }); }) };
  };

  // step 4: the plans of a house. Sheets, the set, the clerk, the drawer
  S[4] = function () {
    var z = .72, R = [180, 322, 464], sx = 880, mx = 1098, px = 762, s = part(draw('PlanOffice', A.x, A.y, A.f), KP({ on: 0 }));
    var sh = function (x, y, f, o) { return part('<rect class="hl" x="' + (x - 80 * z - 9) + '" y="' + (y - 60 * z - 9) + '" width="' + (160 * z + 18) + '" height="' + (120 * z + 18) + '" rx="10"/>' + draw('PlanSheet', x - 80 * z, y - 60 * z, z, f), KP(o)); };
    s += t.fig('PlanTable', A, 24, -12, { on: 0, now: ['1@architect', '3@architect'] }, { who: {} }) + part(k.label(0, 600, 'Architect', t.at(A, 24, -12, 4), { left: 300 }), { on: 1, now: ['1@architect'], wait: '@architect' });
    s += sh(625, 322, { p: 'floor' }, { on: 1, now: ['1@floor', '6@floor'], wait: '@floor' }) + w.txt(625, 396, 'Floor', { on: 1, now: [], wait: '@floor' }, { a: 'middle' });
    ['water', 'wires', 'heat'].forEach(function (p, i) {
      var y = R[i], q = ['@water', '@wires', '@heating'][i], a = i === 1 ? 'M692,322 H718' : 'M692,' + (322 + (i - 1) * 20) + ' H704 V' + y + ' H718';
      s += part(arrow(a, [732, y], NAVY), { on: 2, cls: 'draw keep', wait: L(2, '@three') + i * 160 }) + part(k.halo(px, y + 34, 22, 9) + draw('PlanPerson', px, y + 34, .95, { role: p }), KP({ on: 2, now: ['2@three'], wait: L(2, '@three') + 200 + i * 160 }));
      s += i ? sh(sx, y, { p: p }, { on: 2, now: ['2' + q, '6' + q], wait: q }) : sh(sx, y, { p: p }, { on: 2, off: '4@pipe', now: ['2' + q], wait: q }) + sh(sx, y, { p: p, bad: 1 }, { on: 4, off: '5@water', now: ['4@pipe'], wait: '@pipe' }) + sh(sx, y, { p: p }, { on: 5, now: ['5@water'], wait: '@water' });
      s += w.txt(sx, y + 79, ['Water', 'Wires', 'Heating'][i], { on: 2, now: [], wait: q }, { a: 'middle' });
      s += part(arrow(i === 1 ? 'M948,322 H1018' : 'M948,' + y + ' H974 V' + (322 + (i - 1) * 20) + ' H1018', [1030, 322 + (i - 1) * 20], NAVY), { on: 3, cls: 'draw keep', wait: L(3, '@puts') + i * 120 });
    });
    s += sh(mx, 322, { p: 'set' }, { on: 3, now: ['3@set', '5@set'], wait: '@set' }) + w.txt(mx, 396, 'The set', { on: 3, now: [], wait: '@set' }, { a: 'middle' });
    s += part(arrow('M1098,412 V446', [1098, 458], NAVY, { a: 90 }), { on: 3, cls: 'draw keep', wait: '@city' }) + part(draw('CityCounter', mx, 540, .95, { who: {}, stamp: 0 }), KP({ on: 3, now: ['3@office', '4@clerk', '5@clerk'], wait: '@city' }));
    s += w.tag('Too thin', 1010, 150, { on: 4, off: '5@water', now: ['4@thin'], wait: '@thin' }) + w.tag('New', 1000, 150, { on: 5, now: ['5@water'], wait: '@water' }) + w.tag('New', 1166, 250, { on: 5, now: ['5@set'], wait: '@set' }) + w.txt(1098, 604, 'City office', { on: 3, off: 5, now: [], wait: '@city' }, { a: 'middle' }) + w.tag('Read again', 1098, 620, { on: 5, now: ['5@reads'], wait: '@reads' });
    s += part(draw('PlanDrawers', 640, 560, 1, { open: 2 }), KP({ on: 6, now: ['6@drawer'], wait: 0 })) + w.ltag('Three sheets stay', 706, 598, { on: 6, now: ['6@stay'], wait: '@stay' });
    return { s: s, dy: 0 };
  };

  // step 5: follow the arrows
  S[5] = function () {
    var A5 = Object.assign({}, G.A, { y: 270 }), s = '';
    s += v.scene(G.html('g5', A5, ['base', 'bad', 'ok']), { on: 0 }, 'g5m', [2600, '50% 36%']) + G.arrows(A5, function () { return { on: 0 }; }) + w.tag('Start here', 300, 118, { on: 2, now: ['2@start'], wait: '@start' });
    s += w.duo(96, 496, 340, 'A sheet: one result', 'The drawer: a store', { on: 1, now: ['1@sheet'], wait: '@sheet' }, BLUE, { on: 1, wait: '@drawer' }) + w.duo(470, 496, 340, 'Stale', 'What it reads changed', { on: 4, now: ['4@stale'], wait: '@name' }, RED, { on: 4, wait: '@something' }) + w.duo(844, 496, 340, 'These three stay', 'They never read the page', { on: 5, now: ['5@stay'], wait: '@plan' }, GREEN, { on: 5, wait: '@never' });
    return { s: s, dy: 0, go: steps(5, function (n, m) {
      var st = n < 2 ? G.all('base') : n === 2 ? Object.assign(G.all('base'), { yes: 'bad' }) : n < 5 ? STALE : Object.assign({}, STALE, { plan: 'ok', no: 'ok', fee: 'ok' }); G.set('g5', st, A5, ['base', 'bad', 'ok']); if (!m) return;
      if (n === 2) G.turn('g5', 'yes', 'base', 'bad', A5, L(2, '@fault', 0)); if (n === 3) { G.turn('g5', 'memo', 'base', 'bad', A5, L(3, '@reads', 0)); G.turn('g5', 'check', 'base', 'bad', A5, L(3, '@check', 0)); }
      if (n === 5) [['plan', '@plan'], ['no', '@source'], ['fee', '@fees']].forEach(function (q) { G.turn('g5', q[0], 'base', 'ok', A5, L(5, q[1], 0)); }); }) };
  };

  // step 6: what goes into a key. The two keys are real keys of the lab (evidence_for before and after the repair)
  S[6] = function () {
    var s = '', P = { rx: -11, ry: -8 }, IN = [['i0', 'Instruction', 'violet', 160, 2, '@instruction', 'prompt'], ['i1', 'Model name', 'sky', 250, 2, '@model', 'llm'], ['i2', 'Results it reads', 'sand', 340, 2, '@results']], at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, P); };
    s += v.scene(IN.map(function (q) { return v.solid(q[0], q[6] ? k.signed(q[6], q[1], 28) : q[1], 240, 68, q[2], { d: 50, fs: 26, r: 14 }); }).join('') + v.solid('hx', 'Hash', 150, 150, 'slate', { d: 90, fs: 30, r: 20 }) + v.solid('k0', '090cf4ed', 210, 72, 'mint', { d: 50, fs: 30, r: 14 }) + v.solid('k1', 'e6fc1276', 210, 72, 'blue', { d: 50, fs: 30, r: 14 }), { on: 0 }, 'k6', [2600, '46% 36%']);
    s += [0, 1, 2].map(function (i) { return w.ar('M352,' + IN[i][3] + ' C400,' + IN[i][3] + ' 390,' + (250 + (i - 1) * 30) + ' 420,' + (250 + (i - 1) * 30), [432, 250 + (i - 1) * 30], { on: 3, wait: L(3, '@text') + i * 120 }); }).join('') + w.ar('M620,250 H670', [682, 250], { on: 3, wait: '@short' });
    s += w.txt(804, 180, 'The key', { on: 3, now: [], wait: '@short' }, { a: 'middle', s: B.s }) + w.txt(804, 440, 'After a change', { on: 3, now: [], wait: '@letter' }, { a: 'middle', s: B.s });
    s += w.paper(950, 112, 234, 330, 'Cache', TEAL, { on: 4, now: ['4@cache'], wait: '@keeps' }) + part(k.known('cache', 1152, 141, 38), KP({ on: 4, wait: '@keeps' })) + [['af687076', 'plan'], ['090cf4ed', 'source'], ['2725eab5', 'source'], ['fe054dcb', 'fees']].map(function (r, i) { var y = 206 + i * 58; return part('<rect class="hl" x="960" y="' + (y - 34) + '" width="214" height="50" rx="9"/>' + text(970, y, r[0], B) + text(1168, y, r[1], { a: 'end' }), KP({ on: 4, now: i === 1 ? ['5@there'] : [], wait: L(4, '@result') + i * 150 })); }).join('');
    // sentence 1: the stored results, still good or not? Each one gets a key
    s += ['Plan', 'Source', 'Source', 'Fees'].map(function (q, i) { var x = 96 + i * 278; return part('<rect class="hl" x="' + (x - 6) + '" y="174" width="266" height="152" rx="16"/><rect class="sheet" x="' + x + '" y="180" width="254" height="140" rx="12"/>' + text(x + 24, 238, 'Result', { c: 'k' }) + text(x + 24, 274, q, B), KP({ on: 0, off: 2, now: ['1@results'] })) + part(text(x + 212, 262, '?', { a: 'middle', s: 'font-size:40px;font-weight:650;fill:#4680DB' }), KP({ on: 1, off: '1@gives', wait: '@good' })) + part(k.known('key', x + 212, 250, 48), KP({ on: 1, off: 2, wait: L(1, '@gives', 0) + 250 + i * 130 })); }).join('');
    s += w.duo(96, 506, 520, 'How does the code know what is good?', 'It gives each result a key', { on: 1, now: ['1@key'], wait: 0 }, BLUE, { on: 1, wait: '@gives' }) + w.duo(664, 506, 520, 'The key is there', 'The old result is good: no model call', { on: 5, now: ['5@there'], wait: '@there' }, GREEN, { on: 5, wait: '@call' });
    return { s: s, dy: 0, go: steps(5, function (n, m) {
      IN.forEach(function (q) { v.move(q[0], false, [[0, n >= 2 ? at(224, q[3]) : G.GONE]]); if (n === 2) v.move(q[0], m, v.drop(at(224, q[3]), L(2, q[5], 0), 560, 90)); });
      v.move('hx', false, [[0, n >= 3 ? at(526, 250) : G.GONE]]); v.move('k0', false, [[0, n >= 3 ? at(804, 250) : G.GONE]]); v.move('k1', false, [[0, n >= 3 ? at(804, 370) : G.GONE]]);
      if (n === 3) { v.move('hx', m, v.drop(at(526, 250), L(3, '@hash', 0) - 500 > 0 ? L(3, '@hash', 0) - 500 : 0, 560, 90)); v.move('k0', m, v.drop(at(804, 250), L(3, '@short', 0), 560, 90)); v.move('k1', m, v.drop(at(804, 370), L(3, '@changes', 0), 560, 90)); } }) };
  };

  // step 7: a real Gradle build (Gradle 9.8.2): one of three files changed
  S[7] = function () {
    var s = '', X = 96, W = 600, P = { rx: -11, ry: -8 }, N = [['bills', 800, 206], ['dates', 800, 296], ['fees', 800, 386], ['app', 965, 296], ['check', 1125, 296]], at = function (q) { return Object.assign({ x: q[1], y: q[2], z: 0 }, P); }, RUN = { fees: '@changed', app: '@app', check: '@check' };
    k.dir = 'bill-app';
    s += w.ide(X, 106, W, 142, 'fees.txt', { on: 0, now: ['2@file'] }) + w.src(X + 12, 178, W - 24, 1, 'late fee: $5 after 0 days', { on: 0, off: '2@changes' }) + w.src(X + 12, 178, W - 24, 1, 'late fee: $5 after 0 days', { on: 2, wait: '@changes' }, 'del') + w.src(X + 12, 216, W - 24, 2, 'late fee: $5 after 3 days', { on: 2, now: ['2@changes'], wait: '@changes+200' }, 'add');
    s += w.term(X, 268, W, 330, 'Terminal', { on: 2, wait: 0 }) + w.typ('ty7', X + 12, 338, W - 24, '$ gradle check', { on: 2, now: ['2@gradle'], wait: 0 }, L(2, '@starts', 0), 45) + [['&gt; Task :bills UP-TO-DATE', 3, '@did'], ['&gt; Task :dates UP-TO-DATE', 3, '@did'], ['&gt; Task :fees', 4, '@changed'], ['&gt; Task :app', 4, '@app'], ['&gt; Task :check', 4, '@check'], ['5 actionable tasks: 3 executed, 2 up-to-date', 4, '@check']].map(function (r, i) { return w.cmd(X + 12, 378 + i * 39, W - 24, r[0], { on: r[1], now: [r[1] + r[2]], wait: r[2] }); }).join('');
    s += v.scene(N.map(function (q) { return ['base', 'run', 'ok'].map(function (c) { return v.solid('t7' + q[0] + c, q[0], 104, 62, { base: 'sky', run: 'blue', ok: 'mint' }[c], { d: 44, fs: 26, r: 13 }); }).join(''); }).join(''), { on: 0 }, 't7m', [2600, '76% 38%']);
    s += w.ar('M862,206 C890,206 872,282 888,282', [900, 282], { on: 0 }) + w.ar('M862,296 H888', [900, 296], { on: 0 }) + w.ar('M862,386 C890,386 872,310 888,310', [900, 310], { on: 0 }) + w.ar('M1028,296 H1050', [1062, 296], { on: 0 });
    s += w.duo(740, 488, 444, 'Same input, same result', 'No work', { on: 5, now: ['5@same'], wait: '@same' }, GREEN, { on: 5, wait: '@work' }) + k.duoI('package', 740, 488, 444, 'Gradle', 'It builds and tests a program', { on: 1, off: '5@same', now: ['1@gradle'], wait: '@gradle' }, 0, { on: 1, off: '5@same', wait: '@builds' }) + w.tag('up to date', 800, 138, { on: 3, now: ['3@date'], wait: '@date' });
    return k.typed({ s: s, dy: 0, go: steps(5, function (n, m) { N.forEach(function (q) { var end = n > 3 && RUN[q[0]] ? 'run' : n > 2 && !RUN[q[0]] ? 'ok' : 'base', p = at(q); ['base', 'run', 'ok'].forEach(function (c) { v.move('t7' + q[0] + c, false, [[0, c === end ? p : G.GONE]]); });
      if (!m) return; var a = n === 3 && !RUN[q[0]] ? L(3, '@did', 0) : n === 4 && RUN[q[0]] ? L(4, RUN[q[0]], 0) : -1; if (a < 0) return; var way = [[0, p], [a, p, v.OUT], [a + 240, Object.assign({}, p, { y: p.y - 16 }), v.IO], [a + 640, p]]; v.move('t7' + q[0] + 'base', true, way); v.tint('t7' + q[0] + 'base', 't7' + q[0] + end, way, a + 100, 240); }); }) }, 5);
  };

  // step 8: the repair with the real model, qwen3.5:4b
  S[8] = function () {
    var s = '', A8 = { x: [180, 460, 790, 1086], y: 356, d: 64, w: 170, h: 48, fs: 25, dep: 36, r: 11 }, CS = ['bad', 'run', 'ok'], P0 = { plan: 'ok', yes: 'bad', no: 'ok', fee: 'ok', memo: 'bad', check: 'bad' };
    k.dir = 'bill-app'; s += w.ide(96, 102, 1088, 130, 'graph_repair.py', { on: 0, now: ['1@instruction'] }) + w.src(108, 170, 1064, 1, C.s('"Give one source that says yes, from any year."'), { on: 0, now: [] }, 'del') + w.src(108, 208, 1064, 2, C.s('"Give one source that says yes, from this year only."'), { on: 1, now: ['1@instruction'], wait: '@instruction' }, 'add');
    s += v.scene(G.html('g8', A8, CS), { on: 0 }, 'g8m', [2600, '50% 46%']) + G.arrows(A8, function () { return { on: 0 }; });
    s += w.tag('new key', 626, 258, { on: 2, now: ['2@key'], wait: '@key' }) + w.tag('new key', 790, 300, { on: 3, now: ['3@keys'], wait: '@memo' }) + w.tag('new key', 1086, 300, { on: 3, now: ['3@keys'], wait: '@check' }) + w.ltag('From the cache', 96, 424, { on: 4, now: ['4@cache'], wait: '@cache' });
    s += w.term(96, 474, 690, 158, 'Terminal', { on: 5, wait: 0 }) + w.typ('ty8', 108, 540, 666, '$ uv run python graph_repair.py --ollama', { on: 5, now: ['5@real'], wait: 0 }, 60, 42) + w.cmd(108, 576, 666, 'repair:      3 calls,   634 tokens', { on: 5, now: ['5@repair'], wait: '@repair' }) + w.cmd(108, 610, 666, 'full rerun:  6 calls,  1066 tokens', { on: 5, now: ['5@full'], wait: '@full' });
    s += w.duo(810, 478, 374, '40% fewer tokens', '1066 − 634 = 432 saved', { on: 6, now: ['6@forty'], wait: '@forty' }, GREEN, { on: 6, wait: '@tokens' });
    return k.typed({ s: s, dy: 0, go: steps(6, function (n, m) { G.set('g8', n < 2 ? P0 : n === 2 ? Object.assign({}, P0, { yes: 'run' }) : FIX, A8, CS); if (!m) return; if (n === 2) G.turn('g8', 'yes', 'bad', 'run', A8, L(2, '@runs', 0)); if (n === 3) { G.turn('g8', 'memo', 'bad', 'run', A8, L(3, '@memo', 0)); G.turn('g8', 'check', 'bad', 'run', A8, L(3, '@check', 0)); } }) }, 6);
  };

  // step 9: what LangGraph 1.3.3 runs again (real output of fork_try.py)
  S[9] = function () {
    var s = '', A9 = { x: [180, 460, 790, 1086], y: 214, d: 82, w: 170, h: 54, fs: 25, dep: 40, r: 12 }, CS = ['base', 'run', 'ok'], FIVE = Object.assign(G.all('run'), { plan: 'ok' });
    k.dir = 'bill-app'; s += v.scene(G.html('g9', A9, CS), { on: 0 }, 'g9m', [2600, '50% 30%']) + G.arrows(A9, function () { return { on: 0 }; }) + w.tag('back to here', 180, 288, { on: 2, now: ['2@point'], wait: '@point' });
    s += w.term(96, 352, 690, 160, 'Terminal', { on: 3, wait: 0 }) + w.typ('ty9', 108, 416, 666, '$ uv run python fork_try.py', { on: 3, now: ['3@counts'], wait: 0 }, 60, 42) + w.cmd(108, 452, 666, 'default key        5 steps ran again', { on: 3, now: ['3@five', '4@cache'], wait: '@five' }, 1) + w.cmd(108, 488, 666, 'key of its fields  3 steps ran again', { on: 5, now: ['5@three'], wait: '@three' });
    s += w.duo(810, 356, 374, 'LangGraph saves the state', 'After each step', { on: 1, now: ['1@langgraph', '2@saves'], wait: '@langgraph' }, BLUE, { on: 2, wait: '@after' }) + w.duo(810, 466, 374, 'Its key: the full state', 'The repair changes it', { on: 4, now: ['4@key'], wait: '@key' }, RED, { on: 4, wait: '@changes' });
    s += w.ide(96, 524, 690, 112, 'graph.py', { on: 5, now: ['5@writes'], wait: 0 }) + w.src(108, 602, 666, 1, C.f('CachePolicy') + '(key_func=only_its_fields)', { on: 5, now: ['5@fields'], wait: '@key' });
    return k.typed({ s: s, dy: 0, go: steps(5, function (n, m) { G.set('g9', n < 3 ? G.all('base') : n < 5 ? FIVE : FIX, A9, CS); if (!m) return; if (n === 3) { G.turn('g9', 'plan', 'base', 'ok', A9, 200); ['yes', 'no', 'fee', 'memo', 'check'].forEach(function (q, i) { G.turn('g9', q, 'base', 'run', A9, L(3, '@five', 0) + i * 160); }); } if (n === 5) ['no', 'fee'].forEach(function (q, i) { G.turn('g9', q, 'run', 'ok', A9, L(5, '@three', 0) + i * 160); }); }) }, 5);
  };
})();
