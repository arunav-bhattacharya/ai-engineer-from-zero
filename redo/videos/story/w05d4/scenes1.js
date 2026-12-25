/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, t = k.so, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, tok = k.tok, small = k.small, C = k.CAST;
  var draw = function (o) { return Object.assign({ cls: 'draw keep' }, o); };

  // step 1: the market finds the ladder at once
  S[1] = function () {
    var s = '', M = 408, W = 552, i, j, d = '', few = '', R = ['Light wooden ladder', 'Ladder for fruit trees', 'Wooden ladder, 3 m', 'Old oak ladder'];
    s += part(k.draw('FarmYard', 236, 236, .5), KP({ on: 1, wait: 0 })) + k.person('Peter', 210, 520, 1.3, { on: 1, now: ['1@peter', '2@he'], wait: 0 }, { pose: 'phone' });
    s += part(k.cloud(336, 398, 100, 92, 244, 432) + t.ladder(336, 398, 1.7), KP({ on: 1, off: '3@offers', wait: '@ladder' }));
    s += part(k.win(M, 110, W, 440, 'Online market', 'chat'), KP({ on: 2, wait: '@online' })) + part(t.hl(M + 10, 170, W - 20, 58, 26) + k.input(M + 16, 176, W - 32, 'light wooden ladder for old apple trees'), KP({ on: 2, now: ['2@light', '4@words'], wait: '@light' }));
    for (i = 0; i < 4; i++) s += part(k.hi(M + 16, 266 + i * 64, W - 32) + t.ladder(M + 52, 266 + i * 64, 1.1) + text(M + 86, 274 + i * 64, R[i]), KP({ on: 3, now: ['3@list'], wait: L(3, '@list') + i * 60 }));
    for (j = 0; j < 14; j++) for (i = 0; i < 11; i++) { var on = Math.hypot(i - 7, j - 9) < 2.3; if (on) few += '<circle cx="' + (992 + i * 19) + '" cy="' + (186 + j * 22) + '" r="6" fill="' + NAVY + '"/>'; d += '<circle cx="' + (992 + i * 19) + '" cy="' + (186 + j * 22) + '" r="5" fill="#A9B5CD"/>'; }
    s += part(label(1088, 134, '1,000,000 offers'), { on: 3, now: ['3@million', '4@million'], wait: '@million' }) + part(d, KP({ on: 3, wait: '@million' }));
    s += part('<rect class="card" x="988" y="506" width="200" height="44" rx="8"/>' + text(1088, 536, 'Compare all?', { a: 'middle' }), KP({ on: 4, off: '6@looks', wait: '@compare' })) + part(k.cross(1188, 508), KP({ on: 5, off: '6@looks', wait: 0 }));
    s += part('<circle cx="1125" cy="384" r="57" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>' + few, KP({ on: 6, wait: '@small' })) + part(label(1088, 528, 'Only a small part'), { on: 6, now: ['6@small'], wait: '@small' });
    return { s: s };
  };

  // step 2: exact search
  S[2] = function () {
    var s = '', Q = ['light wooden ladder', '0.21  0.80  0.35  …'], R = [['Wooden ladder', '0.24  0.78  0.31  …', '0.12'], ['Apple crates', '0.66  0.15  0.42  …', '0.58'], ['Ladder for fruit trees', '0.19  0.74  0.40  …', '0.15'], ['Garden table', '0.70  0.52  0.08  …', '0.71'], ['Old tractor tyre', '0.91  0.05  0.77  …', '0.83']], y = function (i) { return 250 + i * 48; }, X = 466, i;
    s += part(k.hi(82, y(0), 770), KP({ on: 2, now: ['2@small'], wait: '@small' })) + part('<g id="s2cmp"><rect x="82" y="' + (y(0) - 21) + '" width="770" height="42" rx="8" fill="#E3EAF6" stroke="' + NAVY + '" stroke-width="1.6"/></g>', KP({ on: 3, off: 4, wait: '@compare' }));
    R.forEach(function (r, i) { s += part(text(96, y(i) + 8, r[0]), KP({ on: 1, wait: i * 90 })) + part(k.mono(X, y(i) + 8, r[1]), KP({ on: 1, wait: L(1, '@list') + i * 110 })); });
    s += k.brain(396, 346, .5, 'n2', { on: 1, off: 2, now: ['1@model'], wait: '@model' });
    s += part(k.hi(82, 146, 770) + text(96, 154, Q[0], B) + k.mono(X, 154, Q[1]), KP({ on: 2, now: ['2@lists', '3@question'], wait: '@two' })) + part(small(96, 116, 'The question') + small(96, 208, 'The offers'), KP({ on: 2, wait: '@two' }));
    s += part(text(805, 208, 'Distance', { c: 'k', a: 'middle' }), KP({ on: 2, wait: '@distance' })) + part(k.mono(778, y(0) + 8, R[0][2]), KP({ on: 2, wait: '@distance' }));
    for (i = 1; i < 5; i++) s += part(k.mono(778, y(i) + 8, R[i][2]), KP({ on: 3, wait: L(3, '@compare') + i * 420 }));
    s += part(k.paper(880, 104, 310, 196, 'The best 10', '#93AB90'), KP({ on: 3, wait: '@best' })) + k.cells(922, 200, 10, 5, function () { return 'ok'; }, { on: 3, wait: '@ten', step: 60 }, 42, 56);
    s += part(label(1035, 340, 'Exact search'), { on: 4, now: ['4@exact'], wait: '@exact' }) + part(k.tick(940, 392) + text(962, 400, 'It never misses'), KP({ on: 4, wait: '@never' }));
    s += part('<rect class="sheet" x="96" y="490" width="360" height="98" rx="10"/>' + t.hl(102, 496, 348, 86, 8) + text(120, 530, '32,254 lists', { c: 'k' }) + text(120, 566, 'about 1 ms', B), KP({ on: 5, now: ['5@thousand'], wait: '@thousand' }));
    s += part('<rect class="sheet" x="480" y="490" width="360" height="98" rx="10"/>' + t.hl(486, 496, 348, 86, 8) + text(504, 530, '1,000,000 lists × 768 numbers', { c: 'k', s: 'font-size:22px' }) + text(504, 566, '768,000,000 multiplications', { s: 'font-weight:650;font-size:23px' }), KP({ on: 6, now: ['6@million'], wait: '@million' }));
    for (i = 0; i < 6; i++) s += part(k.draw('Figure', 902 + i * 54, 568, .84, [t.WOMAN, t.WINE, t.DEALER, C.Peter, t.OLD, t.APPLE][i]), KP({ on: 7, wait: L(7, '@many') + i * 130 }));
    s += part(label(1036, 604, 'All of it, for each one'), { on: 7, now: ['7@each'], wait: '@work' }) + part(small(96, 630, 'Example distances. The time: a test on a laptop in 2025'), KP({ on: 5, wait: 0 }));
    return { s: s, go: { 0: function () { k.fly('s2cmp', false, [[0, [0, 0], 1]]); }, 1: function (mv) { k.pulse('n2', mv, [L(1, '@model', 0)]); }, 3: function (mv) { var w = L(3, '@compare'), K = [[0, [0, 0], 1], [w + 400, [0, 0], 1]]; for (var j = 1; j < 5; j++) K.push([w + j * 420 + 150, [0, j * 48], 1], [w + j * 420 + 380, [0, j * 48], 1]); k.fly('s2cmp', mv, K); } } };
  };

  // step 3: the old press in the barn
  S[3] = function () {
    var s = '', h = { x: 372, y: 356, f: 1.18 }, at = function (u, v) { var q = PRO.Q(0, 0, u, v, 0); return [h.x + h.f * q[0], h.y + h.f * q[1]]; }, p = at(-52, -26), a = at(28, 0), i, j, X = 730;
    s += part(k.under(h.x, h.y, 112, 72, h.f) + k.draw('BarnRoom', h.x, h.y, h.f, {}), KP({ on: 1, wait: 0 }));
    s += k.solid(k.draw('ApplePress', a[0], a[1], h.f), { on: 2, now: ['2@press', '3@press'], wait: '@press' }, k.halo(a[0], a[1], 82, 40)) + k.solid(k.draw('Figure', p[0], p[1], h.f, C.Peter), { on: 1, now: ['1@peter', '4@he'], wait: 0 }, k.halo(p[0], p[1], 36, 16));
    s += part(label(p[0], 540, 'Peter', [p[0], p[1] + 6]), { on: 1, now: ['1@peter', '4@he'], wait: 0 }) + part(label(500, 540, 'It does not turn', [a[0] + 42, a[1] - 30]), { on: 2, now: ['2@turn'], wait: '@turn' });
    s += part('<rect class="sheet" x="' + X + '" y="112" width="440" height="112" rx="12"/>' + '<circle cx="' + (X + 62) + '" cy="156" r="17" fill="#A9B5CD"/><path d="M' + (X + 30) + ',206 q0,-28 32,-28 q32,0 32,28 Z" fill="#A9B5CD"/>' + '<text x="' + (X + 62) + '" y="164" text-anchor="middle" style="font-weight:700;fill:#fff">?</text>' + text(X + 120, 160, 'Somebody knows', B) + text(X + 120, 194, 'this kind of press'), KP({ on: 3, wait: '@somewhere' }));
    s += part(k.halo(X + 66, 334, 70, 36) + k.draw('PhoneBook', X + 66, 340, 1.7) + label(X + 66, 412, 'All workshops'), { on: 4, now: ['4@every'], wait: '@phone' });
    for (j = 0; j < 4; j++) for (i = 0; i < 4; i++) s += part(k.draw('DeskPhone', X + 220 + i * 70, 292 + j * 56, .37), KP({ on: 4, wait: L(4, '@every') + (j * 4 + i) * 130 }));
    s += part(k.tick(X + 12, 536) + text(X + 34, 544, 'Sure to find the best'), KP({ on: 5, wait: '@sure' })) + part('<rect class="bad" x="' + (X + 290) + '" y="514" width="150" height="44" rx="8"/>' + text(X + 365, 544, 'Months', { a: 'middle', s: t.badf }), KP({ on: 5, wait: '@months' }));
    s += part(label(0, 606, 'Exact search', null, { left: X }), { on: 6, now: ['6@exact'], wait: '@exact' });
    return { s: s };
  };

  // the chain; in step 4 it grows with the voice, in step 5 it is there
  function chain(all) {
    var o = function (on, w, now) { return all ? { on: 1, wait: 0, now: [] } : { on: on, wait: w, now: now || [] }; }, K = all ? KP : function (x) { return x; }, s = '';
    s += t.yard(o(2, '@dealer')) + t.tractor(o(3, '@tractors')) + t.winep(o(4, '@wine')) + part(k.halo(t.X.press + 4, 434, 66, 32) + k.draw('ApplePress', t.X.press, 432, .98) + label(t.X.press + 12, 300, 'His press'), K(all ? { on: 1 } : { on: 1, now: [], wait: 200 }));
    s += t.who('dealer', t.DEALER, K(o(2, '@dealer', ['2@dealer', '3@dealer']))) + t.who('woman', t.WOMAN, K(o(3, '@woman', ['3@woman', '4@she']))) + t.who('wine', t.WINE, K(o(4, '@man', ['4@man', '5@he']))) + t.who('apple', t.APPLE, K(o(5, '@man', ['5@man', '6@man', '7@man']))) + t.who('peter', C.Peter, K(o(1, 0, ['1@peter', '2@he', '7@peter'])), { pose: 'phone' });
    return s + t.name('peter', K(o(1, 0, ['1@peter', '2@he', '7@peter']))) + t.name('dealer', K(o(2, '@dealer', ['2@dealer', '3@dealer']))) + t.name('woman', K(o(3, '@tractors', ['3@woman', '4@she']))) + t.name('wine', K(o(4, '@wine', ['4@man', '5@he']))) + t.name('apple', K(o(5, '@apple', ['5@man', '6@man', '7@man'])));
  }

  // step 4: four calls
  S[4] = function () {
    var s = chain(0);
    s += t.call('peter', 'dealer', 1, { on: 2, wait: '@phones' }) + t.call('dealer', 'woman', 2, { on: 3, wait: '@knows' }) + t.call('woman', 'wine', 3, { on: 4, wait: '@knows' }) + t.call('wine', 'apple', 4, { on: 5, wait: '@names' });
    s += part(k.bubble(252, 286, 'Who can repair my press?', 140), KP({ on: 1, off: '2@dealer', wait: '@asks' }));
    s += part(k.bubble(862, 270, 'I do not know anybody better', 976), { on: 6, now: ['6@know'], wait: '@says' });
    s += part(label(0, 236, '4 calls', null, { left: 84 }), { on: 7, now: ['7@four'], wait: '@four' }) + part(k.tick(212, 236) + text(236, 244, 'He has his man', B), KP({ on: 7, wait: '@man' }));
    return { s: s };
  };

  // step 5: the address books
  S[5] = function () {
    var s = chain(1), BK = [['dealer', 246, ['Truck dealer', 'Old tractors', 'Milk machines'], 1, ['5@old']], ['woman', 472, ['Tyre shop', 'Engine shop', 'Wine presses'], 2, []], ['wine', 698, ['Apple presses', 'Barrel maker', 'Wine shop'], 0, []], ['apple', 924, ['Barrel maker', 'Cider maker', 'Wine presses'], -1, []]], W = 206, Y = 112;
    s += BK.map(function (b, j) { var x = b[1], cx = t.X[b[0]]; return part('<path class="lead" d="M' + Math.max(x + 20, Math.min(x + W - 20, cx)) + ',' + (Y + 128) + ' L' + cx + ',' + (j ? 344 : 340) + '"/>' + '<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="128" rx="10"/><path d="M' + x + ',' + (Y + 10) + ' a10,10 0 0 1 10,-10 H' + (x + W - 10) + ' a10,10 0 0 1 10,10 Z" fill="' + ['#8A6A52', '#B9796A', '#84749B', '#4F7F7A'][j] + '"/>', KP({ on: 1, wait: L(1, '@nobody') + j * 200 })) + b[2].map(function (r, i) { var yy = Y + 34 + i * 36; return part((i === b[3] ? '<rect class="hl" x="' + (x + 8) + '" y="' + (yy - 17) + '" width="' + (W - 16) + '" height="35" rx="6"/><rect class="hl bar" x="' + (x + 8) + '" y="' + (yy - 17) + '" width="4" height="35" rx="2"/>' : '') + text(x + 22, yy + 8, r), KP({ on: 2, wait: L(2, '@few') + j * 160 + i * 70, now: i === b[3] ? (j === 0 ? ['4@nearer', '5@large'] : j === 1 ? ['4@nearer', '6@small'] : ['4@nearer', '6@presses']) : [] })); }).join(''); }).join('');
    s += t.call('peter', 'dealer', 1, { on: 1, wait: 0 }) + t.call('dealer', 'woman', 2, { on: 1, wait: 0 }) + t.call('woman', 'wine', 3, { on: 1, wait: 0 }) + t.call('wine', 'apple', 4, { on: 1, wait: 0 });
    s += part(k.bubble(178, 250, 'Who is nearer?', 136), { on: 3, now: ['4@nearer'], wait: '@asks' });
    s += part(label(376, 626, 'Large steps'), { on: 5, now: ['5@large'], wait: '@large' }) + part(label(813, 626, 'Small steps'), { on: 6, now: ['6@small'], wait: '@small' });
    return { s: s };
  };

  // step 6: the same walk in an index
  S[6] = function () {
    var s = '', f = { x: 640, y: 132, z: 1.02 }, q = t.at(f, t.q), P4 = [[t.DEALER, 'Dealer'], [t.WOMAN, 'Old tractors'], [t.WINE, 'Wine presses'], [t.APPLE, 'Apple presses']], G = [11, 1, 3, 13], y = function (i) { return 206 + i * 112; }, on = [[4, '@starts'], [5, '@goes'], [5, '@neighbours'], [6, '@stops']];
    s += P4.map(function (p, i) { return part(k.halo(140, y(i), 30, 13) + k.draw('Figure', 140, y(i), .94, p[0]) + label(0, y(i) - 34, p[1], null, { left: 186 }), { on: 1, wait: i * 90, now: [on[i][0] + on[i][1]].concat(i === 0 ? ['2@person'] : []) }) + (i ? part(arrow('M140,' + (y(i - 1) + 6) + ' V' + (y(i) - 92), [140, y(i) - 80], NAVY, { a: 90 }), draw({ on: 1, wait: 300 + i * 90 })) : ''); }).join('');
    s += part('<rect class="sheet" x="620" y="104" width="560" height="456" rx="14"/>', KP({ on: 1, wait: '@index' })) + part(t.dots(f), KP({ on: 1, wait: '@index' })) + part(label(0, 602, 'A dot = offer', null, { left: 620 }), { on: 2, now: ['2@offer'], wait: '@offer' });
    s += part(k.halo(478, 470, 70, 34) + k.draw('ApplePress', 474, 468, .96) + label(478, 548, 'Question'), { on: 2, now: ['2@question'], wait: '@question' });
    s += part(t.links(f) + t.dots(f), KP({ on: 3, wait: '@links' })) + part(label(0, 602, 'Links to similar offers', null, { left: 808 }), { on: 3, now: ['3@similar'], wait: '@links' }) + part(t.star(q[0], q[1]), KP({ on: 2, now: ['2@question'], wait: '@question' }));
    s += part(t.near(f, 11), KP({ on: 4, off: '5@neighbours', wait: '@neighbours' })) + part(t.stop(f, 11, 1), KP({ on: 4, wait: '@starts' }));
    s += part(t.hop(f, 11, 1), draw({ on: 5, wait: '@goes' })) + part(t.stop(f, 1, 2), KP({ on: 5, wait: '@nearest' })) + part(t.near(f, 1), KP({ on: 5, off: 6, wait: '@neighbours' }));
    s += part(t.hop(f, 1, 3), draw({ on: 6, wait: 0 })) + part(t.stop(f, 3, 3), KP({ on: 6, wait: 100 })) + part(t.hop(f, 3, 13), draw({ on: 6, wait: 500 })) + part(t.stop(f, 13, 4), KP({ on: 6, wait: 700 }));
    s += part(label(0, 602, 'Stop', null, { right: 1180 }), { on: 6, now: ['6@stops'], wait: '@stops' });
    return { s: s };
  };

  // step 7: the layers
  S[7] = function () {
    var s = '', X = 1012, m = function (l) { return t.LY[l] + 40; };
    s += k.person('Peter', 150, 500, 1.12, { on: 1, now: ['1@peter'], wait: 0 }) + part(k.halo(214, 232, 34, 15) + k.draw('Figure', 214, 232, 1.12, t.DEALER) + label(214, 270, 'Dealer'), { on: 1, now: ['1@dealer', '2@dealer'], wait: '@dealer' }) + part(arrow('M150,394 C150,340 170,316 186,304', [194, 296], NAVY, { a: -45 }), draw({ on: 1, wait: '@started' }));
    s += part(t.plane(0), KP({ on: 2, wait: '@many' })) + [2, 1].map(function (l) { return part(t.plane(l), KP({ on: 3, wait: L(3, '@layers') + (l - 1) * 200 })); }).join('');
    s += part(t.llinks(0) + t.ldots(0), KP({ on: 2, wait: '@many' })) + part(t.llinks(1) + t.ldots(1), KP({ on: 3, wait: L(3, '@layers') + 300 })) + part(t.llinks(2) + t.ldots(2), KP({ on: 3, wait: L(3, '@layers') + 500 }));
    s += part(label(0, m(0) - 6, 'Few offers', null, { left: X }), { on: 4, now: ['4@few'], wait: '@few' }) + part(label(0, m(0) + 42, 'Long links', null, { left: X }), { on: 4, now: ['4@long'], wait: '@links' }) + part(label(0, m(2) - 6, 'All offers', null, { left: X }), { on: 5, now: ['5@all'], wait: '@all' }) + part(label(0, m(2) + 42, 'Short links', null, { left: X }), { on: 5, now: ['5@short'], wait: '@links' });
    s += part(label(740, 612, 'Question', [740, 560]), { on: 6, wait: 0 }) + part('<rect x="-9" y="-9" width="18" height="18" rx="4" transform="translate(740 545) rotate(45)" fill="#A06353" stroke="#fff" stroke-width="1.6"/>', KP({ on: 6, wait: 0 }));
    s += part(t.lgo(0, 3, 1), draw({ on: 6, wait: '@top' })) + part(t.lgo(0, 1, 2), draw({ on: 6, wait: L(6, '@top') + 600 })) + part(t.ldown(0, 2), KP({ on: 6, wait: '@helps' })) + part(t.lgo(1, 2, 5), draw({ on: 6, wait: L(6, '@helps') + 400 })) + part(t.ldown(1, 5), KP({ on: 6, wait: '@down' })) + part(t.lgo(2, 5, 9), draw({ on: 6, wait: L(6, '@down') + 300 })) + part(t.lgo(2, 9, 14), draw({ on: 6, wait: L(6, '@down') + 600 }));
    return { s: s };
  };
})();
