/* The small step that the viewer calculates by hand: steps 7, 8 and 10 (two names), steps 14 and 17 (two answers), step 15 (a test as the judge). All numbers: labs/w02/training_steps.py
   One colour for one thing: the old name (and the answer "yes") ochre, the new name (and "no, use trapezoid") teal, in all steps */
(function () {
  var k = KIT, S = k.S, t = k.work, n = k.nums, C = n.C, KP = t.KP, B = t.B, bold = t.bold, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, K = k.tokd, OLD = C.ochre, NEW = C.teal, UP = C.green, DOWN = C.navy, X = 96;
  // a table with two rows, always at the same place. cols: [title, x, w]
  function board(names, cols, o, y) {
    var T = n.table({ x: X, y: y || 232, w: 1088, rh: 62, head: 56, rows: names, cols: [{ t: o.first, x: 24, a: 'start' }].concat(cols.map(function (c) { return { t: c[0], x: c[1], w: c[2] }; })) });
    T.at = function (r, c, v, col, q) { return part('<rect class="hl" x="' + (T.X(c) - 6) + '" y="' + (T.Y(r) - 27) + '" width="' + (cols[c - 1][2] + 12) + '" height="54" rx="13"/>' + n.chip(T.X(c), T.Y(r), cols[c - 1][2], v, col, 42), KP(q)); };
    // a chance: its bar on a track of 100 percent, and the number
    T.chance = function (r, c, v, col, q) { var w = cols[c - 1][2] - 76; return part('<rect class="hl" x="' + (T.X(c) - 6) + '" y="' + (T.Y(r) - 27) + '" width="' + (cols[c - 1][2] + 12) + '" height="54" rx="13"/>' + n.bar(T.X(c), T.Y(r), w, v / 100, col, 30) + text(T.X(c) + w + 12, T.Y(r) + 8.2, v + '%', { s: bold }), KP(q)); };
    T.open = function (r, c, q) { return part('<rect class="own" x="' + T.X(c) + '" y="' + (T.Y(r) - 21) + '" width="' + cols[c - 1][2] + '" height="42" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(T.mid(c), T.Y(r) + 8.4, '?', { a: 'middle', s: bold }), KP(q)); };
    return T;
  }
  // the text of the example: one line of code, with a gap until the voice reads it. off = when the name comes (0 = it is there)
  function line(o, at) {
    var W = 620, sp = '\u00a0\u00a0?\u00a0\u00a0', src = function (q, z) { return t.src(X + 12, 182, W - 24, 1, 'energy = np.' + q + '(load_kw, dx=' + K.n('0.5') + ')', z); }, s = t.ide(X, 108, W, 104, 'One line in a text', { on: 0, now: o.win || [] });
    if (!at) return s + src(K.f('trapz'), { on: 0, now: o.now || [] });
    return s + src(sp, { on: 0, off: at[0] + '@' + at[1], now: o.now || [] }) + part('<rect class="own" x="' + (X + 219) + '" y="165" width="54" height="34" rx="7" fill="none" stroke="#C9D3E6" stroke-width="2" stroke-dasharray="6 5"/>', KP({ on: 0, off: at[0] + '@' + at[1] })) + src(K.f('trapz'), { on: at[0], now: [at[0] + '@' + at[1]], wait: '@' + at[1] });
  }
  var NM = ['trapz (old)', 'trapezoid (new)'], NOTE = function (o) { return part(k.note(1184, 640, 'Made-up example', 'end'), KP(o || { on: 0 })); };
  // one line of a calculation with its name
  function sum(x, y, name, w, items, o) { return part(text(x, y + 8.2, name, B), KP(o)) + n.eq(x + w, y, items); }

  // step 7: the first step, from fifty percent
  S[7] = function () {
    var T = board(NM, [['Score', 226, 84], ['Chance', 356, 220], ['The text says', 618, 110], ['Step', 780, 100], ['New score', 930, 120]], { first: 'Name' }), s = line({ now: ['2@place', '2@name'] }, [6, 'old#1']);
    s += t.card(740, 116, 444, ['Guess, compare, move the numbers', 'How large is this step?'], { on: 0, now: ['1@large', '1@step'] });
    s += t.block(X, 300, 330, 60, '1. Give a chance', k.COL.BLUE[0], k.COL.BLUE[1], { on: 1, off: 3, wait: '@calculate' }) + t.ar('M436,330 H462', [474, 330], { on: 1, off: 3, wait: '@calculate' }) + t.block(484, 300, 330, 60, '2. Compare with the text', k.COL.BLUE[0], k.COL.BLUE[1], { on: 1, off: 3, wait: '@one' }) + t.ar('M824,330 H846', [858, 330], { on: 1, off: 3, wait: '@one' }) + t.block(868, 300, 316, 60, '3. Move the scores', k.COL.BLUE[0], k.COL.BLUE[1], { on: 1, off: 3, wait: '@hand' });
    s += part(text(560, 470, 'The step:', { a: 'end', s: bold + ';font-size:26px' }) + '<rect class="own" x="580" y="438" width="130" height="50" rx="12" fill="#EAF1FD" stroke="#4680DB" stroke-width="2.4" stroke-dasharray="7 6"/>' + text(645, 473, '?', { a: 'middle', s: bold + ';font-size:28px' }), KP({ on: 1, off: 3, now: ['1@large'], wait: '@large' }));
    s += T.sheet({ on: 3, wait: 0 }) + T.head(0, { on: 3, wait: 0 }) + T.names(function (r) { return { on: 3, wait: r ? '@new' : '@old' }; }, [['3@old', '6@old', '7@score'], ['3@new', '8@new', '9@score']]);
    s += T.head(1, { on: 4, wait: '@score' }) + T.at(0, 1, 0, 0, { on: 4, now: ['4@zero', '5@scores'], wait: '@zero' }) + T.at(1, 1, 0, 0, { on: 4, now: ['4@zero', '5@scores'], wait: '@zero' });
    s += T.head(2, { on: 5, wait: '@chances' }) + T.chance(0, 2, 50, OLD, { on: 5, now: ['5@fifty', '7@fifty'], wait: '@fifty' }) + T.chance(1, 2, 50, NEW, { on: 5, now: ['5@fifty', '8@fifty'], wait: '@fifty' });
    s += T.head(3, { on: 6, wait: '@text' }) + T.at(0, 3, '100%', OLD, { on: 6, now: ['6@hundred'], wait: '@hundred' }) + T.at(1, 3, '0%', 0, { on: 8, now: ['8@zero'], wait: '@right' });
    s += T.head(4, { on: 7, wait: '@missing' }) + T.at(0, 4, '+0.5', UP, { on: 7, now: ['7@missing'], wait: '@missing' }) + T.at(1, 4, '−0.5', DOWN, { on: 8, now: ['8@much'], wait: '@much' });
    s += T.head(5, { on: 7, wait: '@score' }) + T.at(0, 5, '0.5', OLD, { on: 7, now: ['7@half#2'], wait: '@half#2' }) + T.at(1, 5, '−0.5', NEW, { on: 9, now: ['9@half'], wait: '@half' });
    var y = 466, z = 524;
    s += sum(X, y, 'Old name:', 144, [{ v: '100%', w: 84, c: OLD, o: { on: 7, now: ['7@missing'], wait: 0 } }, '−', { v: '50%', w: 84, c: OLD, o: { on: 7, now: ['7@fifty'], wait: '@fifty' } }, '=', { v: '50%', w: 90, big: 1, o: { on: 7, now: ['7@half'], wait: '@half' } }], { on: 7, wait: 0 }) + part(label(0, y, 'is missing: the score goes up by 0.5', null, { left: 640 }), { on: 7, now: ['7@up'], wait: '@up' });
    s += sum(X, z, 'New name:', 144, [{ v: '0%', w: 84, c: 0, o: { on: 8, now: ['8@zero'], wait: '@right' } }, '−', { v: '50%', w: 84, c: NEW, o: { on: 8, now: ['8@fifty'], wait: '@fifty' } }, '=', { v: '−50%', w: 90, big: 1, o: { on: 8, now: ['8@half'], wait: '@half' } }], { on: 8, wait: 0 }) + part(label(0, z, 'is too much: the score goes down by 0.5', null, { left: 640 }), { on: 8, now: ['8@much', '9@down'], wait: '@much' });
    s += part('<rect class="sheet" x="' + X + '" y="552" width="1088" height="58" rx="12"/>' + text(X + 24, 589, 'The step is as large as the error', B), KP({ on: 10, wait: 0 })) + part('<rect x="560" y="566" width="190" height="30" rx="7" fill="' + UP + '"/>' + text(766, 589, 'Error 50%'), KP({ on: 10, now: [], wait: '@error' })) + part('<rect x="930" y="566" width="19" height="30" rx="5" fill="' + UP + '"/>' + text(964, 589, 'Error 5%'), KP({ on: 10, now: [], wait: '@nearly' }));
    return { s: s + NOTE(), dy: 0 };
  };

  // step 8: from the scores to the chances, and the next step
  S[8] = function () {
    var T = board(NM, [['Score', 226, 84], ['Parts', 340, 80], ['Chance', 452, 180], ['Step', 660, 90], ['New score', 786, 100], ['New chance', 940, 100]], { first: 'Name' }), s = line({ now: ['8@text'] });
    s += T.sheet({ on: 0 }) + T.head(0, { on: 0 }) + T.names({ on: 0 }, [['1@old', '10@old'], ['1@new']]) + T.head(1, { on: 0 }) + T.at(0, 1, '0.5', OLD, { on: 0, now: ['1@point', '2@one', '10@scores'] }) + T.at(1, 1, '−0.5', NEW, { on: 0, now: ['1@minus', '2@one', '10@scores'] });
    // the rule of softmax
    s += part('<rect class="sheet" x="740" y="108" width="444" height="104" rx="12"/>' + text(764, 146, 'Softmax: scores → chances', B), KP({ on: 3, now: ['3@softmax'], wait: '@softmax' })) + t.txt(764, 188, '+1 point: about 2.7 times as likely', { on: 4, now: ['4@two'], wait: '@point' });
    s += part('<path d="M130,520 H630" stroke="#8793AC" stroke-width="2.6" stroke-linecap="round"/><path d="M180,510 v20 M380,510 v20 M580,510 v20" stroke="#8793AC" stroke-width="2.6"/>' + text(380, 556, '0', { a: 'middle', c: 'k' }) + text(96, 456, 'The two scores', { s: bold }), KP({ on: 0, off: 6 })) + part('<circle cx="580" cy="520" r="13" fill="' + OLD + '"/>' + text(580, 492, 'old: 0.5', { a: 'middle', s: bold }), KP({ on: 0, off: 6, now: ['1@old', '2@old'] })) + part('<circle cx="180" cy="520" r="13" fill="' + NEW + '"/>' + text(180, 492, 'new: −0.5', { a: 'middle', s: bold }), KP({ on: 0, off: 6, now: ['1@new'] }));
    s += part('<path d="M180,574 v12 H580 v-12" fill="none" stroke="#4680DB" stroke-width="3" stroke-linejoin="round"/>', KP({ on: 2, off: 6, wait: '@one' })) + part(label(380, 612, '1 point higher'), { on: 2, off: 6, now: ['2@one'], wait: '@one' });
    s += t.txt(700, 456, 'Parts', { on: 5, off: 6, wait: '@part' }, B) + part('<rect x="700" y="478" width="110" height="44" rx="8" fill="' + NEW + '"/>' + text(755, 508, '1', { a: 'middle', s: bold + ';fill:#fff' }) + text(826, 508, 'new'), KP({ on: 5, off: 6, now: ['5@one'], wait: '@one' })) + part('<rect x="700" y="540" width="297" height="44" rx="8" fill="' + OLD + '"/>' + text(848, 570, '2.7', { a: 'middle', s: bold + ';fill:#fff' }) + text(1012, 570, 'old'), KP({ on: 5, off: 6, now: ['5@two'], wait: '@two' }));
    s += T.head(2, { on: 5, wait: '@part' }) + T.at(1, 2, 1, NEW, { on: 5, now: ['5@one', '6@together'], wait: '@one' }) + T.at(0, 2, '2.7', OLD, { on: 5, now: ['5@two', '6@together'], wait: '@two' });
    s += T.head(3, { on: 7, wait: 0 }) + T.open(0, 3, { on: 7, off: '7@seventy', wait: 0 }) + T.chance(0, 3, 73, OLD, { on: 7, now: ['7@seventy'], wait: '@seventy' }) + T.chance(1, 3, 27, NEW, { on: 7, now: [], wait: L(7, '@seventy', 0) + 700 });
    s += T.head(4, { on: 8, wait: '@next' }) + T.open(0, 4, { on: 8, off: '9@twenty', now: ['8@larger'], wait: '@next' }) + T.at(0, 4, '+0.27', UP, { on: 9, now: ['9@twenty', '10@this'], wait: '@twenty' }) + T.at(1, 4, '−0.27', DOWN, { on: 10, now: ['10@this'], wait: '@both' });
    s += T.head(5, { on: 10, wait: '@move' }) + T.at(0, 5, '0.77', OLD, { on: 10, now: ['10@move'], wait: '@move' }) + T.at(1, 5, '−0.77', NEW, { on: 10, now: ['10@move'], wait: '@move' }) + T.head(6, { on: 10, wait: '@gives' }) + T.at(0, 6, '82%', OLD, { on: 10, now: ['10@eighty'], wait: '@eighty' }) + T.at(1, 6, '18%', NEW, { on: 10, now: [], wait: L(10, '@eighty', 0) + 600 });
    s += sum(X, 472, 'All parts:', 144, [{ v: '2.7', w: 74, c: OLD, o: { on: 6, now: ['6@together'], wait: '@together' } }, '+', { v: 1, w: 74, c: NEW, o: { on: 6, now: ['6@together'], wait: '@together' } }, '=', { v: '3.7', w: 80, big: 1, o: { on: 6, now: ['6@three'], wait: '@three' } }], { on: 6, wait: 0 });
    s += sum(X, 536, 'Old name:', 144, [{ v: '2.7', w: 74, c: OLD, o: { on: 7, now: ['7@two'], wait: '@two' } }, '÷', { v: '3.7', w: 74, c: NAVY, o: { on: 7, now: ['7@three'], wait: '@three' } }, '=', { v: '73%', w: 80, big: 1, o: { on: 7, now: ['7@seventy'], wait: '@seventy' } }], { on: 7, wait: 0 });
    // where the 27 percent of the new name come from
    var nw = { on: 7, off: 11, now: [], wait: L(7, '@seventy', 0) + 700 };
    s += sum(X, 600, 'New name:', 144, [{ v: 1, w: 74, c: NEW, o: nw }, '÷', { v: '3.7', w: 74, c: NAVY, o: nw }, '=', { v: '27%', w: 80, big: 1, o: nw }], nw);
    s += sum(660, 472, 'Missing:', 120, [{ v: '100%', w: 84, c: OLD, o: { on: 9, now: ['9@only'], wait: '@smaller' } }, '−', { v: '73%', w: 84, c: OLD, o: { on: 9, now: ['9@only'], wait: '@now' } }, '=', { v: '27%', w: 90, big: 1, o: { on: 9, now: ['9@twenty'], wait: '@twenty' } }], { on: 9, wait: 0 });
    s += part(label(0, 536, 'First step: 0.5', null, { left: 660 }), { on: 8, off: 10, now: ['8@larger'], wait: '@next' }) + part(label(0, 536, 'This step: 0.27, smaller', null, { left: 870 }), { on: 9, off: 10, now: ['9@smaller'], wait: '@only' });
    // where the 82 percent come from: 0.77 and -0.77 are 1.54 apart, and e to the power of 1.54 is about 4.7
    s += part(label(0, 536, '1.5 points higher: about 4.7 parts', null, { left: 660 }), { on: 10, off: 11, now: ['10@half'], wait: '@half' }) + sum(660, 600, 'Old name:', 120, [{ v: '4.7', w: 84, c: OLD, o: { on: 10, now: ['10@higher'], wait: '@higher' } }, '÷', { v: '5.7', w: 84, c: NAVY, o: { on: 10, now: ['10@higher'], wait: '@higher' } }, '=', { v: '82%', w: 90, big: 1, o: { on: 10, now: ['10@eighty'], wait: '@eighty' } }], { on: 10, off: 11, wait: '@higher' });
    // the real model
    s += part('<rect class="sheet" x="' + X + '" y="574" width="1088" height="66" rx="12"/>' + k.known('llm', X + 38, 607, 42) + text(X + 72, 615, 'A real model:', B), KP({ on: 11, wait: 0 })) + t.block(330, 584, 150, 46, 'Parameters', k.COL.BLUE[0], k.COL.BLUE[1], { on: 11, now: ['11@parameters', '12@it'], wait: '@parameters' }) + t.ar('M488,607 H512', [524, 607], { on: 11, wait: '@parameters' }) + t.block(534, 584, 100, 46, 'Scores', k.COL.BLUE[0], k.COL.BLUE[1], { on: 11, now: ['11@scores'], wait: '@scores' }) + t.txt(664, 615, 'Each parameter moves a little', { on: 11, off: 12, wait: '@each' }, B) + t.txt(664, 615, 'All move to make the right score higher', { on: 12, wait: '@right' }, B);
    return { s: s + NOTE({ on: 0, off: 10 }), dy: 0 };
  };

  // step 10: seven old names, one new name. One unit = 104 px, so the steps up and the step down have a true length
  S[10] = function () {
    var s = '', U = 104, i, bx = 346, row = function (y, name, f, o) { return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="1100" height="132" rx="16"/><rect class="sheet" x="' + X + '" y="' + y + '" width="1088" height="120" rx="12"/>' + text(X + 24, y + 44, name, B) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (c) { return '<rect x="' + (X + 24 + c * 16) + '" y="' + (y + 66) + '" width="13" height="26" rx="4" fill="' + (c < f ? OLD : '#E3E7EF') + '"/>'; }).join('') + text(328, y + 44, 'Up', { a: 'end' }) + text(328, y + 92, 'Down', { a: 'end' }), KP(o)); };
    s += t.txt(X, 134, 'Our example text', { on: 0 }, B);
    for (i = 0; i < 8; i++) s += part('<rect class="hl" x="' + (X + 206 + i * 90) + '" y="104" width="92" height="50" rx="12"/><rect x="' + (X + 212 + i * 90) + '" y="110" width="80" height="38" rx="8" fill="' + (i < 7 ? OLD : NEW) + '"/>' + text(X + 252 + i * 90, 137, i < 7 ? 'old' : 'new', { a: 'middle', s: bold + ';fill:#fff' }), KP({ on: 2, now: i < 7 ? ['2@seven', '11@seven'] : ['2@new', '9@new', '11@eight'], wait: i < 7 ? L(2, '@seven', 0) + i * 80 : '@new' }));
    s += t.txt(1044, 137, 'read again', { on: 3, wait: '@reads' }, { c: 'k' }) + part(label(640, 134, 'Why not 100%?'), { on: 0, off: '2@text', now: [1] });
    s += t.card(X, 176, 1088, ['The model had 87% for the old name in our test', 'Why does the chance stop before 100%?'], { on: 0, off: 4, now: ['1@stop'] }, OLD);
    var steps = function (y, w, on, wd, c, o, m) { var q = ''; for (var i = 0; i < m; i++) q += '<rect x="' + (bx + i * w + .8) + '" y="' + (y - 17) + '" width="' + (w - 1.6) + '" height="34" rx="' + (w > 30 ? 6 : 3) + '" fill="' + c + '"/>'; return part('<rect class="hl" x="' + (bx - 5) + '" y="' + (y - 22) + '" width="' + (w * m + 10) + '" height="44" rx="10"/>' + q, KP({ on: on, wait: wd, now: o })); };
    // the chance of the old name on one scale: our test, then the start of the example, then its end
    var G = 566, gx = function (p) { return X + 1088 * p / 100; }, gauge = function (p, name, o) { return part('<rect x="' + X + '" y="' + G + '" width="' + (1088 * p / 100) + '" height="40" rx="9" fill="' + OLD + '"/>' + text(X + 20, G + 28.4, name, { s: bold + ';fill:#fff' }), KP(o)); };
    s += t.txt(X, 546, 'Chance of the old name', { on: 0, off: '11@seven' }, B) + part('<rect x="' + X + '" y="' + G + '" width="1088" height="40" rx="9" fill="#E9EDF4"/>' + text(X, 636, '0%', { c: 'k' }) + text(1184, 636, '100%', { a: 'end', c: 'k' }), KP({ on: 0, off: 12 }));
    s += gauge(87, 'In our test: 87%', { on: 0, off: 4 }) + part('<path d="M' + gx(88) + ',556 v-8 H1184 v8" fill="none" stroke="#4680DB" stroke-width="3" stroke-linejoin="round"/>' + text(gx(94), 534, '?', { a: 'middle', s: bold + ';font-size:28px' }), KP({ on: 1, off: 4, now: ['1@stop'], wait: '@hundred' }));
    s += gauge(50, 'Start: 50%', { on: 4, off: 12, wait: '@fifty' }) + t.ar('M' + gx(51) + ',' + (G + 20) + ' H' + gx(60), [gx(60) + 12, G + 20], { on: 5, off: 7, wait: '@goes' }, GREEN) + gauge(87.5, 'It goes up to 7/8 = 87.5%', { on: 7, off: 12, now: ['7@seven'], wait: '@seven' }) + part('<path d="M' + gx(87.5) + ',' + (G - 9) + ' v58" stroke="' + DOWN + '" stroke-width="4" stroke-linecap="round"/>', KP({ on: 10, off: 12, wait: '@stays' }));
    s += k.model(330, 396, .8, 'm10', { on: 3, off: 4, now: ['3@model'], wait: '@model' }) + t.card(450, 346, 420, ['It reads this text', 'again and again'], { on: 3, off: 4, now: ['3@again'], wait: '@reads' });
    // 50 percent
    var y = 176, E = 740;
    s += row(y, 'Chance: 50%', 4, { on: 4, wait: 0 }) + steps(y + 36, U / 2, 4, '@seven', UP, ['4@seven'], 7) + steps(y + 86, U / 2, 4, '@down', DOWN, ['4@down'], 1);
    s += n.eq(E, y + 36, [{ v: 7, w: 44, c: OLD, o: { on: 4, now: ['4@seven'], wait: '@seven' } }, '×', { v: '½', w: 60, c: UP, o: { on: 4, now: ['4@half'], wait: '@half' } }, '=', { v: '3 ½', w: 70, big: 1, o: { on: 4, now: ['5@up'], wait: L(4, '@half', 0) + 300 } }]);
    s += n.eq(E, y + 86, [{ v: 1, w: 44, c: NEW, o: { on: 4, now: ['4@one'], wait: '@one' } }, '×', { v: '½', w: 60, c: DOWN, o: { on: 4, now: ['4@half'], wait: '@half' } }, '=', { v: '½', w: 70, big: 1, o: { on: 4, wait: L(4, '@half', 0) + 300 } }]);
    s += part(label(0, y + 61, 'It goes up', null, { left: 1032 }), { on: 5, now: ['5@up'], wait: '@goes' });
    // the chance grows
    s += part(label(0, 326, 'The chance grows', null, { left: X }), { on: 6, now: ['6@chance'], wait: '@chance' }) + part(label(0, 326, 'Steps up: smaller', null, { left: 420 }), { on: 6, now: ['6@smaller'], wait: '@smaller' }) + part(label(0, 326, 'Step down: larger', null, { left: 720 }), { on: 6, now: ['6@larger'], wait: '@larger' });
    // seven eighths
    y = 356;
    s += row(y, 'Chance: 7/8', 7, { on: 7, wait: '@chance' }) + part('<rect class="own" x="' + (X + 24 + 7 * 16 - 4) + '" y="' + (y + 60) + '" width="21" height="38" rx="7" fill="none" stroke="' + UP + '" stroke-width="3.4"/>', KP({ on: 7, now: ['7@missing'], wait: '@one' })) + part(label(0, y + 36, 'Missing: 1/8', null, { left: bx }), { on: 7, off: 8, now: ['7@missing'], wait: '@one' });
    s += steps(y + 36, U / 8, 8, '@each', UP, ['8@seven'], 7) + steps(y + 86, U * 7 / 8, 9, '@seven', DOWN, ['9@much', '10@down'], 1);
    s += n.eq(E, y + 36, [{ v: 7, w: 44, c: OLD, o: { on: 8, now: ['8@seven'], wait: '@seven' } }, '×', { v: '1/8', w: 60, c: UP, o: { on: 8, now: ['8@one'], wait: '@one' } }, '=', { v: '7/8', w: 70, big: 1, o: { on: 8, now: ['8@seven#2', '10@equal'], wait: '@seven#2' } }]);
    s += n.eq(E, y + 86, [{ v: 1, w: 44, c: NEW, o: { on: 9, now: ['9@one'], wait: '@one' } }, '×', { v: '7/8', w: 60, c: DOWN, o: { on: 9, now: ['9@seven'], wait: '@seven' } }, '=', { v: '7/8', w: 70, big: 1, o: { on: 10, now: ['10@seven', '10@equal'], wait: '@seven' } }]);
    s += part(label(0, y + 61, 'It stays', null, { left: 1032 }), { on: 10, now: ['10@stays'], wait: '@stays' });
    s += part('<path d="M' + (bx + 7 * U / 8) + ',' + (y + 12) + ' V' + (y + 110) + '" stroke="#4680DB" stroke-width="3" stroke-dasharray="6 5"/>', KP({ on: 10, wait: '@equal' })) + part(label(0, y + 61, 'Equal', null, { left: 450 }), { on: 10, now: ['10@equal'], wait: '@equal' });
    // what it learned
    s += part(label(0, 506, '7 of 8 = the share of the old name in the text', null, { left: X }), { on: 11, now: ['11@share'], wait: '@seven' });
    s += part('<rect class="sheet" x="' + X + '" y="536" width="1088" height="104" rx="12"/>', KP({ on: 12, wait: 0 })) + t.txt(X + 24, 576, 'The model learns:', { on: 12, wait: 0 }, B) + part(label(0, 568, 'How often a name comes', null, { left: 330 }), { on: 12, now: ['12@often'], wait: '@often' }) + part(label(0, 568, 'Not which name is right today', null, { left: 690 }), { on: 12, now: ['12@not'], wait: '@not' });
    s += t.txt(X + 24, 620, '7 and 1: made up.  The real share in the texts of the small model: not known', { on: 13, wait: '@made' }, { c: 'k' });
    return { s: s, dy: 0 };
  };

  var TWO = ['Yes, you are right.', 'No. Use trapezoid.'];
  // step 14: two answers, a person chooses, the same step
  S[14] = function () {
    var T = board(['Yes, it has trapz.', TWO[1]], [['Chance', 262, 200], ['Chosen', 510, 84], ['Step', 650, 100], ['New chance', 800, 200]], { first: 'Answer' }, 250), s = '', MX = 200;
    // sentences 1 to 3: the picture of the idea
    s += t.block(X, 112, 530, 66, 'Write the one best answer', k.COL.RED[0], k.COL.RED[1], { on: 0, off: 4, now: ['1@nobody'] }) + t.txt(X + 24, 214, 'Often, nobody can', { on: 1, off: 4, wait: '@nobody' }, t.BAD) + t.block(654, 112, 530, 66, 'Choose between two answers', k.COL.OK[0], k.COL.OK[1], { on: 1, off: 4, now: ['1@choose'], wait: '@choose' }) + t.txt(678, 214, 'Easier', { on: 1, off: 4, wait: '@easier' }, t.G);
    s += k.model(MX, 390, 1, 'm14', { on: 2, off: 4, now: ['2@model'], wait: 0 }) + [0, 1].map(function (i) { return t.ar('M288,' + (370 + i * 40) + ' C340,' + (370 + i * 40) + ' 350,' + (330 + i * 120) + ' 398,' + (330 + i * 120), [410, 330 + i * 120], { on: 3, off: 4, wait: L(3, '@two', 0) + i * 200 }) + t.block(424, 300 + i * 120, 320, 60, 'Answer ' + (i + 1), '#fff', '#AEB8CB', { on: 3, off: 4, now: i ? ['3@two', '3@better'] : ['3@two'], wait: L(3, '@two', 0) + i * 200 }, 'answer'); }).join('');
    s += t.ar('M754,390 H856', [868, 390], { on: 3, off: 4, wait: '@people' }) + t.who('Victor', 960, 420, 1.5, { on: 3, off: 4, now: ['3@people'], wait: '@people' }, {}, 'A person') + part(k.tick(724, 450), KP({ on: 3, off: 4, wait: '@choose' })) + part(label(0, 560, 'A reward for its own answer', null, { left: X }), { on: 2, off: 4, now: ['2@rewards'], wait: '@rewards' });
    // the example
    s += part('<rect class="hl" x="' + (X - 6) + '" y="106" width="640" height="108" rx="15"/><rect class="sheet" x="' + X + '" y="112" width="628" height="96" rx="12"/>' + k.known('question', X + 42, 160, 44) + text(X + 82, 168, 'Does NumPy 2.5 have trapz?', B), KP({ on: 4, now: ['4@question'], wait: 0 })) + k.model(860, 160, .5, 'm14b', { on: 4, wait: '@example' }, 0) + t.ar('M736,160 H796', [808, 160], { on: 4, wait: '@example' }) + t.txt(918, 168, 'writes two answers', { on: 4, wait: '@example' });
    s += T.sheet({ on: 5, wait: 0 }) + T.head(0, { on: 5, wait: 0 }) + T.names(function (r) { return { on: 5, wait: r ? '@no' : '@yes' }; }, [['5@yes'], ['5@no', '7@second', '8@better']]);
    s += t.who('Victor', 240, 560, 1.05, { on: 5, off: 8, now: ['7@people'], wait: 0 }, {}, 'A person') + t.card(420, 506, 420, ['Reads both answers', 'Which one is better?'], { on: 5, off: 8, now: ['7@choose'], wait: 0 });
    s += T.head(1, { on: 6, wait: '@chance' }) + [0, 1].map(function (r) { return T.chance(r, 1, 50, r ? NEW : OLD, { on: 6, now: ['6@fifty'], wait: '@fifty' }); }).join('');
    s += T.head(2, { on: 7, wait: '@choose' }) + part(k.tick(T.mid(2), T.Y(1)), KP({ on: 7, wait: '@second' })) + T.head(3, { on: 7, wait: '@score' }) + T.at(1, 3, '+0.5', UP, { on: 7, now: ['7@half'], wait: '@half' }) + T.at(0, 3, '−0.5', DOWN, { on: 7, now: ['7@down'], wait: '@down' });
    s += T.head(4, { on: 8, wait: 0 }) + T.open(1, 4, { on: 8, off: '8@seventy', wait: 0 }) + T.chance(1, 4, 73, NEW, { on: 8, now: ['8@seventy', '9@likely'], wait: '@seventy' }) + T.chance(0, 4, 27, OLD, { on: 8, now: [], wait: L(8, '@seventy', 0) + 500 });
    s += t.card(X, 478, 530, ['The same step as before', '0.5 against −0.5 gives 73%'], { on: 8, now: ['8@step'], wait: '@know' }) + t.card(654, 478, 530, ['The chosen answer', 'gets more likely'], { on: 9, now: ['9@chosen'], wait: '@chosen' }, '#7FA487') + t.tag('Preference tuning', 640, 614, { on: 9, now: ['9@preference'], wait: '@preference' });
    return { s: s + NOTE({ on: 5, wait: 0 }), dy: 0 };
  };

  // step 15: a test is the judge; then the stages and their judges
  S[15] = function () {
    var s = '', MX = 178, CX = 330, CW = 486, Y = [112, 268], J = [['Pre-training', 'The text', 'document', '@text'], ['Fine-tuning, preferences', 'A person', 'approval', '@person'], ['Reinforcement learning', 'A test', 'test', '@test']];
    s += k.model(MX, 230, .95, 'm15', { on: 0, now: ['1@model'] });
    s += t.card(870, 112, 314, ['The judge:', 'a program'], { on: 0, off: 3, now: ['1@program', '1@tests'] });
    [['trapz', '@two', 'old'], ['trapezoid', '@two', 'new']].forEach(function (q, i) { var y = Y[i], a = L(2, '@writes', 0) + i * 700; s += t.ar('M262,' + (215 + i * 34) + ' C300,' + (215 + i * 34) + ' 286,' + (y + 66) + ' 306,' + (y + 66), [318, y + 66], { on: 2, wait: a }) + t.ide(CX, y, CW, 128, 'energy.py', { on: 2, now: [i ? '4@new' : '3@old'], wait: a }) + t.src(CX + 12, y + 86, CW - 24, 1, 'np.' + K.f(q[0]) + '(load_kw, dx=' + K.n('0.5') + ')', { on: 2, now: [i ? '4@new' : '3@old'], wait: a }); });
    s += t.ar('M826,176 H858', [870, 176], { on: 3, wait: '@stops' }) + t.block(882, 122, 302, 50, 'It stops', k.COL.RED[0], k.COL.RED[1], { on: 3, wait: '@stops' }, 'test') + t.txt(890, 218, 'No reward', { on: 3, wait: '@no' }, t.BAD);
    s += t.ar('M826,332 H858', [870, 332], { on: 4, wait: '@passes' }) + t.block(882, 278, 302, 50, '1 passed', k.COL.OK[0], k.COL.OK[1], { on: 4, wait: '@passes' }, 'test') + t.txt(890, 374, 'A reward', { on: 5, off: '6@likely', wait: '@reward' }, t.G);
    s += t.ar('M936,390 C936,430 700,424 420,424 C250,424 178,420 178,376', [178, 364], { on: 5, wait: '@gets' }, GREEN, { a: -90 }) + part(label(560, 424, 'Reinforcement learning'), { on: 5, now: ['5@reinforcement'], wait: '@reinforcement' });
    s += t.txt(890, 374, 'A reward: more likely', { on: 6, wait: '@likely' }, t.G) + t.txt(1184, 434, 'No person chooses', { on: 6, off: 7, wait: '@person' }, { a: 'end' });
    s += t.block(330, 200, 220, 64, 'Writes code', k.COL.BLUE[0], k.COL.BLUE[1], { on: 1, off: 2, now: ['1@writes'], wait: '@writes' }, 'code') + t.ar('M560,232 H596', [608, 232], { on: 1, off: 2, wait: '@tests' }) + t.block(618, 200, 220, 64, 'The tests run', k.COL.BLUE[0], k.COL.BLUE[1], { on: 1, off: 2, now: ['1@tests'], wait: '@tests' }, 'test');
    s += part('<rect class="sheet" x="' + X + '" y="470" width="1088" height="160" rx="12"/>' + text(X + 24, 506, 'The chance of each line', B) + k.note(1160, 506, 'Made-up example', 'end') + text(X + 24, 554, 'trapz') + text(X + 24, 602, 'trapezoid'), KP({ on: 2, off: 7, wait: '@line' })) + [0, 1].map(function (i) { var y = 546 + i * 48; return part(n.bar(260, y, 760, .5, i ? NEW : OLD, 30), KP({ on: 2, off: '6@likely', wait: '@line' })) + part(n.bar(260, y, 760, i ? .73 : .27, i ? NEW : OLD, 30), KP({ on: 6, off: 7, wait: '@likely' })); }).join('') + t.txt(1044, 602, 'more likely', { on: 6, off: 7, wait: '@likely' }, t.G);
    // the stages
    s += J.map(function (q, i) { var x = X + i * 372; return part('<rect class="hl" x="' + (x - 6) + '" y="484" width="356" height="110" rx="15"/><rect class="sheet" x="' + x + '" y="490" width="344" height="98" rx="12"/>' + text(x + 24, 528, q[0], B), KP({ on: 7, now: i ? ['7@post'] : ['7@first'], wait: i ? L(7, '@stages', 0) + i * 200 : 0 })) + t.txt(x + 24, 566, 'Judge:', { on: 7, wait: i ? L(7, '@stages', 0) + i * 200 : 0 }, { c: 'k' }) + t.txt(x + 118, 566, '?', { on: 7, off: '9' + q[3], wait: i ? L(7, '@stages', 0) + i * 200 : 0 }, B) + part(k.known(q[2], x + 126, 558, 34) + text(x + 154, 566, q[1], B), KP({ on: 9, now: ['9' + q[3]], wait: q[3] })); }).join('');
    s += part('<path d="M468,476 v-12 H1184 v12" fill="none" stroke="#8793AC" stroke-width="2.4" stroke-linejoin="round"/>', KP({ on: 7, wait: '@called' })) + part(label(826, 462, 'Post-training'), { on: 7, now: ['7@post'], wait: '@post' });
    s += part(label(640, 622, 'In each stage: compare, then move the numbers a little'), { on: 8, now: ['8@compare'], wait: '@same' });
    return { s: s, dy: 0 };
  };

  // step 17: the table of step 14 again, and now people like the yes
  S[17] = function () {
    var T = board(TWO, [['Chance', 262, 200], ['Chosen', 496, 84], ['Step', 612, 92], ['New chance', 748, 180], ['After two', 966, 96]], { first: 'Answer' }, 250), s = '';
    s += part('<rect class="sheet" x="' + X + '" y="112" width="500" height="96" rx="12"/>' + k.known('question', X + 42, 160, 44) + text(X + 82, 168, 'Is trapz the right name?', B), KP({ on: 0 })) + k.duo(620, 113, 564, 'People like the friendly answer', 'The yes', { on: 2, now: ['2@people'], wait: '@people' }, OLD);
    s += T.sheet({ on: 0 }) + T.head(0, { on: 0 }) + T.names({ on: 0 }, [['1@yes', '2@yes', '5@yes', '6@yes'], []]) + T.head(1, { on: 0 }) + T.chance(0, 1, 50, OLD, { on: 0, now: ['1@fifty'] }) + T.chance(1, 1, 50, NEW, { on: 0, now: ['1@fifty'] });
    s += T.head(2, { on: 2, wait: 0 }) + part(k.tick(T.mid(2), T.Y(0)), KP({ on: 2, wait: '@friendly' }));
    s += T.head(3, { on: 4, wait: '@program' }) + T.head(4, { on: 4, wait: '@program' }) + T.open(0, 3, { on: 4, off: '5@half', wait: '@program' }) + T.open(0, 4, { on: 4, off: '5@seventy', wait: '@program' });
    s += T.at(0, 3, '+0.5', UP, { on: 5, now: ['5@half'], wait: '@half' }) + T.at(1, 3, '−0.5', DOWN, { on: 5, now: [], wait: L(5, '@half', 0) + 400 }) + T.chance(0, 4, 73, OLD, { on: 5, now: ['5@seventy'], wait: '@seventy' }) + T.chance(1, 4, 27, NEW, { on: 5, now: [], wait: L(5, '@seventy', 0) + 400 });
    s += T.head(5, { on: 6, wait: '@time' }) + T.at(0, 5, '82%', OLD, { on: 6, now: ['6@eighty'], wait: '@eighty' }) + T.at(1, 5, '18%', NEW, { on: 6, now: [], wait: L(6, '@eighty', 0) + 400 });
    s += t.card(X, 478, 530, ['Nobody looks into the docs', 'So nobody sees that the yes is wrong'], { on: 3, now: ['3@docs'], wait: '@docs' }, BAD);
    s += part('<rect class="hl" x="648" y="472" width="542" height="106" rx="15"/><rect class="own" x="654" y="478" width="530" height="94" rx="12" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="7 6"/>' + text(680, 533, 'Is this true?', B), KP({ on: 7, now: ['7@true'], wait: '@place' })) + part(label(0, 525, 'No place for it', null, { right: 1160 }), { on: 7, wait: '@question' });
    s += t.tag('The step has only the choice', 270, 606, { on: 8, now: ['8@only'], wait: '@only' }) + t.tag('A model becomes what its judges choose', 730, 606, { on: 8, now: ['8@becomes'], wait: '@becomes' });
    return { s: s + NOTE(), dy: 0 };
  };
})();
