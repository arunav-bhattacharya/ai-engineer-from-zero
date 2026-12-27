/* Steps 2 to 9: the issue and the model card, the reads of twelve tokens, the hospital (the comparison), a window of four, what it saves, the trace, the first tokens */
(function () {
  var k = KIT, S = k.S, t = k.n1, w = k.z, v = k.studio, draw = k.draw, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = t.B, KP = t.KP, at = t.at, R = t.R, G = k.row12;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, RIGHT = { s: 'font-weight:650;fill:#4C7A57' }, WRONG = { s: 'font-weight:650;fill:#8E4636' };
  var PATIENT = { top: '#93AB90', topD: '#748D72', hair: '#8A8F98' }, NUM = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

  // step 2: the issue, the size, the card
  S[2] = function () {
    var s = '', X = 96, W = 500, R2 = 640, RW = 544, U = 15;
    s += w.issue(X, 106, W, 238, 'App misses the dog rule', 41, { on: 0, now: ['1@issue'] }, { by: 'today', repo: 'contract-app / api' }) + w.comment(X + 16, 236, W - 32, 'customer', [['Page 2: no dogs', 'app: not mentioned', { on: 1, wait: '@wrong' }, '#8E4636']], { on: 0 });
    s += w.who('Nina', 910, 400, 2.3, { on: 0, off: 2, now: ['1@nina'] });
    s += w.paper(R2, 106, RW, 238, 'Does it fit?', '#5E9698', { on: 2, now: [], wait: 0 }) + w.txt(R2 + 24, 204, 'The contract', { on: 2, now: ['2@contract'], wait: '@contract' }, B) + part('<rect x="' + (R2 + 24) + '" y="218" width="' + 30 * U + '" height="26" rx="7" fill="#E0CDA4"/>', KP({ on: 2, wait: '@thirty' })) + w.txt(R2 + RW - 24, 204, '30,000 tokens', { on: 2, wait: '@thirty' }, { a: 'end' });
    s += w.txt(R2 + 24, 284, 'The model card', { on: 3, now: ['3@card'], wait: '@card' }, B) + part('<rect x="' + (R2 + 24) + '" y="298" width="' + 32 * U + '" height="26" rx="7" fill="#8DA3C4"/>', KP({ on: 3, wait: '@thirty' })) + w.txt(R2 + RW - 24, 284, '32,000 tokens', { on: 3, wait: '@thirty' }, { a: 'end' }) + part(k.tick(R2 + RW - 34, 140), KP({ on: 3, wait: '@fits' }));
    s += w.duo(R2, 372, RW, 'The number says: this much goes in', 'It does not say what the model finds', { on: 4, now: ['4@number'], wait: '@number' }, RED) + w.duo(X, 372, W, 'A token is a small piece of text', 'About 3 characters in this contract', { on: 2, now: ['2@tokens'], wait: '@tokens#2' }, '#8DA3C4');
    s += w.ltag('Next: how does a model read?', X, 510, { on: 5, now: ['5@how'], wait: '@how' });
    return { s: s, dy: 6 };
  };

  // step 3: the triangle of reads
  S[3] = function () {
    var s = '', X = 96, z = 25, X2 = 760, z2 = 15.5;
    s += [28, 14, 0].map(function (d, i) { return '<rect x="' + X + '" y="' + (118 + i * 44) + '" width="230" height="34" rx="9" fill="' + ['#E4DCF0', '#DCE5F4', '#E3EFE3'][i] + '" stroke="#C3CAD8" stroke-width="1.4"/>' + text(X + 115, 142 + i * 44, 'Layer ' + (i + 1), { a: 'middle' }); }).map(function (q, i) { return part(q, KP({ on: i ? 1 : 0, now: ['1@layers'], wait: i ? L(1, '@layers') + i * 600 : 0 })); }).join('');
    s += w.duo(X, 274, 300, 'Attention', 'Each token looks back', { on: 2, now: ['2@attention'], wait: '@back' });
    s += w.txt(440, 134, '12 tokens', { on: 3, now: [], wait: '@twelve' }, B) + part(t.sqg(440, 158, 12, z), KP({ on: 3, wait: '@twelve' })) + w.txt(440, 494, 'One row is one token', { on: 3, now: ['3@first'], wait: '@first' }, { c: 'k' }) + w.tag('78 reads', 590, 540, { on: 4, now: ['4@seventy'], wait: '@seventy' });
    s += w.txt(480, 178, 'The first reads 1', { on: 3, off: 5, now: [], wait: '@itself' }, { c: 'k' }) + w.txt(752, 454, 'The last reads 12', { on: 3, off: 5, now: [], wait: '@last' }, { c: 'k' });
    s += w.txt(X2, 134, '24 tokens', { on: 5, now: [], wait: '@twenty' }, B) + part(t.sqg(X2, 158, 24, z2), KP({ on: 5, wait: '@twenty' })) + w.tag('300 reads', 946, 582, { on: 5, now: ['5@three', '5@four'], wait: '@three' });
    s += w.duo(X, 404, 324, 'Twice the text', 'Almost 4 times the work', { on: 5, now: ['5@twice'], wait: '@twice' }, RED, { on: 5, wait: '@four#2' });
    return { s: s, dy: 0 };
  };

  // step 4: the clipboard with the last four pages
  S[4] = function () {
    var s = t.room({ on: 0 }) + t.bed({ on: 0, off: '3@clipboard', now: ['1@patient'] }, { who: PATIENT, cast: 1 }) + t.bed({ on: 3, now: [], wait: '@clipboard' }, { who: PATIENT, cast: 1, clip: 1 }) + t.nurse({ on: 0, now: ['2@nurse', '5@nurse'] }, {}, 66, 28), X = 660, i;
    s += w.txt(X, 134, 'The file: one page for each shift', { on: 1, now: ['1@file'], wait: '@file' }, B);
    for (i = 0; i < 12; i++) s += part('<rect class="hl" x="' + (X - 3 + i * 44) + '" y="149" width="43" height="62" rx="7"/>' + t.pg(X + i * 44, 152, 37, 56, i + 1, i === 1 ? '#C07F6E' : '', i === 1 ? '#FBF1ED' : ''), KP({ on: 1, now: i === 1 ? ['2@full', '5@page'] : ['2@full'], wait: L(1, '@shift') + i * 90 }));
    s += w.ltag('More pages, much more work', X, 262, { on: 2, off: '3@clipboard', now: ['2@work'], wait: '@grows' });
    s += part('<rect class="hl" x="' + (X - 8) + '" y="250" width="540" height="166" rx="18"/>' + t.board(X, 262, 524, 146), KP({ on: 3, now: ['3@clipboard'], wait: '@clipboard' }));
    for (i = 0; i < 4; i++) s += part(t.pg(X + 26 + i * 122, 282, 104, 110, i + 9), KP({ on: 3, now: [], wait: L(3, '@last') + i * 130 }));
    s += w.ltag('Enough for most questions', X, 454, { on: 4, now: ['4@enough'], wait: '@enough' }) + w.duo(X, 490, 524, 'Page 2: third floor, no lift', 'It is not on the clipboard', { on: 5, now: ['5@third'], wait: '@third' }, RED, { on: 5, wait: '@see' });
    return { s: s, dy: 6 };
  };

  // step 5: the ward doctor, then the names in the model
  S[5] = function () {
    var q = at(R, 2, 6), X = 660, W = 524, dk = function (f, o) { return part(k.halo(q[0], q[1], 86, 42) + draw('WardDesk', q[0], q[1], R.f, Object.assign({ who: t.DOC }, f)), KP(o)); };
    var s = t.room({ on: 0 }, 'WardOffice') + dk({}, { on: 0, off: '1@page', now: ['1@doctor'] }) + dk({ open: 1 }, { on: 1, now: ['3@doctor'], wait: '@page' });
    for (var i = 0; i < 12; i++) s += part('<rect class="hl" x="' + (X - 3 + i * 44) + '" y="231" width="43" height="62" rx="7"/>' + t.pg(X + i * 44, 234, 37, 56, i + 1, i === 1 ? '#7FA487' : '', i === 1 ? '#EDF5EE' : ''), KP({ on: 1, off: '2@share', now: i === 1 ? ['1@page'] : [], wait: L(1, '@full') + i * 90 }));
    [['Window layer', 'The nurses: only the last tokens', 2, '@window', '@last', '#8DA3C4'], ['Global layer', 'The ward doctor: all tokens', 3, '@global', '@all', '#84749B'], ['KV cache', 'The memory of a layer: its pages', 4, '@kv', '@memory', '#5E9698']].forEach(function (r, i) { s += w.duo(X, 236 + i * 118, W, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] === '@kv' ? '@memory' : r[3] }, r[5], { on: r[2], wait: r[4] }); });
    s += w.duo(X, 112, W, 'Page 2: third floor, no lift', 'The doctor reads the full file, and finds it', { on: 1, now: ['1@finds'], wait: '@full' }, GREEN, { on: 1, wait: '@finds' });
    return { s: s, dy: 4 };
  };

  // step 6: twelve tokens, a glass over the last four, the rule in token three
  S[6] = function () {
    var s = '', P = { x: 640, y: 254, z: -40, ry: -12, rx: -13, s: 1.34 };
    s += v.scene(G.html('p6', NUM, 2), { on: 0 }, 'p6m', [2600, '50% 36%']) + w.txt(96, 134, 'A window layer: 12 tokens, a window of 4', { on: 1, now: ['1@window'], wait: '@window' }, B);
    s += w.tag('Token 3: no dogs', 300, 424, { on: 4, now: ['4@rule'], wait: '@rule' }) + w.tag('Token 12: the question', 980, 470, { on: 4, now: ['4@question'], wait: '@question' });
    s += w.duo(96, 506, 340, 'Each token reads 4', 'Itself, and three before it', { on: 2, now: ['2@itself'], wait: '@itself' }) + w.duo(470, 506, 340, '42 reads', 'Not 78', { on: 3, now: ['3@forty'], wait: '@forty' }, GREEN, { on: 3, wait: '@seventy' }) + w.duo(844, 506, 340, 'Token 12 reads 9 to 12', 'It does not see token 3', { on: 5, now: ['5@nine'], wait: '@nine' }, RED, { on: 5, wait: '@see' });
    var go = {}; [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (m) { G.pose('p6', P); G.set('p6', { w: n > 1, bad: n === 5 }, 2); if (n === 2) v.move('p6w', m, v.drop(G.w, L(2, '@reads', 0), 680, 60)); if (n === 4) v.move('p6t2', m, [[0, G.t(2)], [L(4, '@rule', 0), G.t(2), v.OUT], [L(4, '@rule', 0) + 300, G.t(2, 40), v.IO], [L(4, '@rule', 0) + 800, G.t(2)]]); if (n === 5 && m) { var way = [[0, G.t(2)], [100, G.t(2)]]; v.move('p6t2', true, way); v.tint('p6t2', 'p6bad', way, L(5, '@see', 0), 260); } }; });
    return { s: s, dy: 0, go: go };
  };

  // step 7: reads and memory as towers
  S[7] = function () {
    var s = '', P = { rx: -9, ry: -12 }, base = 470, gone = { x: 600, y: 0, o: 0, s: .001 }, T = [['a0', '8.6 billion', 172, 268, 'clay', 210, 2, '@eight'], ['a1', '', 172, 20, 'mint', 420, 3, '@window'], ['b0', '17 GiB', 160, 268, 'clay', 800, 5, '@seventeen'], ['b1', '2.6 GiB', 160, 44, 'mint', 1010, 5, '@two']], at2 = function (r) { return Object.assign({ x: r[5], y: base - r[3] / 2, z: 0 }, P); };
    s += w.txt(315, 134, 'Reads in one layer', { on: 2, now: [], wait: '@reads' }, { a: 'middle', s: B.s }) + w.txt(905, 134, 'Memory, Gemma 3 4B', { on: 4, now: [], wait: '@memory' }, { a: 'middle', s: B.s }) + w.ltag('A thick book: 131,000 tokens', 96, 612, { on: 2, now: [], wait: 0 });
    s += v.scene(v.solid('bk7', 'A thick book', 300, 330, 'sand', { d: 120, fs: 32, r: 16, sub: '131,000 tokens' }) + v.shade('sh1', 480, 60, .15) + v.shade('sh2', 460, 60, .15) + T.map(function (r) { return v.solid('r7' + r[0], r[1], r[2], r[3], r[4], { d: 86, fs: 27, r: 15 }); }).join(''), { on: 0 }, 'tw7', [2600, '48% 40%']);
    s += w.txt(210, 526, 'all tokens', { on: 2, now: ['2@full'], wait: '@full' }, { a: 'middle', s: B.s }) + w.txt(420, 526, 'window', { on: 3, now: ['3@window'], wait: '@window' }, { a: 'middle', s: B.s }) + w.tag('16 times less', 420, 398, { on: 3, now: ['3@sixteen'], wait: '@sixteen' });
    s += w.txt(800, 526, 'all layers global', { on: 5, now: [], wait: '@seventeen' }, { a: 'middle', s: B.s }) + w.txt(1010, 526, 'its real design', { on: 5, now: ['5@gemma'], wait: '@gemma' }, { a: 'middle', s: B.s }) + w.duo(660, 200, 460, 'A window layer keeps', 'only its last tokens', { on: 4, off: 5, now: ['4@keeps'], wait: '@keeps' }) + w.note(660, 612, 'Calculated from the config file', { on: 5, wait: '@needs' });
    var BK = Object.assign({ x: 640, y: 350, z: 0 }, P, { ry: -22 }); function sh(id, x, n, k0, q, m) { var a = { x: x, y: base + 12, z: -70, o: 0 }, b = Object.assign({}, a, { o: 1 }), T0 = n === k0 && m ? L(k0, q, 0) : 0; v.move(id, !!T0, T0 ? [[0, a], [T0 + 150, a], [T0 + 640, b]] : [[0, n >= k0 ? b : a]]); }
    function rest(n, m) { sh('sh1', 320, n, 2, '@eight', m); sh('sh2', 910, n, 5, '@two', m); v.move('bk7', false, [[0, n === 1 ? BK : gone]]); if (n === 1 && m) v.move('bk7', true, v.drop(BK, L(1, '@save', 0), 640, 70)); if (n === 2 && m) v.move('bk7', true, [[0, BK, 'ease-in-out'], [520, Object.assign({}, BK, { x: 220, y: 590, s: .1, o: 0 })]]); T.forEach(function (r) { v.move('r7' + r[0], false, [[0, n >= r[6] ? at2(r) : gone]]); }); }
    var go = {}; [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (m) { rest(n, m); T.forEach(function (r) { if (r[6] === n) v.move('r7' + r[0], m, v.drop(at2(r), L(n, r[7], 0), 640, 40)); }); }; });
    return { s: s, dy: 0, go: go };
  };

  // step 8: three layers; the fact gets paler
  S[8] = function () {
    var s = '', P = { rx: -20, ry: -16 }, gone = { x: 600, y: 0, o: 0, s: .001 }, Y = [470, 340, 210], C = ['blue', 'sky', 'slate'], F = ['no dogs', 'a rule', 'a trace'], sl = function (i) { return Object.assign({ x: 420, y: Y[i], z: 0 }, P); }, fx = function (i) { return v.on(sl(i), { x: -190 + i * 150, y: -42, z: -30 }); };
    s += v.scene(v.shade('l8f', 660, 90, .16) + [0, 1, 2].map(function (i) { return v.solid('l8' + i, '', 620, 30, 'slate', { d: 190, r: 11 }); }).join('') + [0, 1, 2].map(function (i) { return v.solid('f8' + i, F[i], 132, 52, C[i], { d: 56, fs: 25, r: 13 }); }).join(''), { on: 0 }, 'la8', [2600, '34% 42%']);
    s += [0, 1, 2].map(function (i) { return w.txt(776, Y[i] + 4, 'Layer ' + (i + 1), { on: 0 }, B); }).join('');
    s += w.duo(900, 112, 284, 'A trace arrives', 'Sometimes', { on: 1, now: ['1@trace'], wait: '@trace' }) + w.duo(900, 240, 284, 'Each layer', 'reaches further back', { on: 2, now: ['2@layer'], wait: '@layer' }) + w.duo(900, 368, 284, 'In theory', 'back to the start', { on: 3, now: ['3@theory'], wait: '@theory' }, '#5E9698', { on: 3, wait: '@reach' }) + w.duo(900, 496, 284, 'Small details', 'get lost', { on: 4, now: ['4@details'], wait: '@details' }, RED, { on: 4, wait: '@lost' });
    var ON = [1, 2, 3]; var go = {}; [0, 1, 2, 3, 4].forEach(function (n) { go[n] = function (m) { v.move('l8f', false, [[0, { x: 430, y: 512, z: -90, o: 1 }]]); [0, 1, 2].forEach(function (i) { v.move('l8' + i, false, [[0, sl(i)]]); v.move('f8' + i, false, [[0, n >= ON[i] ? fx(i) : gone]]); if (n === ON[i]) { if (i) v.move('f8' + i, m, [[0, Object.assign({}, fx(i - 1), { s: .001 })], [L(n, ['', '@next', '@layers'][i], 0), Object.assign({}, fx(i - 1), { s: .001 }), v.OUT], [L(n, ['', '@next', '@layers'][i], 0) + 900, fx(i)]]); else v.move('f8' + i, m, v.drop(fx(i), L(1, '@page', 0), 600, 90)); } }); }; });
    return { s: s, dy: 0, go: go };
  };

  // step 9: the first two tokens stay
  S[9] = function () {
    var s = '', P = { x: 640, y: 254, z: -40, ry: -12, rx: -13, s: 1.34 };
    s += v.scene(G.html('p9', NUM, 2), { on: 0 }, 'p9m', [2600, '50% 36%']) + w.txt(96, 134, 'The window, and the first tokens', { on: 0, now: ['1@window'] }, B);
    s += w.tag('Attention sinks', 226, 428, { on: 3, now: ['3@sinks'], wait: '@name' }) + w.tag('Token 3: still outside', 470, 446, { on: 4, now: ['4@rule'], wait: '@rule' });
    s += w.duo(96, 506, 340, 'Models look at them often', 'The first tokens', { on: 1, now: ['1@first'], wait: '@often' }) + w.duo(470, 506, 340, 'If they go', 'Very bad answers', { on: 2, now: ['2@bad'], wait: '@drops' }, RED, { on: 2, wait: '@bad' }) + w.duo(844, 506, 340, 'A stable long chat', 'But no old facts', { on: 4, now: ['4@stable'], wait: '@stable' }, GREEN, { on: 4, wait: '@keep' });
    var go = {}; [0, 1, 2, 3, 4].forEach(function (n) { go[n] = function (m) { G.pose('p9', P); G.set('p9', { w: 1, s: n > 2, bad: n === 4 }, 2); if (n === 1) [0, 1].forEach(function (i) { var a = L(1, '@first', 0) + i * 160; v.move('p9t' + i, m, [[0, G.t(i)], [a, G.t(i), v.OUT], [a + 300, G.t(i, 40), v.IO], [a + 800, G.t(i)]]); }); if (n === 3) v.move('p9s', m, v.drop(G.s, L(3, '@keep', 0), 680, 40)); if (n === 4 && m) { var way = [[0, G.t(2)], [100, G.t(2)]]; v.move('p9t2', true, way); v.tint('p9t2', 'p9bad', way, L(4, '@rule', 0), 260); } }; });
    return { s: s, dy: 0, go: go };
  };
})();
