/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.t5, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = 'font-weight:650', G = t.G, ORD = ['Baker', 'Plumber', 'Teacher', 'Nurse'];

  // step 1: the small word
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Grace', app: 'Bank app', x: 296, y: 112, w: 440, h: 490, nx: 160, ny: 470 }), m = L(4, '@model', 0), y = 224;
    s += C.who({ on: 0, now: ['1@grace', '2@writes'] }) + part(k.paper(80, 180, 168, 118, 'Payment', BAD), { on: 1, cls: 'keep', wait: '@payment' }) + part(k.cross(106, 272) + text(130, 280.2, 'Failed'), { on: 1, cls: 'keep', wait: '@fails' });
    s += C.drawer('c1', { on: 4, wait: 0 }, ['4@model', '5@model']) + C.win({ on: 2, wait: '@app' });
    var x1 = 342, x2 = x1 + k.tw('The') + 9, x3 = x2 + k.tw('card') * 1.04 + 9, z2 = x1 + k.tw('because') + 9, z3 = z2 + k.tw('it') * 1.04 + 9, word = function (x, yy, q, n) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (yy - 26) + '" width="' + (k.tw(q) * 1.04 + 12) + '" height="36" rx="7" style="fill:#fff"/>' + text(x, yy, q, { s: bold }), { on: 2, now: [n, '5@word'], cls: 'keep', wait: '@card' }); };
    s += part('<rect x="322" y="184" width="400" height="112" rx="14" fill="#DCE5F4"/>' + text(x1, y, 'The') + text(x3, y, 'was declined') + text(x1, y + 46, 'because') + text(z3, y + 46, 'had expired.'), { on: 2, cls: 'keep', wait: '@card' }) + word(x2, y, 'card', '3@card') + word(z2, y + 46, 'it', '3@word');
    s += part(label(0, 224, '“it” = the card', null, { left: 966 }), { on: 3, now: ['3@card'], wait: '@card' });
    s += C.out(240, { on: 4, wait: m }) + part(label(0, 304, 'How does it know?', null, { left: 966 }), { on: 5, now: ['5@know'], wait: '@how' });
    return { s: s, go: { 4: function (mv) { C.slide('c1', mv, m); if (mv) k.pulse('nc1', mv, [m + 1000]); }, 5: function () { C.stay('c1'); } } };
  };

  // step 2: the same numbers in two sentences
  S[2] = function () {
    var s = '', R1 = t.row(96, t.TOK, 14), R2 = t.row(96, ['The', 'bus', 'was', 'late', 'because', 'it', 'had', 'a', 'flat', 'tire'], 12), i1 = R1[5], i2 = R2[5], w1 = L(1, '@tokens', 0);
    s += R1.map(function (r, i) { return part(t.tile(r.x, 150, r.t, { b: i === 5 || i === 1, c: i === 5 ? '#5E9698' : 0 }), { on: 1, now: i === 5 ? ['2@token', '5@token'] : [], cls: 'keep', wait: w1 + i * 130 }); }).join('') + part(label(0, 228, 'One word = one token', null, { left: 96 }), { on: 1, off: 2, now: ['1@one'], wait: '@example' });
    s += part(arrow('M' + i1.x + ',178 V208', [i1.x, 220], NAVY, { a: 90 }), { on: 2, cls: 'draw keep', wait: '@changes' }) + part(t.strip(i1.x - 120, 258, 236, 1), { on: 2, cls: 'keep', wait: '@list' }) + part(label(0, 258, 'Its numbers', null, { left: i1.x + 146 }), { on: 2, now: ['2@numbers'], wait: '@numbers' });
    s += R2.map(function (r, i) { return part(t.tile(r.x, 390, r.t, { b: i === 5 || i === 1, c: i === 5 ? '#5E9698' : 0 }), { on: 3, now: i === 5 ? ['4@word', '5@token'] : i === 1 ? ['4@bus'] : [], cls: 'keep', wait: L(3, '@bus', 0) + i * 130 }); }).join('');
    s += part(arrow('M' + i2.x + ',418 V448', [i2.x, 460], NAVY, { a: 90 }), { on: 5, cls: 'draw keep', wait: '@start' }) + part(t.strip(i2.x - 120, 498, 236, 1), { on: 5, cls: 'keep', wait: '@same' }) + part(label(0, 498, 'The same numbers', null, { left: i2.x + 146 }), { on: 5, now: ['5@same'], wait: '@same' });
    s += part(label(0, 584, 'What does it mean here? The numbers cannot say it', null, { left: 96 }), { on: 6, now: ['6@cannot'], wait: '@cannot' }) + part(label(0, 584, 'It needs its neighbors', null, { left: 730 }), { on: 6, now: ['6@neighbors'], wait: '@needs' });
    return { s: s };
  };

  // the bars of the time for each guest
  var TIME = { Baker: .12, Plumber: 1, Teacher: .42, Nurse: .14 };
  function times(X, y, o, wt) { return ORD.map(function (g, i) { return part(text(X + 24, y + i * 52 + 8.2, g) + '<rect x="' + (X + 150) + '" y="' + (y + i * 52 - 12) + '" width="' + 280 * TIME[g] + '" height="24" rx="5" fill="' + (g === 'Plumber' ? NAVY : '#A9B5CD') + '"/>', Object.assign({ cls: 'keep' }, o, { wait: wt[i] })); }).join(''); }

  // step 3: the round of Grace
  S[3] = function () {
    var s = '', X = 716, W = 474, E = [-96, -36], hop = function (a) { return t.by(E, a); }, w5 = ORD.map(function (g) { return L(5, '@' + g.toLowerCase(), 350); }), eas = 'cubic-bezier(.4,0,.3,1)';
    s += t.room({ on: 0 }) + ORD.map(function (g) { return t.guest(g, { on: 3, now: ['3@guests', '5@' + g.toLowerCase()].concat(g === 'Plumber' ? ['6@plumber'] : []), wait: L(3, '@four', 0) + ORD.indexOf(g) * 160 }); }).join('');
    s += t.grace(E, { on: 1, off: 4, now: ['1@grace', '2@home'], wait: '@grace' }) + t.grace(E, { on: 4, wait: 0 }, 'gr3');
    s += part(label(0, 626, 'Grace', null, { left: 96 }), { on: 1, now: ['1@grace', '2@know', '4@goes', '6@grace'], wait: '@grace' }) + ORD.map(function (g) { return t.tag(g, { on: 5, now: ['5@' + g.toLowerCase()].concat(g === 'Plumber' ? ['6@plumber'] : []), wait: '@' + g.toLowerCase() }); }).join('');
    s += k.solid(draw('Washer', 950, 330, 2.1, { leak: 1 }), { on: 2, off: 6, now: ['2@washing'], wait: '@washing' }) + part(label(0, 440, 'At home: a leak', null, { left: 860 }), { on: 2, off: 6, now: ['2@leaks'], wait: '@leaks' });
    s += part(label(0, 520, 'Who knows about a leak?', null, { left: 818 }), { on: 2, off: 6, now: ['2@know', '4@hello'], wait: '@know' });
    s += part(k.paper(X, 150, W, 290, 'Time for each talk', NAVY), { on: 6, cls: 'keep', wait: 0 }) + times(X, 246, { on: 6 }, [200, L(6, '@longest', 0), 400, 600]);
    return { s: s, go: { 4: function (mv) { k.fly('gr3', mv, [[0, [0, 0], 1], [L(4, '@goes', 0), [0, 0], 1, eas], [L(4, '@goes', 0) + 1100, hop('Baker'), 1]]); }, 5: function (mv) { var f = [[0, hop('Baker'), 1]]; ['Plumber', 'Teacher', 'Nurse'].forEach(function (g, i) { f.push([Math.max(f[f.length - 1][0] + 10, w5[i + 1] - 500), f[f.length - 1][1], 1, eas], [Math.max(f[f.length - 1][0] + 500, w5[i + 1]), hop(g), 1]); }); k.fly('gr3', mv, f); }, 6: function (mv) { k.fly('gr3', mv, [[0, hop('Nurse'), 1], [300, hop('Nurse'), 1, eas], [1500, hop('Plumber'), 1]]); } } };
  };

  // step 4: the mix
  S[4] = function () {
    var s = '', X = 700, W = 490, R = [['Plumber', 'Buy a new hose', 1, '@buy'], ['Teacher', 'First close the tap', 2, '@close'], ['Baker', 'A little about the day', 3, '@baker'], ['Nurse', 'A little about the day', 3, '@nurse']];
    s += t.room({ on: 0 }) + ORD.map(function (g) { var n = g === 'Plumber' ? ['1@plumber', '4@plumber'] : g === 'Teacher' ? ['2@teacher'] : ['3@' + g.toLowerCase()]; return t.guest(g, { on: 0, now: n }) + t.tag(g, { on: 0, now: n }); }).join('') + t.grace('Plumber', { on: 0, now: ['4@grace', '5@she'] }) + part(label(0, 626, 'Grace', null, { left: 96 }), { on: 0, now: ['4@grace', '5@she'] });
    s += part(k.paper(X, 130, W, 372, 'What Grace takes home', '#B0757C'), { on: 1, cls: 'keep', wait: '@says' }) + R.map(function (r, i) { var y = 234 + i * 70; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 32) + '" width="' + (W - 24) + '" height="64" rx="8"/>' + text(X + 28, y + 8.2, r[0]) + text(X + 146, y - 2, r[1]) + '<rect x="' + (X + 146) + '" y="' + (y + 11) + '" width="' + 300 * TIME[r[0]] + '" height="12" rx="4" fill="' + (i ? '#A9B5CD' : NAVY) + '"/>', { on: r[2], now: i ? [r[2] + r[3]] : ['1@buy', '4@most'], cls: 'keep', wait: r[3] }); }).join('');
    s += part(label(0, 552, 'Question', null, { left: X }) + arrow('M' + (X + 140) + ',552 H' + (X + 190), [X + 202, 552], NAVY) + label(0, 552, 'A mix of answers', null, { left: X + 212 }), { on: 5, now: ['5@mix'], cls: 'draw', wait: '@question' });
    return { s: s };
  };

  // the row of tokens with lines from "it" to each earlier token. Widths = the shares of toy_attention.py
  function looks(y, o) {
    var R = t.row(150, t.TOK, 26), i0 = R[5], W = { card: 7, was: 1.8, declined: 3, because: 1.8 };
    return { R: R, s: R.map(function (r, i) { return part(t.tile(r.x, y, r.t, { b: i === 5, c: i === 5 ? '#5E9698' : 0 }), Object.assign({ on: 0, cls: 'keep' }, o.t && o.t(r.t, i))); }).join(''), arcs: [1, 2, 3, 4].map(function (i, n) { var r = R[i], h = 60 + (5 - i) * 34, x0 = i0.x - 6 - n * 0, d = 'M' + x0 + ',' + (y - 30) + ' C' + (x0 - 10) + ',' + (y - 30 - h) + ' ' + (r.x + 20) + ',' + (y - 30 - h) + ' ' + r.x + ',' + (y - (o.w && r.t === 'card' ? 52 : 44)); return part(arrow(d, [r.x, y - 32], r.t === 'card' ? NAVY : '#8DA3C4', { a: 98, w: o.w ? W[r.t] : 2.4, k: o.w && r.t === 'card' ? 1.8 : 1 }), Object.assign({ cls: 'draw keep' }, o.a(r.t, n))); }).join('') };
  }

  // step 5: the token goes round
  S[5] = function () {
    var s = '', y = 396, A = looks(y, { t: function (q, i) { return { now: q === 'it' ? ['1@token', '5@numbers'] : i < 5 && i ? ['2@' + q].concat(q === 'card' ? ['3@card'] : []) : [] }; }, a: function (q) { return { on: 2, off: q === 'card' ? 3 : 4, wait: '@' + q }; } }), A2 = looks(y, { w: 1, a: function (q) { return { on: q === 'card' ? 3 : 4, wait: q === 'card' ? '@most' : '@little' }; } });
    s += A.arcs + A2.arcs + A.s + part('<rect x="' + (A.R[6].x - A.R[6].w / 2 - 6) + '" y="' + (y - 28) + '" width="300" height="56" fill="#FBFAF7" fill-opacity=".62"/>', { on: 0, cls: 'keep' });
    s += part(label(0, 150, 'Most from “card”', null, { left: 96 }), { on: 3, now: ['3@most'], wait: '@most' }) + part(label(0, 150, 'A little from the others', null, { left: 330 }), { on: 4, now: ['4@little'], wait: '@little' });
    s += part(arrow('M' + A.R[5].x + ',430 V462', [A.R[5].x, 474], NAVY, { a: 90 }), { on: 5, cls: 'draw keep', wait: '@after' }) + part(t.strip(A.R[5].x - 120, 512, 236, 3) + '<rect x="' + (A.R[5].x - 122) + '" y="490" width="112" height="44" rx="5" fill="' + NAVY + '" fill-opacity=".16"/>', { on: 5, cls: 'keep', wait: '@numbers' }) + part(label(0, 512, 'A part of “card”', [A.R[5].x - 128, 512], { right: A.R[5].x - 170, from: [A.R[5].x - 170, 512] }), { on: 5, now: ['5@part'], wait: '@part' });
    s += part(label(0, 584, 'Attention', null, { left: 96 }), { on: 6, now: ['6@attention'], wait: '@attention' });
    return { s: s };
  };

  // step 6: three lists
  S[6] = function () {
    var s = '', Y = [196, 350, 504], N = [['Query', 'it', '3.0, 0.4, 0.0', 2, '@query'], ['Key', 'card', '1.0, 0.0, 0.0', 3, '@key'], ['Value', 'card', '1.0, 0.0', 4, '@value']], W = [['Who knows about a leak?', 2, '@who'], ['I am a plumber', 3, '@plumber'], ['Buy a new hose', 4, '@advice']];
    s += N.map(function (q, i) { var y = Y[i], who = i ? G.Plumber.o : k.CAST.Grace; return k.solid(draw('Figure', 140, y + 52, 1.12, Object.assign({}, who, { flip: 0 })), { on: q[3], now: [q[3] + W[i][2]], wait: i ? 0 : '@grace' }, k.halo(140, y + 52, 32, 15)) + part(label(0, y, W[i][0], null, { left: 196 }), { on: q[3], now: [q[3] + W[i][2]], wait: W[i][2] }); }).join('');
    s += part('<path class="rule" d="M560,120 V590"/>', { on: 1, cls: 'keep', wait: '@three' });
    s += N.map(function (q, i) { var y = Y[i], w0 = L(1, '@three', 0) + i * 260; return part(t.tile(650, y, q[1], { w: 96, b: 1, c: i ? 0 : '#5E9698' }), { on: 1, cls: 'keep', wait: '@token' }) + part(arrow('M704,' + y + ' H906', [918, y], NAVY), { on: 1, cls: 'draw keep', wait: w0 }) + t.nums(1040, y, q[2], { on: 1, now: [q[3] + q[4]], wait: w0 + 200 }, 220) + part('<rect x="' + (808 - k.tw(q[0]) / 2 - 18) + '" y="' + (y - 22) + '" width="' + (k.tw(q[0]) + 36) + '" height="44" rx="8" fill="#FBFAF7"/>', { on: q[3], cls: 'keep', wait: q[4] }) + part(label(808, y, q[0]), { on: q[3], now: [q[3] + q[4]], wait: q[4] }); }).join('');
    s += part(label(0, 590, 'The model learns these lists in its training', null, { left: 650 }), { on: 5, now: ['5@nobody', '6@learns'], wait: '@nobody' });
    return { s: s };
  };

  // the table of steps 7 and 8
  var TX = { tok: 500, key: 640, sc: 860, sh: 960 }, TY = function (i) { return 222 + i * 58; };
  function table(o) { return part('<rect class="sheet" x="476" y="112" width="714" height="382" rx="12"/><path class="rule" d="M496,168 H1170"/>' + text(TX.tok, 150, 'Token', B) + text(TX.key, 150, 'Key', B), Object.assign({ cls: 'keep' }, o)) + t.ROW.map(function (r, i) { return part(text(TX.tok, TY(i) + 8.2, r[0], { s: r[0] === 'it' ? bold : '' }) + text(TX.key, TY(i) + 8.2, r[1].map(function (v) { return v.toFixed(1); }).join(', ')), Object.assign({ cls: 'keep' }, o)); }).join(''); }
  function lit(i, o) { return part('<rect class="hl" x="488" y="' + (TY(i) - 26) + '" width="690" height="52" rx="8"/>', Object.assign({ cls: 'keep' }, o)); }

  // step 7: the scores
  S[7] = function () {
    var s = '', w5 = L(5, '@each', 0), at = [[2, '@score'], [4, '@almost'], [5, w5], [5, w5 + 500], [5, '@itself']], hl = [['2@card'], ['4@was'], [], [], ['5@itself']];
    s += part(text(96, 146, 'Query of “it”', B), { on: 1, cls: 'keep', wait: '@numbers' }) + t.nums(212, 196, '3.0, 0.4, 0.0', { on: 1, now: ['2@query', '6@question'], wait: '@numbers' }, 232) + part(arrow('M340,196 H456', [468, 196], NAVY), { on: 2, cls: 'draw keep', wait: '@compares' });
    s += part('<rect class="sheet" x="476" y="112" width="714" height="382" rx="12"/>', { on: 1, cls: 'keep', wait: '@example' }) + t.ROW.map(function (r, i) { return lit(i, { on: 1, now: hl[i].concat(i === 0 ? ['6@high'] : []) }); }).join('') + table({ on: 1, wait: '@example' }).replace('<rect class="sheet" x="476" y="112" width="714" height="382" rx="12"/>', '') + part(text(TX.sc, 150, 'Score', B), { on: 2, cls: 'keep', wait: '@score' });
    s += t.ROW.map(function (r, i) { return part(text(TX.sc, TY(i) + 8.2, r[2].toFixed(2), { s: bold }), { on: at[i][0], cls: 'keep', wait: at[i][1] }); }).join('');
    s += part(k.paper(96, 264, 330, 230, 'Score of “card”', NAVY), { on: 3, cls: 'keep', wait: 0 }) + [['3.0 × 1.0 = 3.0', '@pairs'], ['0.4 × 0.0 = 0.0', '@pairs+300'], ['0.0 × 0.0 = 0.0', '@pairs+600']].map(function (q, i) { return part(text(122, 360 + i * 34, q[0]), { on: 3, cls: 'keep', wait: q[1] }); }).join('') + part('<path class="rule" d="M122,440 H400"/>' + text(122, 474, '3.0 ÷ 1.73 = 1.73', { s: bold }), { on: 3, cls: 'keep', wait: '@divides' });
    s += part(label(0, 556, 'High score = a good match', null, { left: 476 }), { on: 6, now: ['6@match'], wait: '@high' });
    return { s: s };
  };

  // step 8: the shares
  S[8] = function () {
    var s = '', x = 96, W = 1094, y = 566, at = [[2, '@card'], [4, '@other'], [4, '@declined'], [4, '@other'], [3, '@token']], hl = [['2@card'], ['4@other'], ['4@declined'], ['4@other'], ['3@token']], w1 = L(1, '@shares', 0), sum = t.ROW.reduce(function (a, r) { return a + r[3]; }, 0);
    s += t.ROW.map(function (r, i) { return ''; }).join('') + part('<rect class="sheet" x="476" y="112" width="714" height="382" rx="12"/>', { on: 0, cls: 'keep' }) + t.ROW.map(function (r, i) { return lit(i, { on: 0, now: hl[i] }); }).join('') + table({ on: 0 }).replace('<rect class="sheet" x="476" y="112" width="714" height="382" rx="12"/>', '') + part(text(TX.sc, 150, 'Score', B) + t.ROW.map(function (r, i) { return text(TX.sc, TY(i) + 8.2, r[2].toFixed(2), { s: bold }); }).join(''), { on: 0, cls: 'keep' }) + part(text(TX.sh, 150, 'Share', B), { on: 1, cls: 'keep', wait: '@shares' });
    s += t.ROW.map(function (r, i) { return part('<rect x="' + TX.sh + '" y="' + (TY(i) - 12) + '" width="' + r[3] * 2.4 + '" height="24" rx="5" fill="' + t.COL[r[0]] + '"/>' + text(TX.sh + r[3] * 2.4 + 12, TY(i) + 8.2, r[3].toFixed(1) + '%'), { on: at[i][0], cls: 'keep', wait: at[i][1] }); }).join('');
    s += part(text(96, 146, 'Query of “it”', B), { on: 0, cls: 'keep' }) + t.nums(212, 196, '3.0, 0.4, 0.0', { on: 0 }, 232) + part(arrow('M340,196 H456', [468, 196], NAVY), { on: 0, cls: 'draw keep' });
    s += part(label(0, 290, 'Scores', null, { left: 96 }) + arrow('M206,290 H244', [256, 290], NAVY) + label(0, 290, 'Shares', null, { left: 264 }), { on: 1, now: ['1@shares'], cls: 'draw', wait: '@changes' });
    s += part('<rect x="96" y="' + (y - 20) + '" width="' + W + '" height="40" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.4"/>' + text(96, y - 34, 'Together 100%'), { on: 1, cls: 'keep', wait: '@hundred' });
    t.ROW.forEach(function (r, i) { var w = W * r[3] / sum; s += part('<rect x="' + (x + 1.5) + '" y="' + (y - 18) + '" width="' + (w - 3) + '" height="36" rx="5" fill="' + t.COL[r[0]] + '"/>' + text(x + w / 2, y + 46, r[0], { a: 'middle' }), { on: at[i][0], cls: 'keep', wait: at[i][1] }); x += w; });
    s += k.solid(draw('Figure', 140, 480, 1.12, k.CAST.Grace), { on: 5, now: ['5@grace'], wait: '@grace' }, k.halo(140, 480, 32, 15)) + part(label(0, 420, 'One evening', null, { left: 200 }), { on: 5, now: ['5@evening'], wait: '@evening' });
    return { s: s };
  };
})();
