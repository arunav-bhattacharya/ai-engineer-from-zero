/* Steps 21 and 25 to 31: the training, the whole sentence, the full job, the limits, when to use embeddings, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.t4, w = k.work, C = k.tokd, KP = t.KP, duo = t.duo, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = 'font-weight:650';
  var NC = '#7FA487', RC = '#C07F6E';

  // step 21: pairs of texts move their places. The dots: start x, y; end x, y; place after "closer" x, y
  var D9 = [[760, 246, 700, 234, 812, 272], [980, 410, 738, 256, 850, 294], [900, 230, 1096, 240, 930, 272], [760, 430, 1060, 270, 896, 302], [1020, 310, 884, 466, 876, 376], [860, 340, 926, 448, 918, 360]];
  S[21] = function () {
    var s = '', PR = [['my card got rejected', 'Payment declined'], ['I forgot my login', 'Reset your password'], ['I have a new home', 'Change your address']], K = ['#4680DB', '#5FAE84', '#9A7FCB'];
    s += w.tag('Who decides this?', 320, 320, { on: 1, off: 2, now: [1], wait: 0 });
    s += w.paper(96, 112, 452, 416, 'Pairs of texts', NAVY, { on: 2, wait: 0 }) + PR.map(function (q, i) { var y = 214 + i * 108; return part('<rect class="hl" x="108" y="' + (y - 28) + '" width="428" height="88" rx="8"/><circle cx="130" cy="' + y + '" r="8" fill="' + K[i] + '"/><circle cx="130" cy="' + (y + 36) + '" r="6.6" fill="#fff" stroke="' + K[i] + '" stroke-width="3"/><path d="M130,' + (y + 8) + ' v20" stroke="' + K[i] + '" stroke-width="2.4"/>' + text(156, y + 8.2, q[0]) + text(156, y + 44.2, q[1]), KP({ on: 2, now: ['2@pairs', '3@pair', '5@pair'], wait: L(2, '@model', 0) + i * 300 })); }).join('');
    s += w.tag('A question and its answer', 322, 570, { on: 3, now: ['3@question'], wait: '@question' });
    s += w.tag('Training', 653, 570, { on: 4, now: ['4@trained'], wait: '@trained' }) + w.tag('A pair: closer', 809, 570, { on: 5, now: ['5@closer'], wait: '@closer' }) + w.tag('Other texts: away', 1014, 570, { on: 5, now: ['5@away'], wait: '@other' });
    s += w.tag('Used in similar ways = near each other', 892, 624, { on: 6, now: ['6@similar'], wait: '@similar' });
    // six blocks on a plate. A full block is the first text of a pair, a white one is the second text; training moves them
    var v = k.studio, d = k.d3, C3 = ['blue', ['#A9DBBF', '#83C8A3', '#64B48A', '#4A9470'], ['#C9B6E8', '#AD93D8', '#9A7FCB', '#7A60AB']], P = { x: 890, y: 326, rx: 16, ry: -10, s: .93 }, loc = function (x, y) { return { x: x - 892, y: y - 320, z: 28 }; };
    var MX = d.plate('d10', 584, 416, '<div class="a" style="left:-266px;top:-194px;font-size:24px;line-height:30px;font-weight:650;white-space:nowrap;color:#1B2438"><span class="t">The places of six texts</span></div>', D9.map(function (q, i) { var c = C3[i >> 1]; return d.piece('d9' + i, 32, 32, 26, 9, i % 2 ? ['#fff', '#fff', '#F4F7FC', v.BLOCK[c] ? v.BLOCK[c][3] : c[3]] : c, i % 2 ? '<div class="a" style="inset:3px;border-radius:7px;border:3.500px solid ' + K[i >> 1] + '"></div>' : ''); }).join(''));
    s += v.scene(MX, { on: 0 }, 'd10s', d.CAM);
    return { s: s, go: d.go(6, function (n) { v.move('d10', false, [[0, P]]); D9.forEach(function (q, i) { v.move('d9' + i, false, [[0, n < 5 ? loc(q[0], q[1]) : loc(q[2], q[3])]]); }); }, {
      1: function () { D9.forEach(function (q, i) { var A = loc(q[0], q[1]), a = 300 + i * 160; v.move('d9' + i, true, [[0, Object.assign({}, A, { z: 260, o: 0 })], [a, Object.assign({}, A, { z: 260, o: 0 }), v.IN], [a + 420, A]]); }); },
      4: function () { var a = L(4, '@changed', 0); D9.forEach(function (q, i) { var A = loc(q[0], q[1]), U = Object.assign({}, A, { z: 58 }); v.move('d9' + i, true, [[0, A], [a, A, v.IO], [a + 240, U, v.IO], [a + 480, A], [a + 900, A, v.IO], [a + 1140, U, v.IO], [a + 1380, A]]); }); },
      5: function () { var a = L(5, '@closer', 100), b = Math.max(L(5, '@away', 200), a + 1200); D9.forEach(function (q, i) { v.move('d9' + i, true, [[0, loc(q[0], q[1])], [a, loc(q[0], q[1]), v.IO], [a + 1100, loc(q[4], q[5])], [b, loc(q[4], q[5]), v.IO], [b + 1200, loc(q[2], q[3])]]); }); }
    }) };
  };

  // step 25: one word, two meanings
  S[25] = function () {
    var s = '', u = function (a, b, c) { return a + '<tspan style="' + bold + ';text-decoration:underline">' + b + '</tspan>' + c; }, row = function (y, tx, v, n, on, a, c) { return part('<rect class="hl" x="96" y="' + (y - 29) + '" width="1088" height="58" rx="8"/>' + text(116, y + 8.2, tx), KP({ on: on, now: [a, '6@' + (on === 4 ? 'other' : 'wrong')], wait: a.slice(1) })) + part('<rect x="560" y="' + (y - 14) + '" width="480" height="28" rx="6" fill="#EEF0F4"/><rect x="560" y="' + (y - 14) + '" width="' + 480 * v + '" height="28" rx="6" fill="' + c + '"/>' + text(1060, y + 8.2, n, { s: bold }), KP({ on: on, wait: '@zero' })); };
    s += part(label(640, 214, 'bank'), { on: 0, now: ['1@word', '2@bank'] }) + w.tag('One word, two meanings', 640, 274, { on: 1, now: ['1@two'], wait: '@two' });
    s += k.solid(draw('RiverBank', 306, 234, 1.4), { on: 1, now: ['2@river', '5@river'], wait: '@two' }) + w.ar('M596,214 H494', [482, 214], { on: 2, wait: '@side' }, NAVY, { a: 180 }) + w.tag('The side of a river', 306, 344, { on: 2, now: ['2@river', '5@river'], wait: '@river' });
    s += k.solid(draw('House', 950, 246, 1.65, { tone: 'teal', sym: 'coin' }), { on: 1, now: ['2@company', '4@account'], wait: '@two+300' }) + w.ar('M684,214 H806', [818, 214], { on: 2, wait: '@company' }) + w.tag('A company for money', 950, 344, { on: 2, now: ['2@company', '4@account'], wait: '@money' });
    s += part('<rect class="hl" x="96" y="384" width="1088" height="52" rx="8"/>' + text(116, 418.2, 'Compare with: I opened a savings account.', { s: bold }), KP({ on: 3, now: ['3@savings'], wait: '@compares' }));
    s += row(478, u('I opened a ', 'bank', ' account.'), .92, '0.92', 4, '4@bank', NAVY) + row(544, u('I sat on the river ', 'bank', '.'), .67, '0.67', 5, '5@river', '#A9B5CD');
    s += w.tag('Compare the scores with each other', 640, 612, { on: 6, now: ['6@compare'], wait: '@compare' });
    return { s: s };
  };

  // steps 26 and 27: four questions at the left, the work at the right
  var LX = 96, LW = 414, LY = 112, RH = 118, PX = 546, PW = 638, QS = [['Where do they go?', 'Into a new column', 'postgres'], ['How do they get there?', 'With a short script', 'python'], ['How to find a page?', 'The highest score first', 'data'], ['Does it work?', 'The test passes', 'pytest']];
  var list = function (rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (4 * RH + 12) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 6 + i * RH;
      if (i) s += part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 14) + '" width="' + (LW - 18) + '" height="' + (RH - 30) + '" rx="9"/><circle cx="' + (LX + 36) + '" cy="' + (y + 40) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 36, y + 48.4, i + 1, { a: 'middle', s: bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += w.txt(LX + 66, y + 48, QS[i][0], { on: r.q[0], wait: r.q[1] }, B) + part(k.icon(QS[i][2], LX + LW - 32, y + 40), KP({ on: r.q[0], wait: r.q[1] })) + w.txt(LX + 66, y + 86, QS[i][1], { on: r.a[0], wait: r.a[1] }, { c: 'k' }) + w.ok(LX + LW - 33, y + 78, { on: r.a[0], wait: r.a[1] }); });
    return s;
  };
  // the lines of an editor window: [html, options, kind, number]
  var file = function (y, name, lines, o, note) { return w.ide(PX, y, PW, 74 + lines.length * 38, name, o, note) + lines.map(function (l, i) { return w.src(PX + 12, y + 78 + i * 38, PW - 24, l[3] === undefined ? i + 1 : l[3], l[0], Object.assign({ on: o.on, off: o.off, wait: o.wait }, l[1]), l[2]); }).join(''); };

  S[26] = function () {
    k.dir = 'help-search';
    var z = [0, 0], X2 = PX + 330, o = { on: 3, off: 6, wait: '@table' }, R = ['Payment declined', 'Order a new card', 'Reset your password'], V = ['0.047, 0.083 ...', '−0.006, −0.008 ...', '−0.010, −0.012 ...'];
    var s = list([{ now: [2], q: [1, '@four'], a: [3, '@column'] }, { now: [5], q: [1, '@four+300'], a: [6, '@script'] }, { q: [1, '@four+600'], a: [99, 0] }, { q: [1, '@four+900'], a: [99, 0] }]);
    s += w.who('Emma', PX + 130, 420, 1.7, { on: 0, off: 3, now: [1] }) + w.issue(PX + 236, 160, PW - 236, 236, 'Help finds nothing', 118, { on: 0, off: 3, now: ['1@search'] }, { repo: 'card-app / help' }) + w.comment(PX + 252, 294, PW - 268, 'customer', [['A shop refused my card.']], { on: 0, off: 3 });
    s += w.win(PX, 112, PW, 266, 'Table: help_pages', 'postgres', { on: 3, off: 6, now: ['3@table'], wait: '@table' }) + w.txt(PX + 26, 202, 'title', o, B);
    s += part('<rect class="hl" x="' + X2 + '" y="172" width="' + (PW - 344) + '" height="192" rx="9"/><rect x="' + X2 + '" y="172" width="' + (PW - 344) + '" height="192" rx="9" fill="none" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="7 6"/>' + text(X2 + 14, 202, 'embedding', B), KP({ on: 3, off: 6, now: ['3@column'], wait: '@column' }));
    R.forEach(function (r, i) { s += part('<path d="M' + (PX + 20) + ',' + (222 + i * 48) + ' H' + (X2 - 14) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP(o)) + w.txt(PX + 26, 254 + i * 48, r, o) + w.txt(X2 + 14, 254 + i * 48, 'empty', { on: 3, off: 6, wait: '@column+300' }, { c: 'k' }); });
    s += file(402, 'add_column.sql', [[C.k('ALTER TABLE') + ' help_pages'], ['  ' + C.k('ADD COLUMN') + ' embedding ' + C.f('vector') + '(' + C.n('768') + ');', { now: ['4@lists'] }]], { on: 4, off: 6, wait: 0 }) + part(k.icon('postgres', PX + 18, 590) + text(PX + 44, 598.2, 'Postgres with pgvector'), KP({ on: 4, off: 6, wait: '@pgvector' }));
    // the script, its run, and one row of the table
    s += file(112, 'embed_pages.py', [[C.k('for') + ' id, title, body ' + C.k('in') + ' pages:'], ['    page = ' + C.s('f"search_document: ') + '{title}. {body}' + C.s('"')], ['    numbers = ' + C.f('embed') + '(page)', { now: ['6@gives'] }], ['    db.' + C.f('execute') + '(SAVE, (numbers, id))', { now: ['6@saves'] }]], { on: 6, wait: 0 });
    s += w.term(PX, 360, PW, 132, 'Terminal', { on: 7, wait: 0 }) + w.typ('ty26', PX + 12, 430, PW - 24, '$ uv run python embed_pages.py', { on: 7, now: ['7@starts'], wait: 0 }, 120, 43) + w.cmd(PX + 12, 468, PW - 24, '6 pages, 768 numbers for each page', { on: 7, now: ['7@six'], wait: '@six' });
    s += duo(PX, 516, PW, 'Payment declined', '0.047, 0.083, −0.126 ... 768 numbers', { on: 7, now: ['7@numbers'], wait: '@pages' }, NC, {});
    return k.typed({ s: s, dy: 2 }, 7);
  };

  S[27] = function () {
    k.dir = 'help-search';
    var z = [0, 0], s = list([{ q: z, a: z }, { q: z, a: z }, { now: [1], q: z, a: [4, '@first'] }, { now: [5], q: z, a: [7, '@passes'] }]);
    s += file(112, 'search.sql', [[C.k('SELECT') + ' title ' + C.k('FROM') + ' help_pages', { now: ['2@query'] }], [C.k('WHERE') + ' ' + C.f('to_tsvector') + '(title || ' + C.s("' '") + ' || body)', { now: ['3@old'] }, 'del'], ['   @@ ' + C.f('plainto_tsquery') + '(%(question)s)', { now: ['3@old'] }, 'del'], [C.k('ORDER BY') + ' embedding &lt;=&gt; %(numbers)s', { on: 3, wait: '@new', now: ['3@new'] }, 'add', 2], [C.k('LIMIT') + ' ' + C.n('3'), { on: 3, wait: '@new', now: ['3@new'] }, 'add', 3]], { on: 0, off: 5 });
    s += w.win(PX, 402, PW, 208, 'The first three pages', 'data', { on: 4, off: 5, wait: 0 }) + [['Payment declined', '0.65'], ['Order a new card', '0.60'], ['Pay your bill', '0.58']].map(function (r, i) { return w.row(PX, 494 + i * 48, PW, r[0], r[1], { on: 4, off: 5, now: i ? [] : ['4@payment'], wait: L(4, '@first', 0) + i * 250 }); }).join('');
    s += file(112, 'test_search.py', [[C.k('def') + ' ' + C.f('test_card_rejected') + '():'], ['    asked = ' + C.s('"my card got rejected in a shop"'), { now: ['6@words'] }], ['    best = ' + C.f('search') + '(asked)[' + C.n('0') + ']'], ['    ' + C.k('assert') + ' best[' + C.n('0') + '] == ' + C.s('"Payment declined"'), { now: ['6@find'] }]], { on: 5, wait: '@search' });
    s += w.term(PX, 360, PW, 132, 'Terminal', { on: 6, wait: '@must' }) + w.typ('ty27', PX + 12, 430, PW - 24, '$ uv run pytest', { on: 6, now: [], wait: '@must' }, L(6, '@must', 0) + 350, 45) + w.cmd(PX + 12, 468, PW - 24, '1 passed', { on: 7, now: ['7@passes'], wait: '@passes' });
    s += w.pr(PX, 514, 470, 108, 'New search', 119, { on: 7, now: ['7@pull'], wait: '@pull' }) + w.ok(PX + 36, 592, { on: 7, wait: '@request' }) + w.txt(PX + 60, 600, 'All tests pass', { on: 7, wait: '@request' }) + w.who('Max', PX + 560, 574, .8, { on: 7, now: ['7@teammate'], wait: '@teammate' }, { flip: 1 }, 'Teammate');
    return k.typed({ s: s, dy: 2 }, 7);
  };

  // step 28: two pairs on one scale
  S[28] = function () {
    var s = '', W = 532, pr = function (x, a, b, v, n, on, wa, wb, tx, bad, o3) { return part('<rect class="sheet" x="' + x + '" y="112" width="' + W + '" height="238" rx="12"/>' + text(x + 26, 156, a) + text(x + 26, 196, b), KP({ on: 1, now: [on], wait: on === 2 ? '@two' : '@two+500' })) + part('<rect class="hl" x="' + (x + 14) + '" y="222" width="' + (W - 28) + '" height="50" rx="8"/><rect x="' + (x + 26) + '" y="234" width="400" height="26" rx="6" fill="#EEF0F4"/><rect x="' + (x + 26) + '" y="234" width="' + 400 * v + '" height="26" rx="6" fill="' + NAVY + '"/>' + text(x + W - 26, 255, n, { a: 'end', s: bold }), KP({ on: on, now: [on + '@zero'], wait: '@zero' })) + (bad ? w.no(x + 38, 310, o3) : w.ok(x + 38, 310, o3)) + w.txt(x + 64, 318, tx, o3, bad ? w.BAD : w.G); };
    s += w.who('Emma', 176, 560, 1.5, { on: 0, now: ['1@emma'] }) + part(k.bubble(244, 392, 'Can I trust a high score?', 180), KP({ on: 1, off: 6, now: ['1@trust'], wait: '@trust' }));
    s += pr(96, 'My payment went through.', 'My payment did not go through.', .98, '0.98', 2, '@my', '@did', 'The opposite meaning', 1, { on: 3, wait: '@opposite' }) + pr(652, 'Pay my bill.', 'Settle my card balance.', .76, '0.76', 4, '@pay', '@settle', 'The same meaning', 0, { on: 5, wait: '@same' });
    s += duo(330, 404, 412, 'A high score says', 'The same topic', { on: 6, off: 8, now: ['6@topic'], wait: '@high' }, NC, {}, { on: 6, off: 8, wait: '@topic' }) + duo(772, 404, 412, 'It does not promise', 'The same meaning', { on: 7, off: 8, now: ['7@promise'], wait: '@promise' }, RC, {}, { on: 7, off: 8, wait: '@meaning' }) + duo(330, 522, 854, 'For a help search', 'The same topic is often enough', { on: 7, off: 8, now: ['7@help'], wait: '@help' }, NAVY, {}, { on: 7, off: 8, wait: '@topic' });
    // the small table of the three topics comes back: the two sentences have the same list
    var n = k.nums, T = n.table({ x: 330, y: 372, w: 854, head: 50, rh: 54, cols: [{ t: 'Text', x: 24 }, { t: 'Payment', x: 440, w: 96, c: n.C.teal }, { t: 'Login', x: 576, w: 96, c: n.C.ochre }, { t: 'Food', x: 712, w: 96, c: n.C.violet }], rows: ['My payment went through.', 'My payment did not go through.'] }), o8 = { on: 8, wait: 0 };
    s += T.sheet(o8) + T.names(o8, [['8@both', '9@lists'], ['8@both', '9@lists']]) + T.heads(o8) + [0, 1].map(function (r) { return T.chip(r, 1, 1, { on: 8, wait: L(8, '@one', 0) + r * 200 }) + T.chip(r, 2, 0, { on: 8, wait: L(8, '@at', 0) + 300 + r * 200 }) + T.chip(r, 3, 0, { on: 8, wait: L(8, '@at', 0) + 500 + r * 200 }); }).join('') + w.ltag('No topic for “not”', 354, 588, { on: 9, now: ['9@not'], wait: '@no' }) + w.ltag('The same list for both', 640, 588, { on: 9, now: ['9@same'], wait: '@lists' });
    return { s: s, dy: 4 };
  };

  // step 29: three questions, and the best choice at the right
  S[29] = function () {
    var s = '', X = 150, W = 474, RX = 756, RW = 428, Y = [122, 294, 466], P = [
      ['Do people type an exact code?', 'A payment number, for example', 'Search by words', 'It finds the exact code', 2, 3, '@payment', '@words', '@finds', NC],
      ['Do they use their own words?', 'my card got rejected in a shop', 'Embeddings', 'As in the help search of Emma', 4, 5, '@words', '@embeddings', '@emma', NAVY],
      ['Do your users do both?', 'Codes and own words', 'The two searches together', 'See the lesson Hybrid search', 6, 7, '@both', '@use', '@lesson', NC]];
    P.forEach(function (r, i) {
      var y = Y[i], g = { on: r[5], now: [r[5]], wait: r[7] };
      s += t.num(112, y + 47, i + 1, { on: i ? 1 : 0, now: [r[4]], wait: i ? '@three+' + i * 250 : 0 }) + duo(X, y, W, r[0], r[1], { on: i ? 1 : 0, now: [r[4]], wait: i ? '@three+' + i * 250 : 0 }, '#8DA3C4', 0, { on: i ? 1 : 0, wait: i ? '@three+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[9] === NAVY ? NAVY : GREEN) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += duo(RX, y, RW, r[2], r[3], g, r[9], {}, { on: r[5], wait: r[8] });
      if (i < 2) s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], { on: P[i + 1][4], now: [], wait: 0 }, '#8793AC', { a: 90 }) + w.txt(X + 82, y + 142, 'Next question', { on: P[i + 1][4], wait: 0 }, { c: 'k' });
    });
    return { s: s, dy: 10 };
  };

  // step 30: two columns. Each rule has its reason under it
  S[30] = function () {
    var s = w.tag('Wrong results, and no error message', 918, 300, { on: 0, off: 6, now: ['1@wrong'] }), W = 532, X = [96, 652], Y = 110, HD = 56, H = 114, CO = [['Do', '#E3EFE3', [
      ['Use one model for both', 'The pages and the questions', 2, '@same', '@pages'],
      ['Save the name of the model', 'You know what made the numbers', 3, '@name', '@know'],
      ['Make new numbers for a new text', 'Old numbers show the old text', 4, '@text', '@make'],
      ['Test with real questions', 'Write down the right page for each', 5, '@test', '@write']]],
      ['Do not', '#F6E9E3', [
      ['Mix the numbers of two models', 'Each model has its own map', 6, '@mix', '@map'],
      ['Copy a lowest score from a blog', 'Each model gives other scores', 7, '@copy', '@gives'],
      ['Trust a score for “not”', 'Or for an amount of money', 8, '@trust', '@amount'],
      ['Send private texts out', 'Ask your company first', 9, '@send', '@company']]]];
    CO.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? 6 : 1, wait: j ? 0 : '@rules' }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: r[2], wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 31: the pages and the question go the same way, and then the project of the viewer
  S[31] = function () {
    var s = '', Y = [176, 300], bl = function (x, y, wd, a, o, sg, f) { return w.block(x, y - 30, wd, 60, a, f ? f[0] : '#EDF1F8', f ? f[1] : '#8DA3C4', o, sg); }, A = 96, AW = 1088, TY = 410, V = [A + 28, A + 300, A + 900];
    s += part('<rect class="hl" x="308" y="106" width="206" height="264" rx="18"/><rect class="sheet" x="314" y="112" width="194" height="252" rx="14"/>' + text(411, 308, 'Embedding', { a: 'middle', s: bold }) + text(411, 337, 'model', { a: 'middle', s: bold }), KP({ on: 1, now: ['2@embedding', '3@model'], wait: 0 })) + part('<g transform="translate(411 204) scale(.86)">' + k.known('llm', 0, 0, 104) + '</g>', KP({ on: 0 }));
    s += part('<rect class="hl" x="776" y="106" width="176" height="264" rx="18"/><rect class="sheet" x="782" y="112" width="164" height="252" rx="14"/>' + k.logo('postgres', 864, 204, 64) + text(864, 308, 'Database', { a: 'middle', s: bold }) + text(864, 337, 'Postgres', { a: 'middle' }), KP({ on: 1, now: ['2@database', '4@database'], wait: 300 }));
    s += bl(96, Y[0], 164, 'Help pages', { on: 2, now: ['2@page'], wait: 0 }) + bl(560, Y[0], 170, '768 numbers', { on: 2, now: ['2@numbers'], wait: '@numbers' }) + bl(96, Y[1], 164, 'Question', { on: 3, now: ['3@customer'], wait: 0 }, '', ['#DCE8FC', '#4680DB']) + bl(560, Y[1], 170, '768 numbers', { on: 3, now: ['3@numbers'], wait: '@numbers' }, '', ['#DCE8FC', '#4680DB']);
    [[266, 290, '@turns'], [514, 536, '@turns+400'], [736, 758, '@saves']].forEach(function (a, j) { s += w.ar('M' + a[0] + ',' + Y[0] + ' H' + a[1], [a[1] + 12, Y[0]], { on: 2, wait: a[2] }); });
    [[266, 290, '@turns'], [514, 536, '@turns+400']].forEach(function (a) { s += w.ar('M' + a[0] + ',' + Y[1] + ' H' + a[1], [a[1] + 12, Y[1]], { on: 3, wait: a[2] }); });
    s += w.ar('M736,' + Y[1] + ' H758', [770, Y[1]], { on: 4, wait: 0 }) + w.ar('M952,238 H970', [982, 238], { on: 4, now: ['4@finds'], wait: '@finds' }, GREEN);
    s += w.win(990, 140, 194, 196, 'Card app', 'chat', { on: 4, now: ['4@app'], wait: '@nearest' }) + w.txt(1008, 238, 'Payment', { on: 4, wait: '@page' }, B) + w.txt(1008, 268, 'declined', { on: 4, wait: '@page' }, B) + w.ok(1026, 304, { on: 5, wait: '@finds' }) + w.txt(1050, 312, 'Found', { on: 5, wait: '@finds' }, w.G);
    s += w.tag('Issue 118: closed', 1087, 376, { on: 5, now: ['5@closes'], wait: '@closes' });
    s += w.paper(A, TY, AW, 212, 'Your turn: one text, two questions', NAVY, { on: 6, wait: 0 });
    [['The text', 'One page of your project', '', '@text'], ['Question 1', 'With the words of the text', '?', '@two'], ['Question 2', 'With other words', '?', '@questions']].forEach(function (r, i) { var y = TY + 100 + i * 42; s += w.txt(V[0], y, r[0], { on: 6, wait: r[3] }, { c: 'k' }) + w.txt(V[1], y, r[1], { on: 6, wait: r[3] }) + (i ? w.txt(V[2], y, 'Score: ?', { on: 7, wait: L(7, '@score', 0) + i * 300 }, B) : ''); });
    return { s: s, dy: 6 };
  };
})();
