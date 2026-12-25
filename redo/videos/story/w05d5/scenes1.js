/* Steps 1 to 9: six scores, the sort, the ten lines, two walkers, the dot product, similarity or distance, the swim hall, the wrong order, how many. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, NINA = k.CAST.Nina, tok = k.tok, P = PRO;
  var TEAL = '#5E9698';
  t.POOL = { x: 366, y: 330, f: 1.16, U: 116, V: 78 };
  // a line of a list: text left, number right, its colour
  t.li = function (x, y, w, a, b, kind, op) { return t.chip(x, y, w, a, kind, op, { h: 48 }) + t.txt(x + w - 16, y + 32, b, { on: op.on, wait: op.wait, off: op.off }, { a: 'end', s: t.bold }); };

  // step 1: the help bot and its six documents
  S[1] = function () {
    var C = k.chatPlace({ name: 'Nina', app: 'Help bot', x: 236, y: 108, w: 394, h: 500 }), s = '', X = 700, W = 484;
    var D = [['AutoPay runs 2 days before ...', '0.81', 1], ['Pay from a savings account ...', '0.55'], ['Debit card payments cost $3 ...', '0.52'], ['Payments after 8 pm post ...', '0.60'], ['A $30 late fee applies ...', '0.58'], ['The cafeteria serves lunch ...', '0.31', 2]];
    s += t.person(NINA, 146, 470, 1.4, o(0, 0, ['1@nina', '5@nina', '7@nina']), { pose: 'phone' }, 'Nina') + C.win({ on: 0 }) + C.q(182, ['When does automatic', 'payment happen?'], o(1, '@when'));
    s += t.paper(X, 108, W, 460, 'Six documents', TEAL, o(0, 0, ['2@six'])) + D.map(function (q, i) { return t.chip(X + 20, 184 + i * 61, W - 40, q[0], q[2] === 1 ? 'a' : 'w', o(2, L(2, '@documents') + i * 130, q[2] === 1 ? ['2@answer', '4@high'] : q[2] === 2 ? ['4@low', '5@worst'] : []), { h: 48 }) + t.txt(X + W - 36, 216 + i * 61, q[1], o(3, L(3, '@score') + i * 110), { a: 'end', s: t.bold }); }).join('');
    s += C.a(300, ['The cafeteria serves', 'lunch from noon.'], o(5, '@worst', ['5@worst']), '#F4E2DD') + t.ltag('No error', 252, 420, o(6, '@error', ['6@error'])) + t.tag('How to find the right one?', 433, 478, o(7, '@find', ['7@find', 8])) + t.note(X, 604, 'Example scores', o(3, '@score'));
    return { s: s };
  };

  // step 2: compare, sort, keep; the vectors of the page
  S[2] = function () {
    var s = '', X = 480, W = 704, R = [['The cafeteria serves lunch.', '0.0  0.6  0.8', '0.36'], ['AutoPay runs 2 days before.', '0.6  0.8  0.0', '0.96'], ['Pay from a savings account.', '1.0  0.0  0.0', '0.80']];
    s += t.msg(96, 116, ['When does automatic', 'payment happen?'], o(0, 0, ['1@question', '3@question']), { fill: '#DCE5F4' }) + t.net(232, 330, .72, 'm2', o(0, 0, ['3@model', '4@model']), 'Model') + t.ar('M232,200 V248', [232, 260], o(3, '@model'), NAVY, { a: 90 }) + t.ar('M232,440 V464', [232, 476], o(3, '@vector'), NAVY, { a: 90 }) + t.card(96, 490, 290, ['Vector', '0.8  0.6  0.0'], o(3, '@vector', ['3@vector', '3@numbers']));
    s += t.paper(X, 112, W, 356, '', TEAL, o(0, 0, ['1@chunk'])) + t.txt(X + 26, 155, 'Chunk', o(0), B) + t.txt(X + 396, 155, 'Vector', o(4, '@vectors'), B) + t.txt(X + W - 26, 155, 'Score', o(1, '@compares'), { a: 'end', s: t.bold });
    var row = function (r, y, op, no) { return t.chip(X + 20, y, W - 40, R[r][0], r === 1 ? 'a' : 'w', op, { h: 60 }) + t.txt(X + W - 40, y + 38, R[r][2], Object.assign({}, op, { on: Math.max(1, op.on), wait: op.on ? op.wait : L(1, '@compares') + no * 260, now: [] }), { a: 'end', s: t.bold }); };
    s += [0, 1, 2].map(function (r, i) { return row(r, 194 + i * 84, o(0, 0, ['1@every'], '2@sorts'), i); }).join('') + [1, 2, 0].map(function (r, i) { return row(r, 194 + i * 84, o(2, '@sorts', r === 0 ? ['5@weak'] : ['2@best']), i); }).join('');
    s += [1, 2, 0].map(function (r, i) { return t.txt(X + 396, 232 + i * 84, R[r][1], o(4, L(4, '@vectors') + i * 180)); }).join('');
    s += t.no(X + 588, 392, o(5, '@drops')) + t.ltag('Best first', X, 516, o(2, '@sorts', ['2@sorts'])) + t.ltag('Weak: out', X + 190, 516, o(5, '@weak', ['5@weak'])) + t.note(X, 590, 'Example vectors with three numbers. A real one has hundreds.', o(3, '@vector'));
    return { s: s, dy: 10 };
  };

  // step 3: the lines that do the work
  S[3] = function () {
    var s = '', X = 96, W = 690, K = tok.k, C = ['q = unit(embed(question))', 'scores = doc_vecs @ q', 'order = np.argsort(-scores)[:TOP_K]', K('for') + ' i ' + K('in') + ' order:', '    print(scores[i], DOCS[i])'], N = ['Vector', 'One score for each', 'Sort, keep the best', 'Show them'];
    s += t.paper(X, 116, W, 310, 'The main lines, shortened', '#8793AC', o(0, 0, ['1@lines'])) + C.map(function (l, i) { return k.part('<rect class="hl" x="' + (X + 12) + '" y="' + (184 + i * 44) + '" width="' + (W - 24) + '" height="40" rx="8"/>' + k.mono(X + 26, 212 + i * 44, l), t.KP(o(0, 0, i === 2 ? ['3@sort'] : []))); }).join('');
    N.forEach(function (q, i) { s += t.txt(850, 212 + i * 44, q, o(1, 300 + i * 260), B) + t.ar('M' + 800 + ',' + (204 + i * 44) + ' H826', [836, 204 + i * 44], o(1, 300 + i * 260)); });
    s += t.win(X, 470, W, 130, 'A database', 'data', o(2, 0, ['2@database']), '#F6EBE7') + t.ok(140, 562, o(2, '@speed')) + t.txt(166, 570, 'Speed', o(2, '@speed'), B) + t.ok(340, 562, o(2, '@filters')) + t.txt(366, 570, 'Filters', o(2, '@filters'), B) + t.txt(530, 570, 'The same idea', o(2, '@idea'), B);
    s += t.tag('Similarity search is a sort', 1000, 535, o(3, '@similarity', ['3@similarity', '3@sort']));
    return { s: s };
  };

  // step 4: two walkers go north-east
  S[4] = function () {
    var M = { x: 372, y: 384, f: 1.16, U: 178, V: 106 }, s = '', w = function (u, v0, v1, c, op) { var a = t.at(M, u, v0), b = t.at(M, u, v1); return t.line('M' + a + ' L' + b, c, 5, op); }, tp = function (u, v0) { var a = t.at(M, u, v0); return a; };
    var MANW = { top: '#8E9F66', topD: '#72824E', hair: '#5B4032', cut: 'short', wears: 'jumper', pants: '#5B6478', pantsD: '#4A5265', pose: 'walk' }, WOM = { top: '#8DA3C4', topD: '#6E86AB', hair: '#A0673F', cut: 'pony', wears: 'hoodie', pants: '#4F5668', pantsD: '#3E4556', pose: 'walk' };
    s += k.part(k.under(M.x, M.y, M.U, M.V, M.f) + k.draw('CampMeadow', M.x, M.y, M.f, { store: 0 }), t.KP(o(0)));
    s += w(-60, -92, -58, '#72824E', o(3, '@two')) + w(60, -92, 78, NAVY, o(3, '@ten'));
    s += t.who(M, -60, -54, MANW, o(2, '@two', ['3@one']), {}) + t.who(M, 60, 80, WOM, o(3, '@other', ['3@other']), {}) + t.who(M, 60, -86, WOM, o(2, '@people', [], '3@other'), {});
    var a = t.at(M, -60, -72), b = t.at(M, 60, -10);
    s += t.tag('2 km', a[0] + 66, a[1] + 14, o(3, '@kilometers', ['3@two'])) + t.tag('10 km', b[0] + 86, b[1] + 20, o(3, '@ten', ['3@ten'])) + t.tag('The same direction', 372, 610, o(4, '@direction', ['4@same']));
    var X = 800, y = 372, q = function (l, dx, dy, c, op) { var d = Math.hypot(dx, dy), ex = X + 40 + dx * l, ey = y + dy * l; return t.ar('M' + (X + 40) + ',' + y + ' L' + (ex - dx * 12) + ',' + (ey - dy * 12), [ex, ey], op, c, { a: Math.atan2(dy, dx) * 180 / Math.PI, w: 4 }); };
    s += t.paper(X, 112, 384, 310, 'Two vectors', NAVY, o(0, 0, ['5@vector'])) + q(56, .83, -.55, '#72824E', o(5, '@like'));
    s += t.ar('M' + (X + 70) + ',' + (y + 14) + ' L' + (X + 70 + 280 * .83 - 10) + ',' + (y + 14 - 280 * .55 + 7), [X + 70 + 280 * .83, y + 14 - 280 * .55], o(5, '@like'), NAVY, { a: -33.5, w: 4 });
    s += t.ltag('Direction: the meaning', X, 466, o(6, '@direction', ['6@direction', '7@direction'])) + t.ltag('Length: not used', X, 518, o(6, '@length', ['6@length']));
    s += t.ltag('1: the same direction', X, 570, o(8, '@one', ['8@same'])) + t.ltag('0: not related', X, 622, o(8, '@zero', ['8@zero'])) + t.tag('Cosine similarity', X + 266, 139, o(7, '@cosine', ['7@cosine']));
    return { s: s };
  };

  // step 5: the dot product
  S[5] = function () {
    var s = '', X = 96, W = 560, OX = 770, OY = 560, Z = 116, v = function (a, b, c, op, wd) { var ex = OX + a * Z, ey = OY - b * Z, d = Math.hypot(a, b), ux = a / d, uy = -b / d; return t.ar('M' + OX + ',' + OY + ' L' + (ex - ux * 11) + ',' + (ey - uy * 11), [ex, ey], op, c, { a: Math.atan2(uy, ux) * 180 / Math.PI, w: wd || 4 }); };
    s += t.paper(X, 112, W, 224, 'Dot product with the question [1, 0]', NAVY, o(0, 0, ['1@dot'])) + t.row(X, 220, W, 'A = [0.9, 0.1]', '', o(0)) + t.row(X, 290, W, 'B = [3, 3]', '', o(0, 0, ['4@long']));
    s += t.txt(X + 210, 220, '1 × 0.9 + 0 × 0.1', o(2, '@multiplies')) + t.txt(X + W - 24, 220, '= 0.9', o(2, '@adds'), { a: 'end', s: t.bold }) + t.txt(X + 210, 290, '1 × 3 + 0 × 3', o(2, '@multiplies')) + t.txt(X + W - 24, 290, '= 3', o(2, '@adds'), { a: 'end', s: t.bold });
    s += t.sheet(700, 112, 484, 500, o(0)) + t.line('M' + OX + ',' + OY + ' H1160 M' + OX + ',' + OY + ' V150', '#D3D8E3', 1.6, o(0)) + v(1.06, 0, '#8793AC', o(0), 5) + t.txt(OX + 90, OY + 36, 'question', o(0));
    s += v(.9, .1, GREEN, o(0, 0, [], 5)) + t.txt(OX + 122, OY - 16, 'A', o(0, 0, [], 5), B) + v(3, 3, RED, o(0, 0, [], 5)) + t.txt(OX + 3 * Z - 50, OY - 3 * Z + 20, 'B', o(0, 0, [], 5), B);
    s += t.tag('Long, so it wins', 1068, 440, o(4, '@win', ['4@long', '4@win'], 5)) + t.ltag('Rewards length', X, 382, o(3, '@rewards', ['3@rewards'])) + t.ltag('B points the wrong way', X + 220, 382, o(4, '@wrong', ['4@wrong']));
    s += t.line('M' + (OX + Z) + ',' + OY + ' A' + Z + ',' + Z + ' 0 0 0 ' + OX + ',' + (OY - Z), '#8DA3C4', 2, o(5, 0), 1) + v(.994, .11, GREEN, o(5, '@give')) + t.txt(OX + 128, OY - 16, 'A', o(5, '@give'), B) + v(.707, .707, RED, o(5, '@give')) + t.txt(OX + 88, OY - 92, 'B', o(5, '@give'), B) + t.tag('Length 1', 1010, 440, o(5, '@length', ['5@one']));
    s += t.paper(X, 420, W, 192, 'Normalized', GREEN, o(6, 0, ['6@normalizing'])) + t.row(X, 522, W, 'A', 'dot 0.99 = cosine 0.99', o(7, '@dot', ['7@same'])) + t.row(X, 576, W, 'B', 'dot 0.71 = cosine 0.71', o(7, '@cosine', ['7@same']));
    s += t.tag('Once, then everywhere', 1010, 210, o(8, '@everywhere', ['8@everywhere']));
    return { s: s };
  };

  // step 6: two tools, two signs
  S[6] = function () {
    var s = '', X = 96, Y = 664, W = 520, y = 330;
    s += t.win(X, 124, W, 300, 'Python code', 'code', o(0, 0, ['3@python'])) + t.win(Y, 124, W, 300, 'Database', 'data', o(0, 0, ['5@database']), '#F6EBE7');
    s += t.txt(X + 24, 218, 'Similarity', o(0), B) + t.scale(X + 60, y, 400, 1, o(0)) + t.tag('High is good', X + 400, 210, o(4, '@high', ['4@good'])) + t.txt(Y + 24, 218, 'Distance', o(0), B) + t.scale(Y + 60, y, 400, 0, o(0)) + t.tag('Low is good', Y + 400, 210, o(5, '@low', ['5@good']));
    s += t.dot(X + 60 + 384, y, 11, NAVY, o(6, '@zero', ['6@chunk'])) + t.txt(X + 60 + 384, y - 30, '0.96', o(6, '@zero'), { a: 'middle', s: t.bold }) + t.dot(Y + 60 + 16, y, 11, NAVY, o(7, '@distance', ['7@distance'])) + t.txt(Y + 76, y - 30, '0.04', o(7, '@zero'), { a: 'middle', s: t.bold });
    s += t.tag('It depends on the tool', 640, 566, o(2, '@depends', ['2@depends'])) + t.chip(X, 466, W, 'AutoPay runs 2 days before your due date.', 'a', o(6, 0, ['6@chunk']), { h: 50 }) + t.chip(Y, 466, W, 'AutoPay runs 2 days before your due date.', 'a', o(7, 0), { h: 50 }) + t.txt(640, 634, 'distance = 1 - similarity', o(7, L(7, '@four') + 200), { a: 'middle', s: t.bold });
    return { s: s };
  };

  // the swim hall with Nina at the table
  t.pool = function (now) { var R = t.POOL, s = t.room('SwimHall', R, o(0), { swim: 4 }); return s + t.person(NINA, 556, 566, 1.4, o(0, 0, now), { flip: 1 }) + t.pic('ClubTable', 510, 582, 1.4, o(0), {}, 40); };
  t.race = function (x, y, w, v, op, md, kind) { return v.map(function (q, i) { var p = Object.assign({}, op, { wait: (typeof op.wait === 'string' ? L(op.on, op.wait) : op.wait || 0) + i * 160 }); return t.chip(x + 20, y + 76 + i * 50, w - 40, '', kind || 'w', p, { h: 42 }) + t.medal(x + 48, y + 97 + i * 50, i + 1, Object.assign({}, p, { now: [] })) + t.txt(x + 80, y + 105 + i * 50, 'Swimmer ' + q[0], Object.assign({}, p, { now: [] })) + t.txt(x + w - 36, y + 105 + i * 50, q[1], Object.assign({}, p, { now: [] }), { a: 'end', s: t.bold }); }).join(''); };
  // step 7: times and points
  S[7] = function () {
    var s = t.pool(['2@nina', '3@she', '4@she']), X = 744, W = 440;
    s += t.tag('Swimming competition', 230, 520, o(0, 0, ['1@competition'])) + t.tag('Nina', 380, 606, o(2, '@nina', ['2@nina']));
    s += t.paper(X, 108, W, 236, 'Race: seconds', '#8DA3C4', o(2, '@list', ['3@race', '5@times'])) + t.race(X, 108, W, [['2', '52'], ['1', '58'], ['3', '71']], { on: 3, wait: '@time', off: '5@high' }) + t.race(X, 108, W, [['3', '71'], ['1', '58'], ['2', '52']], { on: 5, wait: '@high' }, 0, 'bad');
    s += t.paper(X, 372, W, 236, 'Diving: points', '#93AB90', o(2, '@winners', ['4@diving'])) + t.race(X, 372, W, [['5', '88'], ['4', '74'], ['6', '60']], { on: 4, wait: '@points' });
    s += t.tag('Low wins', X + W - 74, 134, o(3, '@lowest', ['3@lowest'], '5@high')) + t.tag('Slowest first', X + W - 90, 134, o(5, '@high', ['5@slowest'])) + t.tag('High wins', X + W - 76, 398, o(4, '@highest', ['4@highest'])) + t.note(X, 634, 'Example numbers', o(3, '@time'));
    return { s: s };
  };

  // step 8: the bot sorts the wrong way
  S[8] = function () {
    var s = '', X = 250, W = 420, Y = 720, V = 464, R = [['The cafeteria ...', '0.64'], ['A savings account ...', '0.20'], ['AutoPay runs ...', '0.04']];
    s += t.person(NINA, 156, 440, 1.4, o(0, 0, ['2@nina']), { pose: 'phone' }, 'Nina') + t.paper(X, 116, W, 262, '', RED, o(0, 0, ['1@distances'])) + t.txt(X + 26, 159, 'Chunk', o(0), B) + t.txt(X + W - 26, 159, 'number', o(0, 0, [], '4@distance'), { a: 'end', s: t.bold }) + t.txt(X + W - 26, 159, 'distance', o(4, '@distance'), { a: 'end', s: t.bold });
    s += R.map(function (r, i) { return t.li(X + 20, 194 + i * 58, W - 40, r[0], r[1], i ? (i > 1 ? 'a' : 'w') : 'bad', o(1, L(1, '@high') + i * 200, i ? [] : ['2@worst'])); }).join('');
    s += t.ltag('High to low', X, 424, o(1, '@high', ['1@high'])) + t.ltag('The worst comes first', X + 170, 424, o(2, '@worst', ['2@worst'])) + t.ltag('Nothing fails', X, 480, o(3, '@nothing', ['3@nothing']));
    s += t.paper(Y, 116, V, 214, 'Clear names', NAVY, o(0, 0, ['4@name'])) + t.chip(Y + 24, 200, 200, 'distance', 'q', o(4, '@distance', ['4@distance']), { mid: 1 }) + t.txt(Y + 244, 229, 'low is good', o(4, '@distance')) + t.chip(Y + 24, 260, 200, 'similarity', 'a', o(4, '@similarity', ['4@similarity']), { mid: 1 }) + t.txt(Y + 244, 289, 'high is good', o(4, '@similarity'));
    s += t.paper(Y, 366, V, 130, 'One place converts', '#8793AC', o(0, 0, ['5@convert'])) + t.mono(Y + 24, 466, 'similarity = 1 - distance', o(5, '@convert')) + t.tag('Read the sign, then sort', Y + V / 2, 560, o(6, '@read', ['6@read'])) + t.note(X, 610, 'Example distances', o(0));
    return { s: s };
  };

  // step 9: one or twenty
  S[9] = function () {
    var s = '', X = 96, Y = 664, W = 520, i;
    s += t.txt(X, 140, 'Best first', o(0, 0, ['1@order']), B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return t.chip(X + 130 + i * 62, 114, 50, String(i + 1), i < 3 ? 'a' : 'w', o(0), { mid: 1 }); }).join('') + t.txt(X + 746, 142, '...', o(0), B) + t.tag('How many go to the model?', 1030, 135, o(2, '@many', ['2@many']));
    s += t.paper(X, 196, W, 212, 'Keep only one', RED, o(0, 0, ['3@one'])) + t.chip(X + 24, 274, 220, 'only chunk 1', 'a', o(0, 0, ['3@one'], '3@mistake'), { h: 48 }) + t.chip(X + 24, 274, 220, 'a wrong chunk', 'bad', o(3, '@mistake', ['3@mistake']), { h: 48 }) + t.no(X + 272, 298, o(3, '@mistake')) + t.txt(X + 24, 372, 'The answer is lost', o(3, '@loses'), B);
    s += t.paper(Y, 196, W, 212, 'Keep twenty', RED, o(0, 0, ['4@twenty', '4@prompt'])); for (i = 0; i < 20; i++) s += t.chip(Y + 24 + (i % 10) * 48, 270 + (i > 9 ? 44 : 0), 40, '', i === 13 ? 'bad' : i ? 'w' : 'a', o(0, 0, i === 13 ? ['5@wrong'] : []), { h: 36 });
    s += t.txt(Y + 24, 388, 'Each reply costs more', o(5, '@costs'), B) + t.txt(Y + 300, 388, 'A wrong one', o(5, '@wrong'), B);
    s += t.paper(X, 444, 1088, 172, 'An answer that needs two', GREEN, o(0, 0, ['6@two'])) + t.chip(X + 24, 526, 500, 'The late fee is $30.', 'a', o(6, '@fee', ['6@fee']), { h: 52 }) + t.chip(X + 562, 526, 500, 'After 8 pm: the next business day.', 'a', o(6, '@time', ['6@time']), { h: 52 }) + t.txt(X + 543, 560, '+', o(6, '@time'), { a: 'middle', s: t.bold });
    return { s: s };
  };
})();
