/* Steps 8, 9 and 10: where a chance comes from. Ten old programs counted by hand (labs/w01/next_number.py), a list that finds nothing, and training. 3 is blue and 5 is ochre in all three. */
(function () {
  var k = KIT, S = k.S, t = k.work, n = k.nums, C = n.C, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, BAD = k.BAD, NAVY = k.NAVY, GREEN = k.GREEN, X = 96;
  var OLD = [3, 3, 5, 3, 3, 3, 3, 5, 3, 3], col = function (v) { return v === 3 ? C.blue : C.ochre; };
  var ask = function (x, y, w, H, o) { return part('<rect class="own" x="' + x + '" y="' + (y - H / 2) + '" width="' + w + '" height="' + H + '" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + w / 2, y + 8.2, '?', { a: 'middle', s: t.bold }), KP(o)); };
  var chip = function (x, y, w, v, H, o) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - H / 2 - 5) + '" width="' + (w + 10) + '" height="' + (H + 10) + '" rx="12"/>' + n.chip(x, y, w, v, col(v), H), KP(o)); };
  var sheet = function (x, y, w, h, o) { return part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); };

  // step 8: ten old programs, two numbers, two shares
  S[8] = function () {
    var s = '', W = 208, G = 12, at = function (i) { return [X + i % 5 * (W + G), 108 + Math.floor(i / 5) * 86]; }, c3 = 0, c5 = 0, i, Y = [338, 398];
    OLD.forEach(function (v, i) {
      var p = at(i), hot = v === 3 ? '3@eight' : '4@two', b = v === 3 ? 3 : 4, wt = v === 3 ? L(3, '@eight', 0) + c3++ * 90 : L(4, '@two', 0) + c5++ * 160;
      s += part('<rect class="hl" x="' + (p[0] - 5) + '" y="' + (p[1] - 5) + '" width="' + (W + 10) + '" height="80" rx="14"/><rect class="sheet" x="' + p[0] + '" y="' + p[1] + '" width="' + W + '" height="70" rx="10"/>' + text(p[0] + 14, p[1] + 25, 'Program ' + (i + 1), { c: 'k', s: 'font-size:20px' }), KP({ on: i ? 1 : 0, now: [hot], wait: i ? L(1, '@ten', 0) + i * 80 : 0 }));
      s += part(k.mono(p[0] + 10, p[1] + 55, 'FREE_DAYS ='), KP({ on: 2, wait: L(2, '@program', 0) + i * 50 })) + part(k.mono(p[0] + 178, p[1] + 55, v), KP({ on: 2, off: b + hot.slice(1), wait: L(2, '@days', 0) + i * 50 })) + chip(p[0] + 168, p[1] + 48, 34, v, 32, { on: b, wait: wt });
    });
    // the two piles, with room for ten programs each
    s += sheet(X, 296, 1088, 144, { on: 3, wait: 0 });
    [[3, 8, 3, '@eight', 6, '80%'], [5, 2, 4, '@two', 7, '20%']].forEach(function (r, j) {
      var y = Y[j], q = '', g = ''; for (i = 0; i < 10; i++) { g += '<rect x="' + (X + 100 + i * 42) + '" y="' + (y - 17) + '" width="34" height="34" rx="7" fill="#EEF0F4"/>'; if (i < r[1]) q += '<rect x="' + (X + 100 + i * 42) + '" y="' + (y - 17) + '" width="34" height="34" rx="7" fill="' + col(r[0]) + '"/>'; }
      s += part(g, KP({ on: r[2], wait: j ? 0 : 0 })) + chip(X + 24, y, 52, r[0], 40, { on: r[2], now: j ? [] : ['6@three'], wait: r[3] }) + part(q, KP({ on: r[2], wait: L(r[2], r[3], 0) + 250 }));
      s += t.txt(X + 552, y + 8, r[1] + ' programs', { on: r[2], wait: L(r[2], r[3], 0) + 400 }, B);
      s += j ? n.eq(X + 724, y, [{ v: 2, w: 56, c: C.ochre, o: { on: 7, wait: '@two' } }]) + t.txt(X + 794, y + 8, 'of', { on: 7, wait: '@of' }) + n.eq(X + 828, y, [{ v: 10, w: 64, c: C.navy, o: { on: 7, wait: '@ten' } }, '=', { v: '20%', w: 92, big: 1, o: { on: 7, now: ['7@twenty', '8@chance'], wait: '@twenty' } }])
        : n.eq(X + 724, y, [{ v: 8, w: 56, c: C.blue, o: { on: 6, wait: '@eight' } }]) + t.txt(X + 794, y + 8, 'of', { on: 6, wait: '@of' }) + n.eq(X + 828, y, [{ v: 10, w: 64, c: C.navy, o: { on: 6, wait: '@ten' } }, '=', { v: '80%', w: 92, big: 1, o: { on: 6, now: ['6@eighty', '8@chance'], wait: '@eighty' } }]);
    });
    s += t.txt(X, 496, 'A new program', { on: 5, now: ['5@new'], wait: '@new' }, B) + part('<rect class="hl" x="' + (X + 184) + '" y="460" width="252" height="56" rx="12"/><rect class="sheet" x="' + (X + 190) + '" y="464" width="240" height="48" rx="10"/>' + k.mono(X + 206, 495, 'FREE_DAYS ='), KP({ on: 5, now: ['5@before'], wait: '@new' })) + ask(X + 370, 488, 48, 38, { on: 5, off: '6@three', wait: '@before' }) + chip(X + 370, 488, 48, 3, 38, { on: 6, now: ['6@three'], wait: '@three' });
    s += t.ltag('Your best guess?', X + 446, 488, { on: 5, off: '6@three', now: ['5@best'], wait: '@best' }) + t.ltag('Best guess: 3', X + 446, 488, { on: 6, now: ['6@three'], wait: '@three' }) + part(k.note(1184, 496, 'Example numbers', 'end'), KP({ on: 1, wait: '@example' }));
    s += t.ltag('Chance = how often a number came here before', X, 556, { on: 8, now: ['8@often'], wait: '@says' }) + t.ltag('Not said: which number is right for Tom’s company', X, 614, { on: 9, now: ['9@right'], wait: '@not' });
    return { s: s, dy: 0 };
  };

  // step 9: a list of old lines cannot help with a line that is not in it
  S[9] = function () {
    var s = '', Y0 = 176, H = 40, RX = 612, RW = 572, a = L(4, '@looks', 0), z = L(4, '@zero', 0), i;
    s += part('<rect class="sheet" x="' + X + '" y="108" width="466" height="488" rx="12"/><path class="rule" d="M' + (X + 20) + ',158 h426"/>', KP({ on: 0 })) + t.txt(X + 24, 142, 'The list: ten old lines', { on: 0, now: ['1@list'] }, B);
    OLD.forEach(function (v, i) { var y = Y0 + 8 + i * H; s += t.txt(X + 24, y + 8, i + 1, { on: 0 }, { c: 'k' }) + part('<rect class="hl" x="' + (X + 62) + '" y="' + (y - 17) + '" width="136" height="34" rx="8"/>' + k.mono(X + 70, y + 7, 'FREE_DAYS'), KP({ on: 0, now: ['2@free'] })) + part(k.mono(X + 208, y + 7, '='), KP({ on: 0 })) + chip(X + 236, y, 40, v, 30, { on: 0 }); });
    s += t.ltag('First try: a list, and count', RX, 128, { on: 1, now: ['1@first'], wait: '@count' });
    s += t.ltag('Its name here: FREE_DAYS', RX, 184, { on: 2, off: 3, now: ['2@name'], wait: '@name' });
    s += sheet(RX, 164, RW, 66, { on: 3, wait: 280 }) + t.txt(RX + 24, 205, 'Tom’s code', { on: 3, now: ['3@toms'], wait: 280 }, B) + part('<rect class="hl" x="' + (RX + 182) + '" y="178" width="148" height="38" rx="8"/>' + k.mono(RX + 190, 204, 'GRACE_DAYS'), KP({ on: 3, now: ['3@grace', '4@line'], wait: '@grace' })) + part(k.mono(RX + 340, 204, '='), KP({ on: 3, wait: '@grace' })) + ask(RX + 368, 197, 48, 38, { on: 3, wait: L(3, '@grace', 0) + 300 });
    // the list is read from top to bottom, and no line is the same
    s += part('<g id="fr9"><rect class="own" x="' + (X + 12) + '" y="' + (Y0 - 11) + '" width="442" height="38" rx="9" fill="none" stroke="#4680DB" stroke-width="3.6"/></g>', KP({ on: 4, off: 5, wait: '@looks' }));
    for (i = 0; i < 10; i++) s += t.txt(X + 296, Y0 + 16 + i * H, 'not the same', { on: 4, wait: a + (z - a) * (i + .7) / 10.5 }, { s: 'fill:' + BAD });
    s += t.txt(RX, 282, 'Lines that are the same', { on: 4, now: ['4@exactly'], wait: '@exactly' }, B) + part('<rect class="hl" x="' + (RX + 294) + '" y="250" width="68" height="48" rx="11"/>' + n.chip(RX + 300, 274, 56, 0, C.clay, 38), KP({ on: 4, now: ['4@zero', '5@nothing'], wait: '@zero' }));
    s += t.txt(RX, 334, 'Chance of each number', { on: 5, wait: 0 }, B) + ask(RX + 300, 326, 56, 38, { on: 5, wait: '@chance' }) + t.txt(RX + 376, 334, 'nothing to count', { on: 5, wait: '@nothing' }, { s: 'fill:' + BAD });
    s += t.ltag('Almost every request has new words', RX, 388, { on: 6, now: ['6@often'], wait: '@almost' });
    // but the two names are near in meaning
    s += sheet(RX, 424, RW, 108, { on: 7, wait: 0 }) + part(k.mono(RX + 24, 462, 'FREE_DAYS'), KP({ on: 7, wait: '@two' })) + part(k.mono(RX + 208, 462, 'GRACE_DAYS'), KP({ on: 7, wait: L(7, '@two', 0) + 150 })) + part(text(RX + 178, 463, '≈', { a: 'middle', s: t.bold + ';font-size:28px' }), KP({ on: 7, wait: '@nearly' })) + t.txt(RX + 374, 463, 'nearly the same', { on: 7, now: ['7@same'], wait: '@nearly' }, { c: 'k' });
    s += t.txt(RX + 24, 510, 'Likely again', { on: 7, wait: '@likely' }, B) + chip(RX + 208, 502, 48, 3, 38, { on: 7, now: ['7@three'], wait: '@three' });
    s += t.ltag('Learn also from lines that are only similar', RX, 574, { on: 8, now: ['8@similar'], wait: '@learn' });
    var way = function (i) { return [0, i * H]; };
    return { s: s, dy: 0, go: { 4: function (mv) { var K = [[0, way(0), 1]], d = (z - a) / 10.5; if (mv) { for (var i = 0; i < 10; i++) { K.push([a + i * d, way(i), 1]); K.push([a + (i + .75) * d, way(i), 1, 'ease-in-out']); } k.fly('fr9', mv, K); } else k.fly('fr9', false, [[0, way(9), 1]]); } } };
  };

  // step 10: training. One old line goes round; the weights change a little; a similar line gains too
  S[10] = function () {
    var s = '', MX = 560, CW = 316, RX = 756, i, dial = function (d) { var q = ''; for (i = 0; i < 6; i++) { var a = (d[i] - 90) * Math.PI / 180, x = MX - 60 + i % 3 * 60, y = 420 + Math.floor(i / 3) * 52; q += '<circle class="own" cx="' + x + '" cy="' + y + '" r="20" fill="#fff" stroke="#8DA3C4" stroke-width="2"/><path d="M' + x + ',' + y + ' L' + (x + 14 * Math.cos(a)).toFixed(1) + ',' + (y + 14 * Math.sin(a)).toFixed(1) + '" stroke="' + NAVY + '" stroke-width="3.6" stroke-linecap="round"/>'; } return q; };
    var D0 = [-60, 20, 75, 40, -25, -80], D1 = [-38, 0, 92, 62, -45, -62];
    var bar = function (y, name, v, val, o, c) { return part('<rect class="hl" x="' + (RX - 8) + '" y="' + (y - 24) + '" width="436" height="48" rx="9"/>' + k.mono(RX + 4, y + 8, name) + n.bar(RX + 34, y, 300, v / 100, c, 30) + text(RX + 350, y + 8, val, B), KP(o)); };
    // the model and its weights
    s += k.model(MX, 200, 1.05, 'm10n', { on: 0, now: ['1@model', '2@model'] }) + part('<rect class="hl" x="' + (MX - 101) + '" y="333" width="202" height="172" rx="16"/><rect class="sheet" x="' + (MX - 95) + '" y="339" width="190" height="160" rx="12"/>' + text(MX, 376, 'Weights', { a: 'middle', s: t.bold }), KP({ on: 0, now: ['1@weights', '4@weights', '5@weights', '7@weights'] })) + part(dial(D0), KP({ on: 0, off: '4@change' })) + part(dial(D1), KP({ on: 4, wait: '@change' }));
    s += part(text(X, 610, 'No list of old lines'), KP({ on: 1, wait: '@list' }));
    // the old line of the training text
    s += part('<rect class="hl" x="' + (X - 6) + '" y="122" width="' + (CW + 12) + '" height="112" rx="16"/><rect class="sheet" x="' + X + '" y="128" width="' + CW + '" height="100" rx="12"/>' + text(X + 20, 162, 'A text in training', B) + k.mono(X + 20, 207, 'FREE_DAYS ='), KP({ on: 2, now: ['2@text'], wait: '@reads' })) + ask(X + 184, 200, 48, 38, { on: 2, off: '3@real', wait: '@place' }) + chip(X + 184, 200, 48, 3, 38, { on: 3, now: ['3@real', '4@token'], wait: '@real' }) + t.txt(X + 246, 208, 'real', { on: 3, wait: '@real' }, { c: 'k' });
    s += t.ar('M424,184 H474', [486, 184], { on: 2, wait: '@reads' }, NAVY) + t.ar('M634,184 H730', [742, 184], { on: 2, wait: '@gives' }, NAVY);
    s += t.txt(RX, 134, 'Chances for the next token', { on: 2, now: ['2@chances'], wait: '@chances' }, B) + bar(180, '3', 40, '40%', { on: 2, off: '4@higher', wait: '@chances' }, C.blue) + bar(180, '3', 46, '46%', { on: 4, now: ['4@higher'], wait: '@higher' }, C.blue) + bar(232, '5', 35, '35%', { on: 2, off: '4@higher', wait: L(2, '@chances', 0) + 150 }, C.ochre) + bar(232, '5', 32, '32%', { on: 4, wait: '@higher' }, C.ochre) + part(k.note(1184, 282, 'Example numbers', 'end'), KP({ on: 2, wait: '@chances' }));
    // the real token goes back to the weights
    s += t.ar('M330,240 C340,330 390,418 442,418', [454, 418], { on: 4, off: 5, now: ['4@weights'], wait: '@weights' }, GREEN) + t.txt(X + 20, 330, 'The real token turns', { on: 4, off: 5, wait: '@weights' }) + t.txt(X + 20, 362, 'the weights a little', { on: 4, off: 5, wait: '@little' });
    // a similar line goes through the same weights
    s += part('<rect class="hl" x="' + (X - 6) + '" y="366" width="' + (CW + 12) + '" height="112" rx="16"/><rect class="sheet" x="' + X + '" y="372" width="' + CW + '" height="100" rx="12"/>' + text(X + 20, 406, 'A similar line', B) + k.mono(X + 20, 451, 'GRACE_DAYS ='), KP({ on: 5, now: ['5@grace', '7@new', '7@grace'], wait: '@same' })) + ask(X + 198, 444, 48, 38, { on: 5, off: '7@chances', wait: '@same' }) + part(k.mono(X + 212, 451, '…'), KP({ on: 7, wait: '@chances' }));
    s += t.ar('M424,422 H442', [454, 422], { on: 5, wait: '@same' }, NAVY) + t.ar('M667,422 H730', [742, 422], { on: 5, wait: L(5, '@same', 0) + 200 }, NAVY);
    s += t.txt(RX, 376, 'Its chances change too', { on: 5, off: '7@then', wait: '@three' }, B) + bar(422, '3', 27, '27%', { on: 5, off: '5@three', wait: L(5, '@same', 0) + 500 }, C.blue) + bar(474, '5', 29, '29%', { on: 5, off: '5@three', wait: L(5, '@same', 0) + 600 }, C.ochre) + bar(422, '3', 30, '30%', { on: 5, off: '7@then', now: ['5@likely'], wait: '@three' }, C.blue) + bar(474, '5', 28, '28%', { on: 5, off: '7@then', wait: '@three' }, C.ochre) + part(k.note(1184, 524, 'Example numbers', 'end'), KP({ on: 5, off: '7@then', wait: L(5, '@same', 0) + 500 }));
    // again and again
    var pg = ''; for (i = 0; i < 6; i++) pg += k.page(X + 24 + i * 50, 288, .84); s += part(pg, KP({ on: 6, now: ['6@many'], wait: '@again' })) + t.txt(X, 347, 'Again and again: very many texts', { on: 6, now: ['6@texts'], wait: '@many' });
    // the new line gets chances; the last ones are real
    s += t.txt(RX, 376, 'Chances for a new line', { on: 7, now: ['7@chances'], wait: '@chances' }, B) + [['3', 74, C.blue], ['5', 21, C.ochre], ['7', 3, C.green]].map(function (q, i) { var o = { on: 7, now: i ? [] : ['8@seventy'], wait: L(7, '@chances', 0) + 150 + i * 150 }; return bar(422 + i * 52, q[0], q[1], q[1] + '%', o, q[2]); }).join('');
    s += t.ltag('GRACE_DAYS = 3 was in no old program', X, 540, { on: 7, now: ['7@new'], wait: '@line' }) + part(k.note(1184, 582, 'Real chances of a small model', 'end'), KP({ on: 7, now: ['8@real'], wait: '@chances' })) + t.ltag('From the weights, not from a list', RX, 622, { on: 8, now: ['8@way'], wait: '@way' });
    return { s: s, dy: 0 };
  };
})();
