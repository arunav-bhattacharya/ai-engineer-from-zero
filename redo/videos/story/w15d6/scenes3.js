/* Steps 7 and 8: what sixteen good runs prove. One hundred squares are one hundred teams with the same helper: it fails in 1 of 10 runs. After each run, one tenth of the rest sees a fault.
   The squares go in this order: the last column first, from top to bottom. So the green part stays one piece, and run 1 is exactly one column. The numbers are from by_hand.py: 100 x 0.9 to the power of the runs */
(function () {
  var k = KIT, S = k.S, w = k.work, h = k.hw, n = k.nums, C = n.C, part = k.part, text = k.text, B = w.B, KP = w.KP, X = 96, SX = 560;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, LEFT = function (r) { return Math.round(100 * Math.pow(.9, r)); }, GREEN = '#58A078', SEEN = '#DDAA9C', TEAM = '#A9C1E8';
  function box(i, c) { return '<rect x="' + (X + (9 - Math.floor(i / 10)) * 42) + '" y="' + (164 + (i % 10) * 42) + '" width="36" height="36" rx="8" fill="' + c + '"/>'; }
  // the squares a to b (without b) in one colour
  function some(a, b, c, o) { var s = '', i; for (i = a; i < b; i++) s += box(i, c); return s ? part('<g class="own">' + s + '</g>', KP(o)) : ''; }
  function head(o) { return w.txt(X, 138, '100 teams, the same helper', o, B); }
  function legend(o) { return part('<g class="own"><rect x="' + X + '" y="604" width="24" height="24" rx="6" fill="' + GREEN + '"/><rect x="' + (X + 206) + '" y="604" width="24" height="24" rx="6" fill="' + SEEN + '"/></g>' + text(X + 34, 624, 'Sees no fault') + text(X + 240, 624, 'Saw a fault'), KP(o)); }
  // ten runs of one helper: a cross for each run that fails
  function runs(x, t, bad, o) { var s = text(x, 138, t, B), i; for (i = 0; i < 10; i++) s += bad.indexOf(i) < 0 ? k.tick(x + 14 + i * 29, 172) : k.xmark(x + 14 + i * 29, 172); return part('<rect class="hl" x="' + (x - 10) + '" y="108" width="310" height="88" rx="12"/>' + s, KP(o)); }

  // step 7: one hundred teams, run after run
  S[7] = function () {
    var s = '', r, at = { 1: [2, '@ninety'], 2: [3, '@eighty'], 3: [4, '@takes'] }, T = n.table({ x: SX, y: 216, w: 624, rh: 48, cols: [{ t: 'After run', x: 24 }, { t: '', x: 130, w: 170 }, { t: '', x: 322, w: 84, c: C.green }, { t: '', x: 474, w: 84, c: C.green }], rows: ['1', '2', '3', '⋮', '16'] });
    var calc = function (i, q, o) { return w.txt(SX + 306, T.Y(i) + 8.2, q, o, { a: 'end' }); };      // the signs = stand one under the other
    s += head({ on: 1, wait: '@hundred' }) + some(0, 100, TEAM, { on: 1, off: '2@ninety', now: ['1@teams'], wait: '@hundred' }) + legend({ on: 2, wait: '@ninety' });
    // a team stays green until the run in which it sees a fault
    for (r = 1; r <= 16; r++) { var a = 100 - LEFT(r - 1), b = 100 - LEFT(r), q = at[r] || [6, L(6, '@nineteen', -200) + (r - 4) * 55], off = typeof q[1] === 'string' ? q[0] + q[1] : '6@about+' + Math.max(0, Math.round(q[1] - L(6, '@about', 0))); if (r > 1) s += some(a, b, GREEN, { on: 2, off: off, wait: '@ninety' }); s += some(a, b, SEEN, { on: q[0], wait: q[1] }); }
    s += some(100 - LEFT(16), 100, GREEN, { on: 2, wait: '@ninety' });
    s += part('<rect class="own" x="' + (X - 7) + '" y="157" width="386" height="428" rx="14" fill="none" stroke="#4680DB" stroke-width="4"/>', KP({ on: 3, off: '3@eighty', wait: '@these' }));
    s += runs(SX, 'Fails in 1 of 10 runs', [6], { on: 1, now: ['1@one', '8@one'], wait: '@helper' }) + w.ltag('Nobody knows this', 884, 172, { on: 1, off: 7, now: ['1@nobody'], wait: '@nobody' }) + runs(884, 'Fails in 1 of 2 runs', [1, 3, 5, 7, 9], { on: 7, now: ['7@second'], wait: '@fails' });
    // the table: the rest before the run, times nine of ten, and the rest after it
    s += T.sheet({ on: 2, wait: 0 }) + T.head(0, { on: 2, wait: 0 }) + part(text(SX + 268, 253, 'Teams that see no fault', { a: 'middle', s: B.s }), KP({ on: 2, wait: 0 })) + part(text(SX + 516, 253, 'Fails 1 of 2', { a: 'middle', s: B.s }), KP({ on: 7, wait: '@fails' })) + T.names(function (i) { return [{ on: 2, wait: 0 }, { on: 3, wait: 0 }, { on: 4, wait: '@each' }, { on: 5, wait: 0 }, { on: 5, wait: '@sixteen' }][i]; }, [['2@first'], ['3@second'], ['4@takes'], [], ['5@sixteen', '6@nineteen']]);
    s += calc(0, '100 × 9/10 =', { on: 2, wait: '@run' }) + T.ask(0, 2, { on: 2, off: '2@ninety', wait: '@run' }) + T.chip(0, 2, 90, { on: 2, wait: '@ninety' }) + calc(1, '90 × 9/10 =', { on: 3, wait: '@nine' }) + T.ask(1, 2, { on: 3, off: '3@eighty', wait: '@nine' }) + T.chip(1, 2, 81, { on: 3, wait: '@eighty' });
    s += w.txt(SX + 330, T.Y(3) + 8.2, 'rounded: 72.9 is 73', { on: 4, wait: '@takes' }, { a: 'middle', c: 'k' });
    s += calc(2, '81 × 9/10 =', { on: 4, wait: '@each' }) + T.ask(2, 2, { on: 4, off: '4@takes', wait: '@each' }) + T.chip(2, 2, 73, { on: 4, wait: '@takes' }) + calc(4, '13 rounds more', { on: 5, wait: '@sixteen' }) + T.ask(4, 2, { on: 5, off: '6@nineteen', wait: '@many' }) + T.chip(4, 2, 19, { on: 6, wait: '@nineteen' });
    [50, 25, 13, '', 0].forEach(function (v, i) { if (v !== '') s += T.chip(i, 3, v, { on: 7, wait: i < 3 ? L(7, '@second', 0) + i * 260 : '@never' }); });
    s += w.ltag('Lesson: Add evals', SX, 568, { on: 4, off: 6, now: ['4@lesson'], wait: '@lesson' }) + w.ltag('Each run takes 1/10 of the rest', SX + 246, 568, { on: 4, off: 6, now: ['4@tenth'], wait: '@tenth' });
    s += w.ltag('About 1 in 5 sees 16 of 16', SX, 568, { on: 6, now: ['6@five'], wait: '@five' }) + w.ltag('And the helper still fails', SX, 620, { on: 6, now: ['6@still'], wait: '@helper' }) + w.ltag('This helper is out', 936, 568, { on: 7, now: ['7@out'], wait: '@out' }) + w.ltag('Still possible', 936, 620, { on: 8, now: ['8@possible'], wait: '@still' });
    return { s: s };
  };

  // step 8: more runs, and the eight cases that stand there two times
  S[8] = function () {
    var s = '', r, I = [], i, T = n.table({ x: SX, y: 108, w: 624, rh: 48, cols: [{ t: 'After run', x: 24 }, { t: 'Teams that see no fault', x: 322, w: 84, c: C.green }], rows: ['16', '44'] });
    s += head({ on: 0 }) + legend({ on: 0 }) + some(0, 81, SEEN, { on: 0 }) + some(99, 100, GREEN, { on: 0 });
    for (r = 17; r <= 44; r++) { var a = 100 - LEFT(r - 1), b = 100 - LEFT(r), d = (r - 17) * 40; if (a < b) s += some(a, b, GREEN, { on: 0, off: '1@forty+' + d }) + some(a, b, SEEN, { on: 1, wait: L(1, '@forty', 0) + d }); }
    s += T.sheet({ on: 0 }) + T.heads({ on: 0 }) + T.names(function (i) { return i ? { on: 1, wait: '@more' } : { on: 0 }; }, [[], ['1@forty', '1@one']]) + T.chip(0, 1, 19, { on: 0 }) + T.ask(1, 1, { on: 1, off: '1@one', wait: '@more' }) + T.chip(1, 1, 1, { on: 1, wait: '@one' }) + w.txt(SX + 306, T.Y(1) + 8.2, '28 rounds more', { on: 1, wait: '@more' }, { a: 'end' });
    s += w.paper(SX, 284, 624, 178, 'Kept back: 8 cases, 2 runs each', '#84749B', { on: 2, now: ['2@mia'], wait: 0 });
    for (i = 0; i < 8; i++) [0, 1].forEach(function (j) { I.push({ k: 'c' + i + j, t: i + 1, w: 54, h: 40, c: 'violet', d: 26, r: 11, fs: 24, p: { x: SX + 60 + (i % 4) * 152 + j * 60, y: 374 + Math.floor(i / 4) * 56, z: 0, rx: -13, ry: -2 }, b: 2, at: L(2, j ? '@two' : '@eight') + i * 90, way: 'drop', up: 60, hop: j ? [[3, L(3, '@alike') + i * 50]] : [] }); });
    s += w.ltag('Often alike', SX, 494, { on: 3, now: ['3@alike'], wait: '@alike' }) + w.ltag('16 different cases prove more', SX + 178, 494, { on: 3, off: 4, now: ['3@sixteen'], wait: '@less' });
    s += h.duo(SX, 536, 470, 'Mia writes: 16 of 16 runs', 'Only 8 cases, 2 runs each', { on: 4, now: ['4@number'], wait: '@writes' }, C.navy, 0, { on: 4, wait: '@small' }) + w.who('Mia', 1122, 580, 1, { on: 4, now: ['4@she'], wait: 0 });
    var D = k.blocks('k8', I, { on: 0 }, [2800, '65% 55%']); return { s: s + D.s, go: D.all(4) };
  };
})();
