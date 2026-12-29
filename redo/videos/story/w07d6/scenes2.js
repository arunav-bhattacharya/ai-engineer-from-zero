/* Steps 10 to 16: four cases, the repair, the pull request, the limit, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.ra, q3 = k.b7, w = k.work, u = k.dv, v = k.studio, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, IO = 'ease-in-out', small = k.small, RED = '#C07F6E', put = q3.put, off = q3.off, up = q3.up, CAM = q3.CAM, TX = q3.TX;
  var red = function (s) { return '<tspan fill="#FFA39A">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); }, N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; };

  // step 12: four cases
  S[12] = function () {
    var s = '', X = [336, 768], Y = [164, 392], W = 416, H = 206, C = [[0, 0, 'Repair the prompt', 'Or try a stronger model', 2, '@prompt', RED, 'Answer bad'], [0, 1, 'Repair the search first', 'The model never saw it', 3, '@repair', RED, ''], [1, 1, 'Luck: repair the search', 'Or old knowledge', 4, '@luck', '#CDB88E', ''], [1, 0, 'Keep the question', 'For the next change', 5, '@keep', '#7FA487', '']];
    s += part(text(X[0] + W / 2, 142, 'Answer bad', { a: 'middle', s: B.s }) + text(X[1] + W / 2, 142, 'Answer good', { a: 'middle', s: B.s }) + text(310, Y[0] + H / 2 + 8, 'Search good', { a: 'end', s: B.s }) + text(310, Y[1] + H / 2 + 8, 'Search bad', { a: 'end', s: B.s }), KP({ on: 1, wait: '@side' }));
    s += C.map(function (c) { var x = X[c[0]], y = Y[c[1]]; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="20"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" rx="18"/><rect x="' + (x + 24) + '" y="' + (y + 28) + '" width="56" height="10" rx="5" fill="' + c[6] + '"/>' + text(x + 24, y + 84, c[2], { s: 'font-size:27px;font-weight:700' }) + text(x + 24, y + 122, c[3], { c: 'k' }), KP({ on: c[4], now: c[4] === 3 ? [3, '6@second'] : [c[4]], wait: 0 })); }).join('');
    s += w.who('Jack', 130, 188, 1, { on: 0, now: ['1@now'] }) + part(label(X[0] + W / 2, Y[1] + H - 34, 'The customer is here'), { on: 6, now: ['6@customer'], wait: '@customer' }) + part(label(196, 560, 'Not a larger model'), { on: 6, now: ['6@wrong'], wait: '@larger' });
    return { s: s, dy: 2 };
  };

  // step 13: two repairs, the same questions
  S[13] = function () {
    var s = '', X = 96, W = 672, V = [X + 26, X + 366, X + 520], base = 530, Z = 300, C = [['a11', '0.89', .89, 'slate', 856, 'Today', 0, ''], ['b11', '0.89', .89, 'sky', 990, 'Six texts', 2, '@six'], ['d11', '1.00', 1, 'mint', 1124, 'Meaning', 4, '@first']], CP = function (c) { return P(c[4], base - c[2] * Z / 2); };
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="330" rx="16"/><path d="M' + X + ',166 H' + (X + W) + '" stroke="#DCE5F2" stroke-width="2"/>' + ['The search', 'Recall', 'Place'].map(function (q, i) { return text(V[i], 148, q, { c: 'k' }); }).join(''), KP({ on: 0 }));
    [['Today', 'Four, words and meaning', '94%', '0.89', 0, '', 0, 0, ''], ['Six texts', 'Words and meaning', '97%', '0.89', 2, '@six', 2, 2, '@ninety'], ['Meaning only', 'Four texts', '97%', '1.00', 4, '@only'.replace('only', 'meaning'), 5, 5, '@ninety']].forEach(function (r, i) { var y = 212 + i * 90, o = { on: r[4] === 4 ? 4 : r[4], now: i ? [r[4] === 4 ? 4 : '2@first'] : ['1@same'], wait: i === 2 ? '@uses' : r[5] || 0 }; s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 38) + '" width="' + (W - 20) + '" height="82" rx="12"/>' + text(V[0], y, r[0], B) + text(V[0], y + 32, r[1], { c: 'k' }), KP(o)) + part(text(V[1], y + 14, r[2], { s: 'font-size:28px;font-weight:700' + (i ? ';fill:#4C7A57' : '') }), KP({ on: r[6], wait: r[8] || 0 })) + part(text(V[2], y + 14, r[3], { s: 'font-size:28px;font-weight:700' + (i === 2 ? ';fill:#4C7A57' : '') }), KP({ on: r[7], wait: i === 2 ? '@always' : r[8] || 0 })); });
    s += w.ok(X + W - 36, 400, { on: 6, wait: '@takes' }) + u.duo(X, 466, 324, 'Six texts each time', 'More cost, more to read', { on: 3, now: ['3@cost'], wait: '@cost' }, RED) + u.duo(X + 348, 466, 324, 'Four texts are enough', 'The right one is first', { on: 5, now: ['5@first'], wait: '@four' }, '#7FA487') + part(label(X + W / 2, 602, 'The same eighteen questions each time'), { on: 1, now: ['1@eighteen', '6@repair'].slice(0, 1), wait: '@eighteen' });
    s += part(text(990, 150, 'Place of the first right text', { a: 'middle', s: B.s }), KP({ on: 0 })) + part('<path d="M776,' + (base + 2) + ' H1190" stroke="#B4C1D6" stroke-width="2"/>', KP({ on: 0 })) + v.scene(C.map(function (c) { return v.solid(c[0], c[1], 104, c[2] * Z, c[3], { d: 64, fs: 27, r: 16 }); }).join(''), { on: 0 }, 'c11', CAM) + C.map(function (c) { return part(text(c[4], base + 40, c[5], { a: 'middle', s: B.s }), KP(c[6] ? { on: c[6] === 4 ? 5 : c[6], wait: c[6] === 4 ? '@always' : c[7] } : { on: 0 })); }).join('');
    C[2][6] = 5; C[2][7] = '@always'; var go = {}; N(7).forEach(function (n) { go[n] = function (mv) { C.forEach(function (c) { put(c[0], n >= c[6] ? CP(c) : off(CP(c))); if (n && n === c[6]) v.move(c[0], mv, v.drop(CP(c), L(n, c[7]), 700, 110)); }); if (n === 6) up(mv, 'd11', CP(C[2]), L(6, '@takes')); }; });
    return { s: s, dy: 2, go: go };
  };

  // step 14: the pull request with both numbers
  S[14] = function () {
    var s = '', X = 372, W = 812, V = [X + 26, X + 420, X + 620];
    s += w.phone(88, 106, 250, { on: 0 }, { name: 'Bill app' }) + w.chat(88, 106, 250, [{ me: 1, t: 'How much can I pay at once?', o: { on: 0 } }, { t: 'The most for one payment is $10,000.', o: { on: 1, now: ['1@ten'], wait: '@says' } }]);
    s += part(text(X, 142, 'The search gives the model these texts now', B), KP({ on: 0, off: '2@pull' })) + [['scheduled-payments.md', '“up to 60 days ahead”', []], ['scheduled-payments.md', '“from $1 to $10,000”', ['1@ten']]].map(function (r, i) { return u.duo(X, 170 + i * 120, 520, r[0], r[1], { on: 0, off: '2@pull', now: r[2] }, '#7FA487'); }).join('') + w.pr(X, 106, W, 330, 'Search by meaning only', 101, { on: 2, now: ['2@pull'], wait: '@pull' }) + ['', 'Before', 'After'].map(function (q, i) { return q ? w.txt(V[i], 204, q, { on: 2, wait: '@pull' }, { c: 'k' }) : ''; }).join('');
    [['Search: recall, 18 questions', '94%', '97%', '@recall', 1], ['Answer to the customer', '$5,000', '$10,000', '@answer', 2]].forEach(function (r, i) { var y = 256 + i * 56; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 33) + '" width="' + (W - 24) + '" height="50" rx="9"/>' + text(V[0], y, r[0], B) + text(V[1], y, r[1]) + text(V[2], y, r[2], { s: 'font-weight:650;fill:#4C7A57' }), KP({ on: 2, now: ['2' + r[3]], wait: r[3] })); });
    s += w.txt(V[0], 366, 'Open: cutoff-9pm still misses a text', { on: 3, now: ['3@open'], wait: '@open' }, { c: 'k' }) + w.approved(X + 24, 408, 'teammate approved these changes', { on: 4, now: ['4@approves'], wait: '@approves' });
    s += u.duo(X, 466, 392, 'The larger model', 'Not necessary', { on: 4, now: ['4@larger'], wait: '@larger' }, '#8FA3C2') + u.duo(X + 420, 466, 392, 'evals/testset.jsonl', 'The question stays in it', { on: 5, now: ['5@question', '5@test'], wait: '@question' }, '#7FA487') + part(label(X + W / 2, 606, 'The small model, with the right texts'), { on: 1, now: ['1@small'], wait: '@small' });
    return { s: s, dy: 2 };
  };

  // step 15: the lowest score. The line moves, and the blocks above it go to the model
  S[15] = function () {
    var s = '', h = '', Q = [['Late fee?', .86, 'blue', 222], ['AutoPay?', .79, 'blue', 354], ['Weekends?', .66, 'blue', 486], ['Football?', .44, 'slate', 618]], y = function (f) { return 560 - (f - .3) * 720; }, LX = 430, RX = 800, W = 384, ln = function (f) { return { x: LX, y: y(f), z: 60, rx: -8, ry: -4 }; };
    s += part('<path d="M134,140 V580" stroke="#B4C1D6" stroke-width="2"/>' + [.4, .5, .6, .7, .8].map(function (f) { return text(124, y(f) + 7, f.toFixed(1), { a: 'end', c: 'k', s: 'font-size:20px' }); }).join('') + text(100, 612, 'How similar is the best text? Example scores', { c: 'k' }), KP({ on: 0 }));
    h += Q.map(function (q, i) { return v.solid('q13' + i, q[0], 130, 58, q[2], { d: 48, fs: 21, r: 14 }); }).join('') + v.solid('l13', '', 560, 14, ['#2A3F70', '#1E3566', '#182B55', '#14244A', '#fff'], { d: 40, r: 6 });
    s += v.scene(h, { on: 0 }, 'c13', CAM) + part(label(704, y(.55) - 34, 'Lowest score = the limit'), { on: 3, off: 4, now: ['3@score'], wait: '@lowest' });
    s += part('<rect class="sheet" x="' + RX + '" y="112" width="' + W + '" height="276" rx="16"/>' + text(RX + 24, 150, 'Limit', { c: 'k' }) + text(RX + 110, 150, 'Real', { c: 'k' }) + text(RX + W - 24, 150, 'Strange, no text', { c: 'k', a: 'end' }) + '<path d="M' + RX + ',170 H' + (RX + W) + '" stroke="#DCE5F2" stroke-width="2"/>', KP({ on: 6, wait: '@values' }));
    [['0.40', '18 of 18', '0 of 2'], ['0.60', '18 of 18', '1 of 2'], ['0.70', '15 of 18', '2 of 2']].forEach(function (r, i) { var yy = 222 + i * 66; s += part('<rect class="hl" x="' + (RX + 10) + '" y="' + (yy - 34) + '" width="' + (W - 20) + '" height="54" rx="10"/>' + text(RX + 24, yy, r[0], B) + text(RX + 128, yy, r[1]) + text(RX + W - 48, yy, r[2], { a: 'end' }), KP({ on: 6, now: i === 1 ? ['6@count'] : [], wait: L(6, '@values') + i * 200 })); });
    s += u.duo(RX, 402, W, 'Limit too high', 'Real questions get no text', { on: 4, now: [4], wait: '@high' }, RED) + u.duo(RX, 502, W, 'Limit too low', 'Weak texts go to the model', { on: 5, now: [5], wait: '@low' }, RED) + part(label(RX + W / 2, 250, 'I do not know'), { on: 2, off: '6@values', now: ['2@know'], wait: '@says' }) + w.note(RX + W, 630, 'Real counts from our test set', { on: 6, wait: '@values' }, 'end');
    var pos = function (i) { return P(Q[i][3], y(Q[i][1])); }, go = {}; N(7).forEach(function (n) { go[n] = function (mv) {
      Q.forEach(function (q, i) { put('q13' + i, n >= 1 ? pos(i) : off(pos(i))); }); var f = { 3: .55, 4: .725, 5: .38, 6: .6 }[n]; put('l13', f ? ln(f) : off(ln(.55)));
      if (n === 1) Q.forEach(function (q, i) { v.move('q13' + i, mv, v.drop(pos(i), i === 3 ? L(1, '@football') : 200 + i * 220, 600, 110)); }); if (n === 2) up(mv, 'q133', pos(3), L(2, '@right'));
      if (n === 3) v.move('l13', mv, v.slide(ln(.55), L(3, '@lowest'), 700, -260)); if (n === 4) { v.move('l13', mv, [[0, ln(.55)], [L(4, '@high'), ln(.55), v.IO], [L(4, '@high') + 900, ln(.725)]]); up(mv, 'q132', pos(2), L(4, '@real'), 80); }
      if (n === 5) { v.move('l13', mv, [[0, ln(.725)], [L(5, '@low'), ln(.725), v.IO], [L(5, '@low') + 1000, ln(.38)]]); up(mv, 'q133', pos(3), L(5, '@weak'), 80); } if (n === 6) v.move('l13', mv, [[0, ln(.38)], [L(6, '@try'), ln(.38), v.IO], [L(6, '@try') + 700, ln(.725), v.IO], [L(6, '@try') + 1500, ln(.6)]]);
    }; });
    return { s: s, dy: 2, go: go };
  };

  // step 18: which score, when
  S[18] = function () {
    return { s: u.when([
      ['Search or texts changed?', 'New limit, new pages', 'Yes', 'Run the search score', 'It takes seconds', 1, '@search', 1, '@run', '@fast', GREEN],
      ['Prompt or model changed?', 'The search is the same', 'Yes', 'Run the answer scores', 'Faithful? Correct?', 2, '@prompt', 2, '@need', '@scores', NAVY],
      ['A mistake, and no idea where?', 'As with our customer', 'Yes', 'Start with the search', 'Print the texts', 3, '@know', 3, '@start', '@search', NAVY]
    ]) + part(label(400, 566, 'No search in your app: only answer scores'), { on: 4, now: ['4@no'], wait: '@no' }) + part(label(908, 566, 'Library: Ragas'), { on: 5, now: ['5@ragas'], wait: '@ragas' }), dy: 40 };
  };

  S[19] = function () {
    return { s: u.dos([
      ['Write down the right texts', 'For each test question', 1, '@write', '@each'],
      ['Look at the search first', 'It takes only seconds', 2, '@look', '@because'],
      ['Read each miss', 'Not only the number', 3, '@read', '@misses'],
      ['Show both scores', 'In the pull request', 4, '@both', '@pull']], [
      ['Buy a larger model first', 'Look at the texts before', 5, '@buy', '@before'],
      ['Trust one total score', 'It hides the bad half', 6, '@trust', '@hides'],
      ['Copy the words of the page', 'The search looks too good', 7, '@copy', '@looks']], { second: 5 }), dy: 4 };
  };

  // step 20: the whole picture
  S[20] = function () {
    var s = '', TY = 420, V = [124, 520, 860], BL = [['Question', 'white', 190, 176], ['Search', 'blue', 470, 200], ['AI model', 'violet', 760, 200], ['Answer', 'mint', 1060, 190]], BP = BL.map(function (b) { return P(b[2], 200); });
    s += v.scene(BL.map(function (b, i) { return v.solid('a16' + i, b[0], b[3], 96, b[1], { d: 74, fs: 26, r: 20 }); }).join(''), { on: 0 }, 'c16', CAM) + [[294, 352], [586, 642], [876, 948]].map(function (q) { return w.ar('M' + q[0] + ',200 H' + (q[1] - 14), [q[1], 200], { on: 1, wait: 300 }); }).join('');
    s += part(label(470, 304, 'Recall, precision, place'), { on: 2, now: ['2@texts'], wait: '@score' }) + part(label(910, 304, 'Faithful? Correct?'), { on: 2, now: ['2@answer'], wait: '@score#2' }) + part(label(690, 368, 'Both together: what to repair'), { on: 3, now: ['3@repair'], wait: '@together' });
    s += part(k.paper(96, TY, 1088, 210, 'Your turn: one wrong answer', NAVY), KP({ on: 4, now: [], wait: 0 }));
    [['Wrong answer', 'Up to $5,000', 'Yours', 4, 5, '@wrong'], ['Was the right text there?', 'No', '?', 4, 6, '@right'], ['Repair', 'The search', '?', 4, 6, '@start']].forEach(function (r, i) { s += w.txt(V[i], TY + 100, r[0], { on: r[3], wait: L(4, '@turn') - 300 + i * 80 }, { c: 'k' }) + w.txt(V[i], TY + 142, r[1], { on: r[3], wait: L(4, '@turn') - 100 + i * 80 }) + w.txt(V[i], TY + 184, r[2], { on: r[4], wait: r[5] }, i ? { c: 'badt', s: w.bold } : B); });
    var go = {}; N(7).forEach(function (n) { go[n] = function (mv) { BP.forEach(function (p, i) { put('a16' + i, p); if (n === 1) v.move('a16' + i, mv, v.drop(p, 100 + i * 200, 620, 110)); }); if (n === 2) { up(mv, 'a161', BP[1], L(2, '@search')); up(mv, 'a162', BP[2], L(2, '@model')); } }; });
    return { s: s, dy: 4, go: go };
  };
})();
