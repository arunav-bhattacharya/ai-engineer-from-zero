/* Step 9: single lines become a tree (labs/w10/trace_tree.py). At the left always the list in the order of time; at the right the lines of trace 41, one row for each line, and under them three bars: what is open at which time.
   Colours: blue = trace 41, violet = trace 52, teal = the number of a line, ochre = the number of its parent */
(function () {
  var k = KIT, S = k.S, t = k.p1, w = k.work, d = k.dw, n = k.nums, C = n.C, L = d.L, B = d.B, KP = w.KP, part = k.part, text = k.text, label = k.label, MB = { a: 'middle', s: B.s };
  // trace, name, the word at which the line comes
  var R = [[41, 'answer'], [52, 'answer'], [41, 'write the question again'], [52, 'write the question again'], [52, 'search'], [41, 'search'], [41, 'write the reply'], [52, 'write the reply']];

  S[9] = function () {
    var s = '', X = 96, W = 440, Y = function (i) { return 194 + i * 50; }, X2 = 576, W2 = 608, Y2 = function (i) { return 194 + i * 50; }, NM = X2 + 28, CO = 980, CP = 1112;
    s += d.sheet(X, 108, W, 480, { on: 0, now: ['2@list'] }) + d.rule(X + 20, 162, W - 40, { on: 0 }) + d.tx(X + 24, 137, 'All lines, in the order of time', { on: 0, now: [] }, B);
    s += d.hl(X + 10, Y(0), W - 20, 46, ['4@forty']) + d.hl(X + 10, Y(2), W - 20, 46, ['4@forty']) + d.hl(X + 10, Y(5), W - 20, 46, ['4@forty']) + d.hl(X + 10, Y(6), W - 20, 46, ['4@forty']);
    R.forEach(function (q, i) {
      var c = q[0] === 41 ? C.blue : C.violet, wt = i < 2 ? 0 : i < 4 ? L(1, '@ask') + (i - 2) * 200 : i < 6 ? L(1, '@searches') + (i - 4) * 260 : L(1, '@replies') + (i - 6) * 260, sec = { 4: '2@search', 5: '2@search#2', 6: '2@reply', 7: '2@reply#2' }[i], first = i < 2;
      s += part('<rect class="hl" x="' + (X + 106) + '" y="' + (Y(i) - 22) + '" width="' + (W - 118) + '" height="44" rx="9"/>' + text(X + 118, Y(i) + 8.2, q[1]), KP({ on: 1, now: sec ? [sec] : [], wait: wt }));
      s += d.at(X + 58, Y(i), q[0], c, { on: first ? 3 : 4, now: first ? ['3@' + (i ? 'fifty' : 'forty')] : [], wait: first ? (i ? '@fifty' : '@forty') : L(4, '@keeps') + (i - 2) * 130 }, 68, 38);
    });
    // the two customers, and the open question
    s += [['cu7', 700, 1, 'What is the late fee?', '@two'], ['cu1', 1010, 2, 'When will it post?', '@customers']].map(function (q, i) { return w.who(q[0], q[1], 300, 1.5, { on: 0, off: 4, now: ['1@' + (i ? 'customers' : 'two')] }, {}, 'Customer ' + q[2]) + part(label(q[1], 142, q[3]), { on: 1, off: 4, now: ['1@ask'], wait: q[4] }); }).join('');
    s += d.ring(X + 58, Y(4), { on: 2, off: '4@keeps', wait: '@whose' }, 80, 46) + part(text(X + 58, Y(4) + 8.2, '?', MB), KP({ on: 2, off: '4@keeps', now: [], wait: '@whose' })) + part(label(0, 420, 'Whose search is this?', null, { left: 620 }), { on: 2, off: 4, now: ['2@whose', '3@nobody'], wait: '@whose' }) + w.ar('M612,420 C580,420 582,394 548,394', [534, 394], { on: 2, off: 4, wait: '@whose' }, 0, { a: 180 });
    s += part(label(0, 492, 'One question, one id', null, { left: 620 }), { on: 3, off: 4, now: ['3@id'], wait: '@id' }) + part(label(0, 554, 'Trace 41', null, { left: 620 }), { on: 3, off: 4, wait: '@forty' }) + part(label(0, 554, 'Trace 52', null, { left: 770 }), { on: 3, off: 4, wait: '@fifty' });
    // trace 41: name, own number, number of the parent
    s += d.sheet(X2, 108, W2, 320, { on: 4, now: ['4@one'], wait: '@forty' }) + d.rule(X2 + 20, 162, W2 - 40, { on: 4, wait: '@forty' }) + d.tx(NM, 137, 'Trace 41', { on: 4, now: ['4@trace'], wait: '@forty' }, B) + d.tx(CO, 137, 'Number', { on: 5, now: ['5@number'], wait: '@number' }, MB) + d.tx(CP, 137, 'Parent', { on: 6, now: ['6@parent'], wait: '@parent' }, MB);
    // rows: name, own number, parent, the word of the parent, its steps to the right
    var T = [['answer', 1], ['write the question again', 2], ['search', 3], ['write the reply', 4], ['read a file', 5]], IN = 46;
    T.forEach(function (q, i) {
      var y = Y2(i), nw = i === 4, on = nw ? 9 : 4, wt = nw ? '@function' : L(4, '@forty') + 250 + i * 160, id = 'tr9' + i, first = i === 0;
      s += part('<g id="' + id + '">' + '<rect class="hl" x="' + (NM - 12) + '" y="' + (y - 22) + '" width="' + (k.tw2(q[0], 24, 650) + 26) + '" height="44" rx="9"/>' + text(NM, y + 8.2, q[0], B) + '</g>', KP({ on: on, now: [['7@answer'], [], ['8@search', '10@search'], [], ['9@function', '9@line']][i], wait: wt }));
      s += part('<g id="' + id + 'n">' + '<rect class="hl" x="' + (CO - 36) + '" y="' + (y - 25) + '" width="72" height="50" rx="13"/>' + n.chip(CO - 30, y, 60, q[1], C.teal, 38) + '</g>', KP({ on: nw ? 9 : 5, now: [['7@one', '8@one'], [], ['8@three', '10@three'], [], []][i], wait: nw ? '@function' : L(5, '@number') + i * 140 }));
    });
    var ask = function (y, o) { return d.ask(CP, y, o, 60, 38); }, par = function (y, v, o, c) { return d.at(CP, y, v, c === undefined ? C.ochre : c, o, 60, 38); };
    [0, 1, 2, 3].forEach(function (i) { s += ask(Y2(i), { on: 6, off: i === 0 ? '7@no' : i === 2 ? '8@one' : '8@draws', now: i ? [] : [], wait: L(6, '@parent') + i * 120 }); });
    s += part('<rect class="hl" x="' + (CP - 50) + '" y="' + (Y2(0) - 22) + '" width="100" height="44" rx="10"/>' + text(CP, Y2(0) + 8.2, 'none', { a: 'middle', c: 'k' }), KP({ on: 7, now: ['7@no'], wait: '@no' }));
    s += par(Y2(1), 1, { on: 8, now: [], wait: '@draws' }) + par(Y2(2), 1, { on: 8, now: ['8@one'], wait: '@one' }) + part('<g id="tr93p">' + n.chip(CP - 30, Y2(3), 60, 1, C.ochre, 38) + '</g>', KP({ on: 8, now: [], wait: '@draws' }));
    s += part('<g id="tr94q"><rect class="own" x="' + (CP - 29) + '" y="' + (Y2(4) - 18) + '" width="58" height="36" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(CP, Y2(4) + 8.2, '?', MB) + '</g>', KP({ on: 9, off: '10@three', now: ['9@parent'], wait: '@parent' })) + part('<g id="tr94p"><rect class="hl" x="' + (CP - 36) + '" y="' + (Y2(4) - 25) + '" width="72" height="50" rx="13"/>' + n.chip(CP - 30, Y2(4), 60, 3, C.ochre, 38) + '</g>', KP({ on: 10, now: ['10@three'], wait: '@three' }));
    // the elbows: they come when the names stand at the right
    var el = function (x, y0, y1, o) { return part(t.elbow(x, y0, y1, 22), KP(o)); };
    s += el(NM + 12, Y2(0) + 22, Y2(2), { on: 8, now: [], wait: L(8, '@under') }) + el(NM + 12, Y2(0) + 22, Y2(1), { on: 8, now: [], wait: L(8, '@under') }) + el(NM + 12, Y2(2), Y2(3), { on: 8, off: '10@how', now: [], wait: L(8, '@under') }) + el(NM + 12, Y2(2), Y2(4), { on: 10, now: [], wait: L(10, '@how') + 700 }) + el(NM + 12 + IN, Y2(2) + 22, Y2(3), { on: 10, now: [], wait: L(10, '@how') + 700 });
    // what is open when: three bars
    s += d.tx(X2, 462, 'What is open', { on: 6, now: [], wait: '@open' }, { c: 'k' }) + w.ar('M730,462 H1160', [1174, 462], { on: 6, wait: '@open' }, '#8793AC') + d.bar(X2, 504, W2, 38, C.navy, 'answer', { on: 6, now: ['6@open', '8@line#2'], wait: '@open' }) + d.bar(830, 548, 210, 38, C.blue, 'search', { on: 6, now: ['6@started', '10@open'], wait: '@started' }) + d.bar(860, 592, 150, 38, '#8DA3C4', 'read a file', { on: 9, now: ['9@function'], wait: '@function' });
    s += part('<path class="own" d="M830,484 V578" stroke="#4680DB" stroke-width="2.5" stroke-dasharray="5 5"/>', KP({ on: 6, off: 9, now: [], wait: '@started' })) + part('<path class="own" d="M860,528 V612" stroke="#4680DB" stroke-width="2.5" stroke-dasharray="5 5"/>', KP({ on: 9, now: [], wait: '@function' }));
    s += w.note(X, 632, 'An example with two customers. A real id is longer', { on: 3, wait: '@forty' });
    // the way of the names: at 8 to the right under the answer; at 10 the new line goes under the search, and the reply gives it the place
    var go = {}, E = 'cubic-bezier(.4,0,.3,1)', P = function (i, b) { return i === 0 ? [0, 0] : i === 4 ? (b >= 10 ? [2 * IN, -50] : [0, 0]) : i === 3 ? [b >= 8 ? IN : 0, b >= 10 ? 50 : 0] : [b >= 8 ? IN : 0, 0]; };
    var way = function (id, mv, a, b, at, ms) { k.fly(id, mv, [[0, a, 1], [at, a, 1, E], [at + ms, b, 1]]); };
    // the new line goes out, the reply makes the place free, and the new line comes in there: no text crosses another one
    var jump = function (id, mv, a, b, at) { k.fly(id, mv, [[0, a, 1], [at, a, 1, E], [at + 180, a, 0], [at + 190, b, 0], [at + 520, b, 0, E], [at + 800, b, 1]]); };
    for (var b = 0; b <= 10; b++) (function (b) { go[b] = function (mv) {
      for (var i = 0; i < 5; i++) { var a = P(i, b - 1), z = P(i, b), at = b === 8 ? L(8, '@under') - 250 : b === 10 ? L(10, '@how') : 0; if (i === 4 && b === 10) { jump('tr94', mv, a, z, at); jump('tr94n', mv, [0, a[1]], [0, z[1]], at); jump('tr94p', mv, [0, a[1]], [0, z[1]], at); k.fly('tr94q', false, [[0, [0, 0], 1]]); continue; } if (b === 10) at += 100; way('tr9' + i, mv, a, z, at, 600); way('tr9' + i + 'n', mv, [0, a[1]], [0, z[1]], at, 600); if (i === 3) way('tr93p', mv, [0, a[1]], [0, z[1]], at, 600); if (i === 4) { way('tr94p', mv, [0, a[1]], [0, z[1]], at, 600); k.fly('tr94q', false, [[0, [0, 0], 1]]); } }
    }; })(b);
    return { s: s, dy: 0, go: go };
  };
})();
