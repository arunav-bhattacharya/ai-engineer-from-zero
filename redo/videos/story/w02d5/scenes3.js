/* Steps 6 to 10: a word as three numbers, equal shares, the match of two lists, the second try, query and key */
(function () {
  var k = KIT, S = k.S, t = k.t5, a = k.at5, h = k.work, d = k.dn, KP = h.KP, part = k.part, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, B = t.B, bold = 'font-weight:650', Y = a.Y, eas = 'cubic-bezier(.4,0,.3,1)', C = a.COL;
  // a panel with the three questions about one word
  function asks(word, vals, n, off, w) { var x = 780, y = 226; return h.paper(x, y, 404, 226, 'Questions about “' + word + '”', NAVY, { on: n, off: off, wait: 0 }) + a.KIND.map(function (q, c) { var yy = y + 94 + c * 47, v = vals[c]; return part(text(x + 26, yy + 8.2, 'Is it ' + ['a thing', 'an action', 'a small word'][c] + '?'), KP({ on: n, off: off, wait: 60 + c * 60 })) + part(text(x + 300, yy + 8.2, v ? 'yes' : 'no', { a: 'end', s: v ? bold : '' }) + a.chip(x + 322, yy, 56, v, C[c], 34), KP({ on: n, off: off, wait: w[c] })); }).join(''); }

  // step 6: three questions about each word
  S[6] = function () {
    var s = '', g = L(6, '@zero', 0);
    s += a.sheet({ on: 0 }, [['4@card'], ['6@was'], ['5@declined'], ['6@because'], ['6@it']]);
    s += a.WORDS.map(function (_, r) { return part('<g transform="translate(258 ' + (Y(r) + 1) + ') scale(.72)">' + t.strip(0, 0, 580, 2 + r * 3) + '</g>', KP({ on: 1, off: '2@ask', wait: L(1, '@numbers', 0) + r * 90 })); }).join('');
    s += a.head(0, { on: 2, wait: '@thing' }) + a.head(1, { on: 2, wait: '@action' }) + a.head(2, { on: 2, wait: '@small' });
    s += part(a.chip(790, 158, 74, 1, '#5E9698', 44) + text(884, 166, '= yes', B), KP({ on: 3, wait: '@one' })) + part(a.chip(1010, 158, 74, 0, '', 44) + text(1104, 166, '= no', B), KP({ on: 3, wait: '@zero' }));
    [[0, 4, 'card', ['@one', '@zero', '@zero#2'], 5], [2, 5, 'declined', ['@zero', '@one', '@zero#2'], 6]].forEach(function (q) { s += asks(q[2], a.OWN[q[0]], q[1], q[4], q[3]) + q[3].map(function (w, c) { return a.cell(q[0], c, { on: q[1], wait: w }); }).join(''); });
    s += asks('was', a.OWN[1], 6, 7, ['@zero', '@zero#2', '@one']) + [1, 3, 4].map(function (r, i) { return ['@zero', '@zero#2', '@one'].map(function (w, c) { return a.cell(r, c, { on: 6, wait: L(6, w, 0) + i * 90 }); }).join(''); }).join('');
    s += h.note(96, 494, 'A small example with made-up numbers', { on: 3, off: 7, wait: 0 });
    s += h.txt(96, 528, 'A real model', { on: 7, wait: '@real' }, B) + part(t.strip(260, 520, 916, 5), KP({ on: 7, wait: '@thousands' })) + h.ltag('Thousands of numbers', 96, 598, { on: 7, now: ['7@thousands'], wait: '@thousands' }) + h.ltag('Used in the same way', 404, 598, { on: 8, now: ['8@same'], wait: '@same' });
    return { s: s };
  };

  // step 7: equal shares, and two columns calculated
  S[7] = function () {
    var s = '', i, g = '', col = 125, P = 8.7, S5 = [20, 20, 20, 20, 20], Z = { on: 5, off: 9 }, ex = function (o) { return Object.assign({}, Z, o); };
    s += a.sheet({ on: 0 }, [[], [], [], [], ['1@it']]) + a.colhl(0, ['4@first', 5]) + a.colhl(2, ['6@last', 7]) + a.heads({ on: 0 }) + a.cells({ on: 0 });
    s += a.ring(4, 2, { on: 1, off: 2, wait: '@small' }) + a.ring(0, 0, { on: 4, off: 6, wait: '@one' }) + [1, 3, 4].map(function (r, j) { return a.ring(r, 2, { on: 6, off: 8, wait: L(6, '@one', 0) + j * 90 }); }).join('');
    s += h.ltag('“it” means the card', 780, 202, { on: 1, off: 2, now: ['1@means'], wait: '@means' }) + h.ltag('Its numbers: a small word', 780, 418, { on: 1, off: 2, now: ['1@small'], wait: '@small' });
    s += part(text(773, 150, 'Share', { a: 'middle', s: bold }), KP({ on: 3, wait: '@same' })) + a.WORDS.map(function (_, r) { return a.pct(r, '20%', { on: 3, now: ['3@twenty'], wait: L(3, '@same', 0) + r * 130 }); }).join('');
    s += a.into(810, 866, 310, [3, 3, 3, 3, 3], { on: 3, wait: L(3, '@twenty', 0) }) + a.list(900, 195, 284, 'The mix', [.2, .2, .6], { on: 2, wait: '@mix' }, [{ on: 5, now: ['5@point'], wait: '@point' }, { on: 8, wait: 0 }, { on: 7, now: ['7@six', '8@mostly'], wait: '@six' }]) + a.open(900, 195, 284, { on: 2, wait: '@mix' }, ['5@point', 8, '7@six']);
    s += a.calchead(500, ex({ wait: 0 })) + a.calc(532, 'Thing', S5, [1, 0, 0, 0, 0], '0.2', C[0], [ex({ wait: 0 }), ex({ wait: '@percent' }), ex({ on: 5, wait: L(5, '@other', 0) }), ex({ now: ['5@point'], wait: '@point' })]);
    s += a.calc(588, 'Small word', S5, [0, 1, 0, 1, 1], '0.6', C[2], [ex({ on: 6, wait: '@last' }), ex({ on: 7, wait: 0 }), ex({ on: 7, wait: 0 }), ex({ on: 7, now: ['7@six'], wait: '@six' })]);
    s += h.ltag('The card is lost', 900, 450, { on: 8, off: 9, now: ['8@lost'], wait: '@lost' });
    for (i = 0; i < 1000; i++) g += 'M' + (102 + (i % col) * P).toFixed(1) + ',' + (548 + Math.floor(i / col) * 10) + 'h.01';
    s += h.ltag('1,000 words', 96, 502, { on: 9, now: ['9@thousand'], wait: '@text' }) + part('<path class="own" d="' + g + '" stroke="#AFC0DC" stroke-width="6" stroke-linecap="round"/>', KP({ on: 9, wait: '@text' })) + part('<g class="own"><circle cx="' + (102 + 78 * P) + '" cy="578" r="11" fill="#fff"/><circle cx="' + (102 + 78 * P) + '" cy="578" r="8" fill="#2F5FB3"/></g><path class="lead" d="M' + (102 + 78 * P) + ',566 V524"/>', KP({ on: 9, wait: '@card' })) + part(k.label(102 + 78 * P, 502, '“card”: one of 1,000'), KP({ on: 9, now: ['9@one#2'], wait: '@card' }));
    return { s: s };
  };

  // step 8: why multiply. One place of two words: a match, a sum, a product
  S[8] = function () {
    var s = '', Q = { on: 0, off: 3 }, ob = L(1, '@others', 0), R = [[1, 1, 'yes'], [1, 0, 'no'], [0, 0, 'no']], y = function (i) { return 232 + i * 72; }, X = [176, 296, 490, 640, 900];
    s += a.sheet(Q, [['1@card']]) + a.heads(Q) + a.cells(Q) + part(text(800, 150, 'The share that we want', B), KP(Q)) + a.WORDS.map(function (_, r) { var w = r ? 34 : 250; return part('<rect class="hl" x="792" y="' + (Y(r) - 24) + '" width="' + (w + 16) + '" height="48" rx="9"/><rect x="800" y="' + (Y(r) - 16) + '" width="' + w + '" height="32" rx="7" fill="' + (r ? '#A9B5CD' : NAVY) + '"/>' + text(800 + w + 16, Y(r) + 8.2, r ? 'small' : 'large'), KP(r ? { on: 1, off: 3, wait: ob + r * 80 } : { on: 1, off: 3, now: ['1@larger'], wait: '@larger' })); }).join('');
    s += h.ltag('How can the program know this?', 96, 502, { on: 1, off: 3, now: ['1@know'], wait: '@how' }) + h.ltag('Points for a match', 500, 502, { on: 2, off: 3, now: ['2@points'], wait: '@points' });
    s += part('<rect class="sheet" x="96" y="112" width="1088" height="314" rx="12"/><path class="rule" d="M116,176 H1164"/>', KP({ on: 3, wait: 0 })) + part(text(X[0] + 4, 154, 'Word 1', { a: 'middle', s: bold }) + text(X[1] + 12, 154, 'Word 2', { a: 'middle', s: bold }), KP({ on: 3, wait: '@place' })) + h.ltag('One place: thing', 96, 480, { on: 3, now: ['3@thing'], wait: '@thing' }) + part(text(X[2] + 40, 154, 'A match?', { a: 'middle', s: bold }), KP({ on: 3, wait: '@match' })) + part(text(X[3] + 90, 154, 'Add', { a: 'middle', s: bold }), KP({ on: 4, wait: '@add' })) + part(text(X[4] + 90, 154, 'Multiply', { a: 'middle', s: bold }), KP({ on: 7, wait: '@multiply' }));
    var at = [[4, '@one', '@two'], [5, '@one', '@one#2'], [6, 0, 200]], mt = ['@one', '@one#3', '@zero#2'];
    R.forEach(function (q, i) { var yy = y(i), m = q[0] * q[1], u = q[0] + q[1], bad = i === 1;
      s += part('<rect class="hl" x="108" y="' + (yy - 31) + '" width="1064" height="62" rx="10"/>', KP({ on: 3, now: i === 1 ? ['5@pair'] : i === 0 ? ['4@one'] : [], wait: 0 })) + part(a.chip(X[0] - 32, yy, 72, q[0], C[0], 44) + a.chip(X[1] - 24, yy, 72, q[1], C[0], 44), KP({ on: 3, wait: L(3, '@place', 0) + 200 + i * 140 })) + part(text(X[2] + 40, yy + 9, q[2], { a: 'middle', s: bold }), KP({ on: 3, now: [], wait: i ? L(3, '@both', 0) + i * 160 : '@both' }));
      s += part(text(X[3] + 50, yy + 9, q[0] + ' + ' + q[1] + ' =', { a: 'middle' }), KP({ on: at[i][0], wait: at[i][1] })) + part('<rect x="' + (X[3] + 104) + '" y="' + (yy - 22) + '" width="60" height="44" rx="9" fill="' + (bad ? '#F6DDD4' : '#EEF0F4') + '"/>' + text(X[3] + 134, yy + 10, u, { a: 'middle', s: bold + ';font-size:27px' }), KP({ on: at[i][0], wait: at[i][2] }));
      s += part(text(X[4] + 50, yy + 9, q[0] + ' × ' + q[1] + ' =', { a: 'middle' }), KP({ on: 7, wait: L(7, mt[i], 0) })) + part('<rect x="' + (X[4] + 104) + '" y="' + (yy - 22) + '" width="60" height="44" rx="9" fill="' + (m ? '#CFE8DF' : '#EEF0F4') + '"/>' + text(X[4] + 134, yy + 10, m, { a: 'middle', s: bold + ';font-size:27px' }), KP({ on: 7, wait: L(7, mt[i], 0) + 420 })); });
    s += h.ltag('A point without a match', 540, 480, { on: 5, now: ['5@point'], wait: '@point' }) + h.ltag('A sum is wrong here', 540, 538, { on: 6, now: ['6@wrong'], wait: '@sum' }) + h.ltag('A point only for one and one', 852, 480, { on: 8, now: ['8@both'], wait: '@point' }) + h.ltag('So attention multiplies', 852, 538, { on: 9, now: ['9@multiplies'], wait: '@reason' });
    return { s: s };
  };

  // step 9: the dot product, by hand
  S[9] = function () {
    var s = '', cx = [330, 510, 690], y1 = 238, y2 = 338, y3 = 462, big = function (x, y, v, c, o) { return part('<rect class="hl" x="' + (x - 71) + '" y="' + (y - 39) + '" width="142" height="78" rx="15"/><rect x="' + (x - 65) + '" y="' + (y - 33) + '" width="130" height="66" rx="11" fill="' + (v ? c : '#EEF0F4') + '"/>' + text(x, y + 11, v, { a: 'middle', s: bold + ';font-size:32px' + (v ? ';fill:#fff' : ';fill:#5E6B85') }), KP(o)); };
    // the rule, and the two lists
    s += h.ltag('1. Multiply at each place', 96, 134, { on: 1, now: ['1@multiply', '3@first', '4@third'], wait: '@multiply' }) + h.ltag('2. Add the points', 452, 134, { on: 1, now: ['1@add', '5@add'], wait: '@add' });
    s += a.KIND.map(function (q, c) { return part(text(cx[c], y1 - 48, q, { a: 'middle', c: 'k' }), KP({ on: 1, wait: '@three' })); }).join('');
    var row = function (name, vals, y, on, off, w) { return part(t.tile(160, y, name, { w: 116, b: 1, c: name === 'it' ? '#5E9698' : 0 }), KP({ on: on, off: off, wait: w })) + vals.map(function (v, c) { return big(cx[c], y, v, C[c], { on: on, off: off, wait: typeof w === 'number' ? w + 90 + c * 80 : L(on, w, 0) + 90 + c * 80 }); }).join(''); };
    s += row('it', [0, 0, 1], y1, 2, 99, '@it') + row('was', [0, 0, 1], y2, 2, 6, '@was') + row('card', [1, 0, 0], y2, 6, 99, '@card');
    var prod = function (c, v, on, off, w) { var W = typeof w === 'number' ? w : L(on, w, 0); return a.sign(cx[c], (y1 + y2) / 2, '×', { on: on, off: off, wait: W }) + h.ar('M' + cx[c] + ',' + (y2 + 40) + ' V' + (y3 - 48), [cx[c], y3 - 36], { on: on, off: off, wait: W + 120 }, '#8DA3C4', { a: 90 }) + big(cx[c], y3, v, C[c], { on: on, off: off, now: [], wait: W + 300 }); };
    s += prod(0, 0, 3, 6, '@zero') + prod(1, 0, 3, 6, '@second') + prod(2, 1, 4, 6, '@third');
    var sum = function (v, on, off, wa, wr) { return [420, 600].map(function (x) { return a.sign(x, y3, '+', { on: on, off: off, wait: wa }); }).join('') + a.sign(806, y3, '=', { on: on, off: off, wait: wr }) + a.num(930, y3, v, { on: on, off: off, now: [on + wr], wait: wr }, 0, { w: 150, h: 84, fs: 40 }); };
    s += sum('1', 5, 6, '@add', '@is') + h.txt(1026, y3 + 8, 'a match', { on: 5, off: 6, wait: '@is' }, B);
    s += part('<rect x="855" y="' + (y3 - 42) + '" width="150" height="84" rx="13" fill="#F6F9FE" stroke="#8DA3C4" stroke-width="2" stroke-dasharray="7 6"/>' + text(930, y3 + 13, '?', { a: 'middle', s: bold + ';font-size:40px' }), KP({ on: 6, off: '7@sum', now: ['6@get'], wait: '@what' }));
    s += [0, 1, 2].map(function (c) { return prod(c, 0, 7, 99, L(7, '@different', 0) + c * 260); }).join('') + sum('0', 7, 99, '@each', '@sum') + h.txt(1026, y3 + 8, 'no match', { on: 7, wait: '@sum' }, B);
    s += h.ltag('One number: how well two words match', 96, 578, { on: 8, now: ['8@match'], wait: '@one' }) + h.ltag('Larger = better', 590, 578, { on: 8, now: ['8@larger'], wait: '@larger' }) + h.ltag('Dot product', 800, 578, { on: 9, now: ['9@dot'], wait: '@dot' });
    return { s: s };
  };

  // step 10: "it" compares its own list with each list
  S[10] = function () {
    var s = '', RK = [['was', 1, 2, '@was'], ['because', 1, 2, '@because'], ['it', 1, 2, '@it'], ['card', 0, 4, '@card'], ['declined', 0, 4, '@zero']], M = [[0, 4, '@zero'], [1, 2, '@one'], [0, 4, '@zero'], [1, 2, '@one#2'], [1, 2, '@one#3']], f = function (n, L0) { return function (mv) { k.fly('fr10', mv, L0()); }; };
    s += a.sheet({ on: 0 }, [['4@card'], ['2@was'], [], ['2@because'], ['2@it']]) + a.colhl(2, ['3@small']) + a.heads({ on: 0 }) + a.cells({ on: 0 }) + a.asker('“it”', a.OWN[4], { on: 1, now: ['1@list'], wait: '@list' }) + a.frame('fr10', { on: 2, off: 5, wait: '@was' });
    s += part(text(748, 150, 'Match', B), KP({ on: 1, wait: '@each' })) + M.map(function (q, r) { return part(text(774, Y(r) + 9.4, q[0], { a: 'middle', s: bold + ';font-size:27px' }), KP({ on: q[1], wait: r === 2 ? L(4, '@zero', 0) + 500 : q[2] })); }).join('');
    s += h.paper(870, 112, 314, 340, 'The best match', NAVY, { on: 2, wait: 0 }) + RK.map(function (q, i) { var y = 206 + i * 53; return part('<rect class="hl" x="882" y="' + (y - 24) + '" width="290" height="48" rx="8"/>' + text(900, y + 8.2, q[0], B) + text(1156, y + 8.2, q[1], { a: 'end', s: bold }), KP({ on: q[2], now: i === 4 ? [] : [q[2] + q[3]].concat(i < 3 ? ['3@small'] : []), wait: i === 4 ? L(4, '@zero', 0) + 500 : q[3] })); }).join('');
    s += h.ltag('The calculation', 96, 584, { on: 5, off: 7, now: ['5@calculation'], wait: '@calculation' }) + h.ltag('The question', 352, 584, { on: 5, off: 7, now: ['5@question'], wait: '@question' });
    s += h.txt(748, 512, '“it” looks for', { on: 6, off: 7, wait: '@look' }, B) + h.ltag('a word like itself', 910, 504, { on: 6, off: 7, now: ['6@like'], wait: '@like' }) + h.ltag('a thing', 910, 562, { on: 6, off: 7, now: ['6@thing'], wait: '@thing' });
    s += d.duo(96, 552, 330, 'What a word is', '“it” is a small word', { on: 7, now: ['7@word'], wait: '@word' }, '#8DA3C4', {}, { c: 'k' }) + d.duo(450, 552, 330, 'What it looks for', '“it” looks for a thing', { on: 7, now: ['7@looks'], wait: '@looks' }, '#5E9698', {}, { c: 'k' }) + h.ltag('So: two lists', 830, 599, { on: 7, now: ['7@need'], wait: '@need' });
    return { s: s, go: { 2: function (mv) { var b = L(2, '@because', 0), c = L(2, '@it', 0); k.fly('fr10', mv, [[0, a.way(1), 1], [b - 160, a.way(1), 1, eas], [b + 60, a.way(3), 1], [c - 160, a.way(3), 1, eas], [c + 60, a.way(4), 1]]); }, 3: function () { k.fly('fr10', false, [[0, a.way(4), 1]]); }, 4: function (mv) { k.fly('fr10', mv, [[0, a.way(4), 1], [60, a.way(4), 1, eas], [420, a.way(0), 1]]); } } };
  };

  // step 11: one token, two lists
  S[11] = function () {
    var v = k.studio, s = '', P = { x: 176, y: 345, z: 0, rx: -13, ry: 0 }, Z = 540, ZW = 330;
    s += v.scene(v.shade('g9u', 170, 30, .16) + v.solid('g9t', 'it', 150, 78, 'mint', { d: 44, fs: 34 }), { on: 0 }, 'g9c', [2600, '176px 345px']);
    s += h.ar('M262,330 C318,330 292,212 352,212 H516', [528, 212], { on: 1, wait: '@two' }) + h.ar('M262,360 C318,360 292,486 352,486 H516', [528, 486], { on: 1, wait: L(1, '@two', 0) + 300 });
    s += a.list(Z, 97, ZW, 'What it looks for', [3, 0, 0], { on: 2, now: ['2@first'], wait: '@first' }, [{ on: 3, now: ['3@three', '4@larger'], wait: '@three' }, { on: 3, wait: '@zero' }, { on: 3, wait: L(3, '@zero', 0) + 160 }], 3, 0) + a.open(Z, 97, ZW, { on: 2, wait: '@looks' }, ['3@three', '3@zero', '3@zero']) + a.list(Z, 371, ZW, 'What it is', [0, 0, 1], { on: 6, now: ['6@second'], wait: '@second' }, [{ on: 6, wait: '@is' }, { on: 6, wait: '@is' }, { on: 6, wait: '@is' }], 1, 0);
    s += h.txt(916, 206, 'Large = a strong wish', { on: 4, off: 7, wait: '@stronger' }, B) + h.ltag('Query', 372, 150, { on: 5, now: ['5@query', '7@query'], wait: '@query' }) + h.ltag('Key', 386, 548, { on: 6, now: ['6@key', '7@key'], wait: '@key' });
    s += h.pic('Washer', 1040, 248, 1.24, { on: 7, now: ['7@leak'], wait: '@leak' }, { leak: 1 }, [44, 20]) + h.txt(1040, 330, 'The leak of Grace', { on: 7, wait: '@leak' }, { a: 'middle' }) + part(k.halo(1040, 552, 36, 17) + draw('Figure', 1040, 552, 1.28, Object.assign({}, t.G.Plumber.o, { flip: 0 })), KP({ on: 7, now: ['7@job'], wait: '@job' })) + h.txt(1040, 596, 'A plumber', { on: 7, wait: '@job' }, { a: 'middle' });
    function rest() { v.move('g9t', false, [[0, P]]); v.move('g9u', false, [[0, { x: P.x, y: 398 }]]); }
    var go = { 0: rest, 1: function (mv) { rest(); if (mv) v.move('g9t', true, v.drop(P, 60, 560, 110)); } }; [2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = rest; });
    return { s: s, go: go };
  };

  // step 12: the table that makes the query (a.mat in parts3.js)
  S[12] = function () {
    var s = '', n = ['@zero', '@zero#2', '@one'];
    s += a.mat({ word: '“it”', amounts: [0, 0, 1], sheet: { on: 2, wait: '@table' }, names: [{ on: 3, now: ['5@thing', '8@first'], wait: '@thing' }, { on: 3, now: ['6@action', '8@first'], wait: '@action' }, { on: 3, now: ['6@small', '9@third', '11@third'], wait: '@small' }], heads: { on: 4, wait: '@looks' }, rows: [{ on: 5, wait: '@three' }, { on: 6, wait: '@thing' }, { on: 6, wait: '@thing#2' }], amount: n.map(function (w) { return { on: 7, wait: w }; }), result: [{ on: 10, wait: L(10, '@first', 0) + 250 }, { on: 10, wait: L(10, '@second', 0) + 250 }, { on: 11, wait: L(11, '@third', 0) + 200 }], sum: [{ on: 12, wait: '@three#2' }, { on: 12, wait: '@zero' }, { on: 12, wait: '@zero#2' }], add: { on: 12, wait: '@add' } });
    s += part(a.lay(96, 512, '“it”', [0, 0, 1]), KP({ on: 1, off: 7, now: ['1@numbers', '2@number'], wait: '@numbers' })) + h.ar('M414,512 H486', [498, 512], { on: 1, off: 7, wait: '@numbers' }) + part('<rect x="510" y="490" width="230" height="44" rx="10" fill="#F6F9FE" stroke="#8DA3C4" stroke-width="2" stroke-dasharray="7 6"/>' + text(625, 520, 'its query?', { a: 'middle', s: bold }), KP({ on: 1, off: 7, now: ['1@query'], wait: '@where' }));
    s += h.ltag('Not a thing, not an action: these rows must not count', 96, 446, { on: 8, off: 10, now: ['8@not'], wait: '@not' }) + h.ltag('A small word: this row counts fully', 96, 504, { on: 9, off: 10, now: ['9@third'], wait: '@third' });
    s += h.ltag('The query of “it”', 832, 512, { on: 12, now: ['12@query'], wait: '@query' }) + h.ltag('From what a word is, to what it looks for', 96, 512, { on: 13, now: ['13@looks'], wait: '@turns' }) + h.ltag('Matrix: a table of numbers', 96, 584, { on: 14, now: ['14@matrix'], wait: '@matrix' }) + h.ltag('Matrix multiplication: this calculation', 430, 584, { on: 14, now: ['14@multiplication'], wait: '@calculation' });
    return { s: s };
  };

  // step 13: who writes the numbers of a table
  S[13] = function () {
    var s = '', K0 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], T = [[[.7, 1.2, .4], [.3, .9, 1.4], [1.1, .6, .8]], [[.5, 1.9, .3], [1.4, .6, .9], [1.8, .4, .5]], [[0, 3, 0], [3, 0, 0], [3, 0, 0]]], X = [96, 470, 844], nm = ['a thing', 'an action', 'a small word'];
    // the key table
    s += h.paper(96, 118, 520, 260, 'The table of the key', NAVY, { on: 0, off: 3 }) + K0.map(function (r, i) { return part(text(122, 224 + i * 50, nm[i]), KP({ on: 0, off: 3 })) + r.map(function (v, c) { return part(a.chip(300 + c * 98, 216 + i * 50, 84, v, C[c], 38), KP({ on: 1, off: 3, wait: L(1, '@gives', 0) + i * 130 })); }).join(''); }).join('');
    s += part(a.lay(680, 216, 'card', [1, 0, 0]), KP({ on: 1, off: 3, wait: '@word' })) + h.ar('M830,250 V296', [830, 308], { on: 2, off: 3, wait: '@key' }, null, { a: 90 }) + part(a.lay(680, 340, 'key', [1, 0, 0]), KP({ on: 2, off: 3, now: ['2@key'], wait: '@key' })) + h.ltag('I am a thing', 780, 420, { on: 2, off: 3, now: ['2@thing'], wait: '@am' });
    // the learning
    s += h.ltag('Who writes the numbers?', 96, 140, { on: 3, off: 4, now: ['3@writes'], wait: '@who' }) + h.ltag('A person', 440, 140, { on: 3, off: 4, now: ['3@no'], wait: '@no' });
    [['Before the training', 4, '@random'], ['After some text', 7, '@moves'], ['At the end', 8, '@end']].forEach(function (q, n) { s += h.paper(X[n], 118, 340, 250, q[0], n === 2 ? '#5E9698' : '#8793AC', { on: q[1], now: n === 2 ? ['8@help'] : [], wait: n ? q[2] : '@before' }) + T[n].map(function (r, i) { return r.map(function (v, c) { return part(a.soft(X[n] + 22 + c * 100, 216 + i * 48, 92, v, C[c]), KP({ on: q[1], wait: L(q[1], q[2], 0) + 100 + (i * 3 + c) * 45 })); }).join(''); }).join(''); });
    s += h.ar('M440,242 H452', [464, 242], { on: 7, wait: '@moves' }) + h.ar('M814,242 H826', [838, 242], { on: 8, wait: '@end' });
    var R = t.row(96, ['The', 'card', 'was'], 12), q0 = R[2].x + R[2].w / 2 + 78;
    s += R.map(function (r, i) { return part(t.tile(r.x, 430, r.t), KP({ on: 5, wait: L(5, '@text', 0) + i * 90 })); }).join('') + part('<rect x="' + (q0 - 60) + '" y="408" width="120" height="44" rx="9" fill="#F6F9FE" stroke="#8DA3C4" stroke-width="1.8" stroke-dasharray="6 5"/>' + text(q0, 438.2, 'blue?', { a: 'middle', s: bold }), KP({ on: 5, now: ['5@guesses'], wait: '@guesses' })) + h.ltag('Right word: declined', q0 + 84, 430, { on: 5, now: ['5@wrong'], wait: '@wrong' });
    // one number: a little more, or a little less
    s += part('<rect class="own" x="210" y="190" width="108" height="52" rx="13" fill="none" stroke="#4680DB" stroke-width="4"/>', KP({ on: 6, off: 7, wait: '@each' })) + h.txt(96, 508, 'One number: 1.2', { on: 6, wait: '@number' }, B) + h.ltag('a little more: 1.3', 310, 500, { on: 6, now: ['6@more'], wait: '@more' }) + h.ltag('a little less: 1.1', 540, 500, { on: 6, now: ['6@less'], wait: '@less' }) + h.txt(764, 508, 'Which guess is better?', { on: 6, wait: '@better' }, { c: 'k' });
    s += h.ltag('Again and again', 96, 566, { on: 7, now: ['7@again'], wait: '@again' }) + h.ltag('Real tables: very hard to read', 330, 566, { on: 9, now: ['9@hard'], wait: '@hard' }) + h.ltag('Our table: written by hand', 720, 566, { on: 9, now: ['9@hand'], wait: '@hand' }) + h.note(96, 626, 'The first two tables are only a picture of the idea', { on: 4, wait: '@random' });
    return { s: s };
  };
})();
