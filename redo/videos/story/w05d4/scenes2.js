/* Steps 8 to 14 */
(function () {
  var k = KIT, S = k.S, t = k.so, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, tok = k.tok, small = k.small, C = k.CAST;
  var draw = function (o) { return Object.assign({ cls: 'draw keep' }, o); };
  // the walk of the index until it stops, all at once
  function walked(f) { return t.hop(f, 11, 1) + t.hop(f, 1, 3) + t.hop(f, 3, 13) + t.stop(f, 11, 1) + t.stop(f, 1, 2) + t.stop(f, 3, 3) + t.stop(f, 13, 4); }
  function field(f, o, h) { return part('<rect class="sheet" x="' + f.x + '" y="' + f.y + '" width="' + 530 * f.z + '" height="' + 400 * f.z + '" rx="14"/>' + t.links(f) + t.dots(f), KP(o)); }

  // step 8: the name
  S[8] = function () {
    var s = '', y = [236, 360, 484], big = function (i, l) { return '<rect class="card" x="96" y="' + (y[i] - 40) + '" width="96" height="80" rx="12"/><text x="144" y="' + (y[i] + 16) + '" text-anchor="middle" style="font-size:44px;font-weight:650">' + l + '</text>'; }, X = 610, i, pl = function (yy, n) { var d = '', j; for (j = 0; j < n; j++) d += '<ellipse cx="' + (X + 30 + (j + .5) * 128 / n) + '" cy="' + (yy + 9 + (j % 2) * 4) + '" rx="5" ry="4" fill="' + NAVY + '"/>'; return '<path d="' + PRO.poly([[X + 32, yy], [X + 190, yy], [X + 158, yy + 24], [X, yy + 24]], 5) + '" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.6"/>' + d; };
    s += part('<text x="96" y="140" style="font-size:40px;font-weight:650;letter-spacing:2px">HNSW</text>' + text(248, 138, 'the name of this index', { c: 'k' }), KP({ on: 1, wait: 0 })) + [0, 1, 2].map(function (i) { return part(big(i, ['H', 'N', 'SW'][i]), { on: 1, wait: L(1, '@three') + i * 220, now: [['2@hierarchical'], ['3@navigable'], ['4@small']][i] }); }).join('');
    s += part(text(222, y[0] - 4, 'Hierarchical', B) + text(222, y[0] + 28, 'It has layers', { c: 'k' }), KP({ on: 2, wait: '@hierarchical' })) + part([3, 5, 9].map(function (n, i) { return pl(y[0] - 50 + i * 34, n); }).join(''), KP({ on: 2, wait: '@layers' }));
    s += part(text(222, y[1] - 4, 'Navigable', B) + text(222, y[1] + 28, 'You find your way', { c: 'k' }), KP({ on: 3, wait: '@navigable' }));
    var W = [[X + 10, y[1] + 26], [X + 62, y[1] - 18], [X + 116, y[1] + 14], [X + 172, y[1] - 20]]; s += part('<path d="M' + W[0] + ' L' + (X + 74) + ',' + (y[1] + 36) + ' L' + W[2] + ' M' + W[1] + ' L' + (X + 118) + ',' + (y[1] - 36) + ' L' + W[3] + '" fill="none" stroke="#B9C5DA" stroke-width="2"/>' + [[X + 74, y[1] + 36], [X + 118, y[1] - 36]].concat(W).map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="' + (i > 1 ? NAVY : '#A9B5CD') + '" stroke="#fff" stroke-width="2"/>'; }).join(''), KP({ on: 3, wait: '@way' })) + part(arrow('M' + W[0] + ' L' + W[1] + ' L' + W[2] + ' L' + (W[3][0] - 14) + ',' + (W[3][1] + 9), [W[3][0] - 7, W[3][1] + 5], NAVY, { a: -31, w: 3.2 }), draw({ on: 3, wait: '@way' }));
    s += part(text(222, y[2] - 4, 'Small World', B) + text(222, y[2] + 28, 'Friends of friends connect all', { c: 'k' }), KP({ on: 4, wait: '@small' }));
    s += [C.Peter, t.DEALER, t.APPLE].map(function (p, i) { return part(k.draw('Figure', X + 14 + i * 84, y[2] + 40, .92, p), KP({ on: 4, wait: L(4, '@friends') + i * 260 })); }).join('') + part('<path d="M' + (X + 34) + ',' + (y[2] + 6) + ' H' + (X + 78) + ' M' + (X + 118) + ',' + (y[2] + 6) + ' H' + (X + 162) + '" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/>', KP({ on: 4, wait: '@connect' }));
    // near the exact answer
    var cx = 1040, cy = 326; s += part([92, 62, 32].map(function (r, i) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + ['#F1F4FA', '#E1E8F4', '#CCD8EB'][i] + '" stroke="#AEB8CB" stroke-width="1.4"/>'; }).join('') + '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="' + GREEN + '"/>', KP({ on: 5, wait: 0 })) + part('<circle cx="' + (cx + 30) + '" cy="' + (cy + 28) + '" r="9" fill="' + NAVY + '" stroke="#fff" stroke-width="2"/>', KP({ on: 5, wait: '@near' }));
    s += part(label(cx, 456, 'Approximate = near'), { on: 5, now: ['5@approximate'], wait: '@approximate' }) + part(k.tick(cx - 80, 196) + text(cx - 58, 204, 'Exact answer'), KP({ on: 5, wait: '@exact' })) + part(label(cx, 510, 'Not always equal?'), { on: 6, now: ['6@equal'], wait: '@why' });
    return { s: s };
  };

  // step 9: the man nobody knew
  S[9] = function () {
    var s = '', f = { x: 700, y: 118, z: .92 }, q = t.at(f, t.q), b = t.at(f, 2), e = t.at(f, 13), O = [570, 452], CH = [[t.DEALER, 188], [t.WOMAN, 256], [t.WINE, 324], [t.APPLE, 392]];
    s += part(k.under(216, 318, 50, 22, .96) + k.draw('FarmStall', 216, 318, .96, {}), KP({ on: 1, wait: 0 })) + k.solid(k.draw('Figure', 322, 438, 1.12, C.Peter), { on: 1, now: ['1@peter'], wait: 0 }, k.halo(322, 438, 34, 15)) + part(label(262, 484, 'Peter at the market'), { on: 1, now: ['1@peter'], wait: 0 });
    s += k.solid(k.draw('ApplePress', 432, 424, 1.02, { wheel: 'wh9', juice: .5 }), { on: 1, now: ['1@press'], wait: 200 }, k.halo(434, 424, 72, 34));
    s += k.solid(k.draw('Figure', O[0], O[1], 1.16, Object.assign({ flip: 1, mood: 'happy' }, t.OLD)), { on: 2, now: ['2@man', '3@he'], wait: '@old' }, k.halo(O[0], O[1], 36, 16)) + part(k.bubble(508, 262, 'I built these for 30 years', 566), { on: 2, off: 4, now: ['2@built'], wait: '@says' });
    s += part(label(570, 494, 'Next village'), { on: 3, now: ['3@village'], wait: '@village' }) + CH.map(function (p, i) { return part(k.draw('Figure', p[1], 600, .84, p[0]) + (i ? '<path d="M' + (p[1] - 48) + ',566 H' + (p[1] - 20) + '" stroke="#8793AC" stroke-width="2.4" stroke-linecap="round"/>' : ''), KP({ on: 3, wait: L(3, '@nobody') + i * 90 })); }).join('') + part(k.arrow('M418,566 H470', null, BAD, { dash: 1 }) + k.cross(488, 566), KP({ on: 3, wait: L(3, '@chain') })) + part(text(514, 574, 'No link to him'), KP({ on: 3, wait: '@chain' }));
    s += field(f, { on: 4, wait: '@index' }) + part(t.star(q[0], q[1], .9), KP({ on: 4, wait: '@index' })) + part(walked(f), KP({ on: 4, wait: L(4, '@index') + 300 }));
    s += part(label(0, 536, 'It stops at 4', null, { left: 700 }), { on: 5, now: ['5@stops'], wait: '@stops' }) + part('<circle class="ring" cx="' + e[0] + '" cy="' + e[1] + '" r="24"/>', KP({ on: 5, now: ['5@stops'], wait: '@stops' }));
    s += part('<circle cx="' + b[0] + '" cy="' + b[1] + '" r="12" fill="' + GREEN + '" stroke="#fff" stroke-width="2"/><circle cx="' + b[0] + '" cy="' + b[1] + '" r="19" fill="none" stroke="' + GREEN + '" stroke-width="2.6"/>', KP({ on: 5, wait: '@better' })) + part(label(0, 536, 'A better offer', [b[0], b[1] + 21], { left: 976 }), { on: 5, now: ['5@better', '6@best'], wait: '@better' });
    s += part('<rect class="bad" x="700" y="580" width="350" height="44" rx="8"/>' + text(875, 610, 'No error. The best is missing', { a: 'middle', s: t.badf }), KP({ on: 6, wait: '@error' }));
    return { s: s, go: { 1: function (mv) { k.el('wh9').animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(300deg)' }], { duration: mv ? 2400 : 1, fill: 'forwards', easing: 'ease-in-out' }); } } };
  };

  // step 10: more candidates
  S[10] = function () {
    var s = '', f = { x: 660, y: 118, z: .98 }, q = t.at(f, t.q), b = t.at(f, 2), R = ['Apple press man', 'Wine press man', 'Cider maker', 'Barrel maker', 'Tractor woman'], y = function (i) { return 206 + i * 50; };
    s += k.person('Peter', 160, 420, 1.3, { on: 1, now: ['1@peter', '2@he'], wait: 0 }, { pose: 'phone' }) + part(k.paper(276, 110, 300, 340, 'His list', '#93AB90'), KP({ on: 1, wait: '@next' })) + part(k.hi(290, y(0), 272) + text(308, y(0) + 8, R[0]), KP({ on: 1, wait: '@next' }));
    for (var i = 1; i < 5; i++) s += part(k.hi(290, y(i), 272) + text(308, y(i) + 8, R[i]), KP({ on: 2, now: ['2@one'], wait: L(2, '@more') + i * 160 }));
    for (i = 0; i < 5; i++) s += part(k.tick(548, y(i)), KP({ on: 2, wait: L(2, '@ask') + i * 200 }));
    s += part(label(0, 496, 'More calls', null, { left: 276 }), { on: 3, now: ['3@calls'], wait: '@calls' }) + part(label(0, 496, 'Smaller risk', null, { left: 440 }), { on: 3, now: ['3@risk'], wait: '@risk' });
    s += field(f, { on: 4, wait: '@index' }) + part(t.star(q[0], q[1], .9), KP({ on: 4, wait: '@index' }));
    s += part(walked(f), KP({ on: 4, wait: '@search' }));
    s += part(t.hop(f, 13, 14), draw({ on: 4, wait: '@way' })) + part(t.hop(f, 14, 2), draw({ on: 4, wait: L(4, '@way') + 300 })) + part(t.hop(f, 2, 4), draw({ on: 4, wait: L(4, '@way') + 500 })) + part(t.stop(f, 14, 5) + t.stop(f, 4, 7), KP({ on: 4, wait: L(4, '@way') + 300 })) + part(t.stop(f, 2, 6, GREEN), KP({ on: 4, wait: L(4, '@way') + 400 }));
    s += part(t.hl(654, 524, 532, 60, 12) + '<rect class="sheet" x="660" y="530" width="520" height="48" rx="10"/>' + k.mono(684, 562, 'hnsw.ef_search = ' + tok.n('40')) + text(1156, 562, 'Postgres', { a: 'end', c: 'k' }), KP({ on: 5, now: ['5@forty'], wait: '@search' }));
    s += part(label(0, 618, 'Larger: finds more', null, { left: 660 }), { on: 6, now: ['6@finds'], wait: '@finds' }) + part(label(0, 618, 'Takes more time', null, { left: 908 }), { on: 6, now: ['6@time'], wait: '@takes' });
    return { s: s };
  };

  // step 11: recall
  S[11] = function () {
    var s = '', X = 270, w = 62, IX = [1, 2, 0, 4, 5, 6, 0, 8, 9, 0], i, cx = function (i) { return X + i * (w + 8) + w / 2; }, BX = 330, BW = 620, by = function (i) { return 428 + i * 54; }, R = [['10 candidates', 24, 58], ['40 candidates', 64, 88], ['200 candidates', 98, 100]], on = [[4, '@tried'], [5, '@forty'], [6, '@hundred']];
    s += part(text(96, 144, 'Exact search', B), KP({ on: 1, wait: 0 })) + part(text(96, 264, 'The index', B), KP({ on: 1, wait: '@index' }));
    for (i = 0; i < 10; i++) { s += part(t.ten(X, 116, w, i, i + 1, 'blue'), KP({ on: 2, wait: L(2, '@ten') - 600 + i * 70 })) + part(t.ten(X, 236, w, i, IX[i] || '–', IX[i] ? 'blue' : 'off'), KP({ on: 1, wait: L(1, '@index') + i * 60 })); if (IX[i]) s += part('<path d="M' + cx(i) + ',162 V230" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round"/>' + (t.ten(X, 116, w, i, '', 'ok') + t.ten(X, 236, w, i, '', 'ok')).replace(/fill="#E6EFE6"/g, 'fill="#B9D3BC" fill-opacity=".28"'), KP({ on: 3, wait: L(3, '@count') + 200 + i * 130 })); }
    s += part(label(0, 324, 'Recall = 7 of 10', null, { left: X }), { on: 3, now: ['3@recall'], wait: '@share' }) + part(small(X + 226, 332, 'Example'), KP({ on: 3, wait: '@share' }));
    s += part('<path class="rule" d="M96,372 H1190"/>' + [0, 50, 100].map(function (v) { return '<path d="M' + (BX + BW * v / 100) + ',402 V566" stroke="#E1DED7" stroke-width="1.4"/>' + small(BX + BW * v / 100, 592, v + '%', 'middle'); }).join(''), KP({ on: 4, wait: 0 }));
    R.forEach(function (r, i) { s += part(text(BX - 24, by(i) + 8, r[0], { a: 'end' }), KP({ on: 4, wait: L(4, '@thousand') + i * 150 })) + part('<rect x="' + BX + '" y="' + (by(i) - 16) + '" width="' + BW + '" height="32" rx="6" fill="#EEF0F4"/>', KP({ on: 4, wait: L(4, '@thousand') + i * 150 })) + part('<rect class="bar" x="' + (BX + BW * r[1] / 100) + '" y="' + (by(i) - 16) + '" width="' + Math.max(14, BW * (r[2] - r[1]) / 100) + '" height="32" rx="6"/>' + text(BX + BW + 24, by(i) + 8, r[1] + ' to ' + r[2] + '%'), { on: on[i][0], now: i ? [on[i][0] + on[i][1]] : [], wait: i ? on[i][1] : '@lists', cls: 'keep' }); });
    s += part(small(96, 634, 'Our test: 10,000 random lists, 5 questions, best 10'), KP({ on: 4, wait: '@random' })) + part(label(0, 626, 'Real text: usually better', null, { right: 1190 }), { on: 7, now: ['7@better'], wait: '@real' });
    return { s: s };
  };

  // step 12: the filter
  S[12] = function () {
    var s = '', i, j, X = 110, Y = 176, g = 42, mine = [7, 14, 26, 33], px = function (i) { return X + (i % 5) * g; }, py = function (i) { return Y + Math.floor(i / 5) * g; }, sq = function (i, c, l) { return '<rect x="' + (px(i) - 15) + '" y="' + (py(i) - 15) + '" width="30" height="30" rx="6" fill="' + c + '" stroke="' + l + '" stroke-width="1.5"/>'; }, FX = 480, RX = 760, ry = function (i) { return 184 + i * 34; }, place = function (i, c, l, d) { return '<rect x="' + RX + '" y="' + (ry(i) - 13) + '" width="300" height="26" rx="6" fill="' + c + '" stroke="' + l + '" stroke-width="1.5"' + (d ? ' stroke-dasharray="6 5"' : '') + '/>'; };
    s += part(k.halo(FX, 330, 66, 60) + '<path d="' + PRO.poly([[FX - 64, 280], [FX + 64, 280], [FX + 16, 342], [FX + 16, 394], [FX - 16, 394], [FX - 16, 342]], 8) + '" fill="#DCE5F4" stroke="#6E86AB" stroke-width="2"/>' + label(FX, 436, 'Filter'), { on: 1, now: ['1@filter', '4@filter'], wait: 0 }) + part(label(FX, 230, 'Only his region'), { on: 2, now: ['2@region'], wait: '@region' }) + part(text(FX, 494, '1 offer in 10', { a: 'middle' }), KP({ on: 2, wait: '@ten' }));
    s += part(text(X - 16, 142, 'From the index: 40', B), KP({ on: 3, wait: '@index' }));
    for (i = 0; i < 40; i++) s += part(sq(i, mine.indexOf(i) >= 0 ? '#9DB79A' : '#E3E6EC', mine.indexOf(i) >= 0 ? GREEN : '#B4BDCC'), KP({ on: 3, wait: L(3, '@forty') + i * 24 }));
    s += part(arrow('M324,322 H388', [400, 322], NAVY), draw({ on: 4, wait: 0 })) + part(arrow('M560,322 H730', [742, 322], NAVY), draw({ on: 4, wait: '@filter' }));
    for (i = 0; i < 40; i++) if (mine.indexOf(i) < 0) s += part('<path d="M' + (px(i) - 6) + ',' + (py(i) - 6) + ' l12,12 m0,-12 l-12,12" stroke="' + BAD + '" stroke-width="2.4" stroke-linecap="round"/>', KP({ on: 4, wait: L(4, '@removes') + i * 14 }));
    s += part(text(RX, 142, 'His list: 10 places', B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return place(i, 'none', '#A9B5CD', 1); }).join(''), KP({ on: 2, wait: '@peter' }));
    for (i = 0; i < 4; i++) s += part(place(i, '#9DB79A', GREEN), KP({ on: 4, wait: L(4, '@four') + i * 120 }));
    s += part(label(0, 235, '4', null, { left: 1078 }), { on: 4, off: '7@continues', now: ['4@four'], wait: '@four' }) + part(label(0, 402, '6 empty', null, { left: 1078 }), { on: 5, off: '7@continues', now: ['5@ten'], wait: '@ten' }) + part('<rect class="bad" x="' + RX + '" y="530" width="150" height="44" rx="8"/>' + text(RX + 75, 560, 'No error', { a: 'middle', s: t.badf }), KP({ on: 5, off: '7@new', wait: '@error' }));
    s += part(label(0, 552, 'Our test: 2 to 8 rows', null, { left: RX + 166 }), { on: 6, off: '7@new', now: ['6@two'], wait: '@test' }) + part(small(94, 552, 'An older version (0.8.7), 40 candidates'), KP({ on: 3, off: '7@new', wait: '@older' })) + part(small(94, 552, 'The new version (1.0.0)'), KP({ on: 7, wait: '@new' }));
    for (i = 4; i < 10; i++) s += part(place(i, '#9DB79A', GREEN), KP({ on: 7, wait: L(7, '@continues') + (i - 4) * 150 }));
    s += part(label(0, 336, '10', null, { left: 1078 }), { on: 7, now: ['7@ten'], wait: '@ten' }) + part(t.hl(564, 584, 622, 56, 12) + '<rect class="sheet" x="570" y="590" width="610" height="44" rx="10"/>' + k.mono(588, 620, tok.k('SET') + ' hnsw.iterative_scan = strict_order'), KP({ on: 7, now: ['7@continues'], wait: '@new' })) + part(label(0, 552, 'Check the version, count the rows', null, { right: 1190 }), { on: 7, now: ['7@check'], wait: '@check' });
    return { s: s };
  };

  // step 13: exact or index
  S[13] = function () {
    var YES = function (w) { return '<tspan style="fill:#4A7456;font-weight:700">' + w + '</tspan>'; }, s = '', X = 330, W = 860, xs = [X + 26, X + 330, X + 600];
    s += k.person('Peter', 188, 300, 1.24, { on: 1, now: ['2@peter'], wait: 0 }, { pose: 'phone' }) + [0, 1, 2].map(function (i) { return part(k.draw('DeskPhone', 122 + i * 66, 432, .37), KP({ on: 2, wait: L(2, '@three') + i * 200 })); }).join('') + part(label(188, 488, 'He calls all three'), { on: 2, now: ['2@calls'], wait: '@calls' });
    s += k.table(X, 108, W, xs, ['', 'Exact', 'Index'], [['Finds all', YES('yes'), 'can miss some'], ['Some thousand', YES('fast'), 'not needed'], ['Millions', 'slow', YES('fast')], ['What to check', 'the time', 'is it used?']], { on: 1, wait: '@index', h: 62, rows: [{ on: 3, now: ['3@misses'], wait: L(3, '@fast') + 400, cls: 'keep' }, { on: 3, now: ['3@thousand'], wait: '@thousand', cls: 'keep' }, { on: 4, now: ['4@millions'], wait: '@millions', cls: 'keep' }, { on: 5, now: ['5@ask', '5@database'], wait: '@ask', cls: 'keep' }] });
    s += part(k.paper(X, 440, 500, 160, 'Two ways to measure', NAVY), KP({ on: 6, wait: '@measure' })) + part(text(X + 26, 532, 'Your question', { c: 'k' }) + k.mono(X + 214, 532, '<tspan fill="#8E4636">&lt;-&gt;</tspan>') + text(X + 276, 532, 'straight line'), KP({ on: 6, wait: '@measure' })) + part(text(X + 26, 576, 'The index', { c: 'k' }) + k.mono(X + 214, 576, '&lt;=&gt;') + text(X + 276, 576, 'cosine'), KP({ on: 6, wait: '@index' }));
    s += part(arrow('M842,520 H888', [900, 520], BAD), draw({ on: 6, wait: '@reads' })) + part('<rect class="bad" x="908" y="498" width="222" height="44" rx="8"/>' + text(1019, 528, 'Reads every row', { a: 'middle', s: t.badf }), KP({ on: 6, wait: '@every' })) + part(label(0, 580, 'Slow, and no error', null, { left: 908 }), { on: 7, now: ['7@slow'], wait: '@slow' });
    return { s: s };
  };

  // step 14: try it
  S[14] = function () {
    var s = '', X = 470, w = 58, IX = [1, 2, 0, 4, 5, 6, 0, 8, 9, 0], IY = [1, 2, 3, 4, 5, 6, 0, 8, 9, 10], i, DX = 640, DW = 330, kx = function (v) { return DX + DW * v / 200; };
    s += part(k.halo(290, 390, 92, 46) + k.draw('ApplePress', 288, 388, 1.36, { wheel: 'wh14', juice: .7 }), KP({ on: 1, wait: 0 })) + k.person('Peter', 150, 410, 1.36, { on: 1, now: ['6@you'], wait: 0 });
    s += part(label(0, 128, '20 real questions', null, { left: X }), { on: 1, now: ['1@twenty'], wait: '@twenty' });
    s += part(text(X, 190, 'Exact: the best 10', B), KP({ on: 2, wait: '@exact' })) + part(text(X, 292, 'Index', B), KP({ on: 3, wait: '@index' }));
    for (i = 0; i < 10; i++) { s += part(t.ten(X, 206, w, i, i + 1, 'blue'), KP({ on: 2, wait: L(2, '@best') + i * 60 })) + part(t.ten(X, 308, w, i, IX[i] || '–', IX[i] ? 'ok' : 'off'), KP({ on: 3, off: IX[i] === IY[i] ? undefined : '4@raise', wait: L(3, '@index') + 300 + i * 90 })); if (IX[i] !== IY[i]) s += part(t.ten(X, 308, w, i, IY[i], 'ok'), KP({ on: 4, wait: '@raise' })); }
    s += part(label(0, 384, '7 of 10', null, { left: X }), { on: 3, off: '4@raise', now: ['3@count'], wait: '@count' }) + part(label(0, 384, '9 of 10', null, { left: X }), { on: 4, now: ['4@raise', '5@numbers'], wait: '@raise' }) + part(small(X + 118, 392, 'Example'), KP({ on: 3, wait: '@count' }));
    s += part(text(X, 470, 'Candidates') + '<path d="M' + DX + ',462 H' + (DX + DW) + '" stroke="#D5DBE6" stroke-width="8" stroke-linecap="round"/>' + small(DX, 500, '1', 'middle') + small(DX + DW, 500, '200', 'middle'), KP({ on: 4, wait: 0 })) + part('<g id="s14k"><circle cx="' + kx(40) + '" cy="462" r="15" fill="' + NAVY + '" stroke="#fff" stroke-width="3"/></g>', KP({ on: 4, wait: 0 })) + part(text(kx(40), 438, '40', { a: 'middle', s: 'font-weight:650' }), KP({ on: 4, off: '4@raise', wait: 0 })) + part(text(kx(100), 438, '100', { a: 'middle', s: 'font-weight:650' }), KP({ on: 4, wait: '@raise' }));
    s += part(k.dev('serve', 1038, 462, .62) + label(0, 462, 'Time?', null, { left: 1086 }), { on: 4, now: ['4@time', '5@numbers'], wait: '@measure' });
    s += part(k.tick(X + 10, 552) + text(X + 32, 560, 'Good enough for your users', B), KP({ on: 5, wait: '@good' })) + part(label(0, 614, 'Fast, and you know what it misses', null, { left: X }), { on: 6, now: ['6@miss'], wait: '@fast' });
    return { s: s, go: { 0: function () { k.fly('s14k', false, [[0, [0, 0], 1]]); }, 1: function (mv) { k.el('wh14').animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(300deg)' }], { duration: mv ? 2400 : 1, fill: 'forwards', easing: 'ease-in-out' }); }, 4: function (mv) { var w = L(4, '@raise'), d = kx(100) - kx(40); k.fly('s14k', mv, [[0, [0, 0], 1], [w, [0, 0], 1, 'ease-in-out'], [w + 700, [d, 0], 1]]); }, 5: function () { k.fly('s14k', false, [[0, [kx(100) - kx(40), 0], 1]]); }, 6: function () { k.fly('s14k', false, [[0, [kx(100) - kx(40), 0], 1]]); } } };
  };
})();
