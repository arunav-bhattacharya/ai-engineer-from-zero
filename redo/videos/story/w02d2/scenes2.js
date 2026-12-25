/* Steps 8 to 15 */
(function () {
  var k = KIT, S = k.S, c = k.c2, part = k.part, label = k.label, arrow = k.arrow, text = k.text, note = k.note, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = c.B, FRI = k.LINES.FRI, MON = k.LINES.MON;
  var end = function (x, y, t, b) { return text(x, y, t, { a: 'end', s: b ? 'font-weight:650' : '' }); };

  // step 8: scores, a division, chances. The last row stands there from the start: it is the result of step 7
  S[8] = function () {
    var s = '', X = 96, w = 1094, cx = [530, 838, 1146], y0 = 192, Y = [288, 342, 410, 492], H = [['Temperature 1', '4.0', '3.4', .6, '0.6', '40'], ['Temperature 0.2', '4.0 / 0.2 = 20', '3.4 / 0.2 = 17', 3, '3', '96'], ['Temperature 1.5', '4.0 / 1.5 = 2.7', '3.4 / 1.5 = 2.3', .4, '0.4', '18']];
    var on = [[4, '@score', '@four', '@three', '4@gap', '@gap'], [5, 0, '@divide', '@divide+500', '5@gap', '@gap'], [6, 0, '@divide', '@divide+500', '6@gap', '@gap']];
    s += part(label(0, 132, 'Score', null, { left: X }), { on: 2, now: ['2@score'], wait: '@score' }) + part(arrow('M190,132 H252', [264, 132], NAVY) + label(0, 132, 'Divide by the temperature', null, { left: 276 }), { on: 3, now: ['3@divides'], cls: 'draw', wait: '@divides' }) + part(arrow('M602,132 H662', [674, 132], NAVY) + label(0, 132, 'Chance', null, { left: 686 }), { on: 3, now: ['3@chances'], cls: 'draw', wait: '@turns' });
    s += part('<rect class="sheet" x="' + X + '" y="' + y0 + '" width="' + w + '" height="348" rx="12"/><path class="rule" d="M' + X + ',' + (y0 + 58) + ' H' + (X + w) + ' M' + X + ',376 H' + (X + w) + ' M' + X + ',446 H' + (X + w) + '"/>' + text(X + 28, Y[3] + 8.2, 'Start in 100 tries', B), { on: 0, cls: 'keep' });
    s += part(text(X + 28, Y[0] + 8.2, 'Score of Start') + text(X + 28, Y[1] + 8.2, 'Score of Fresh'), { on: 2, cls: 'keep', wait: '@token' }) + part(text(X + 28, Y[2] + 8.2, 'Gap', B), { on: 4, cls: 'keep', wait: '@gap' });
    H.forEach(function (h, i) {
      var o = on[i], x = cx[i], hw = i ? 220 : 110;
      s += part(end(x, y0 + 38, h[0], 1), { on: 0, cls: 'keep' }) + part(k.hi(x - 110, Y[3], 130) + end(x, Y[3] + 8.2, h[5], 1), { on: 0, now: ['1@one'].concat(i === 1 ? ['5@wins'] : i === 2 ? ['6@win'] : []), cls: 'keep' });
      s += part(k.hi(x - hw + 20, Y[0], hw) + end(x, Y[0] + 8.2, h[1]), { on: i ? o[0] : 2, now: i ? [] : ['4@four'], cls: 'keep', wait: i ? o[2] : '@score' }) + part(k.hi(x - hw + 20, Y[1], hw) + end(x, Y[1] + 8.2, h[2]), { on: i ? o[0] : 2, now: i ? [] : ['4@three'], cls: 'keep', wait: i ? o[3] : '@score+300' });
      s += part('<rect class="bar" x="' + (x - 56 - h[3] * 48) + '" y="' + (Y[2] - 13) + '" width="' + h[3] * 48 + '" height="26" rx="4"/>' + end(x, Y[2] + 8.2, h[4], 1), { on: o[0], now: [o[4]], cls: 'keep', wait: o[5] });
    });
    s += part(note(X, 592, 'Scores calculated from the measured chances. Only the gaps between them count'), { on: 2, cls: 'keep', wait: '@score' });
    return { s: s };
  };

  // step 9: top-p with the measured chances of step 3 (facts/first.json) and of step 5
  S[9] = function () {
    var s = '', X = 96, w = 600, RX = 740, rw = 450, y = function (i) { return 202 + i * 48; }, V = [['Start', 37.4, '37%', '37%'], ['Fresh', 20, '20%', '57%'], ['Today', 13.8, '14%', '71%'], ['Warm', 6.5, '6.5%'], ['Others', 22.3, '22%']], cut = y(2) + 24;
    s += part(k.paper(X, 112, w, 316, 'Chance of the first word', NAVY), { on: 0, cls: 'keep' }) + part(end(X + w - 26, 153, 'Sum', 1), { on: 2, cls: 'keep', wait: '@adds' });
    V.forEach(function (v, i) { s += c.share(X + 28, y(i), 100, 270, v[0], v[1], v[2], { on: 0, now: i < 3 ? ['4@' + v[0].toLowerCase()] : [], cls: 'keep' }); if (v[3]) s += part(end(X + w - 26, y(i) + 8.2, v[3], 1), { on: 2, cls: 'keep', wait: L(2, '@adds', 0) + i * 420 }); });
    s += part('<rect x="' + (X + 10) + '" y="' + (cut + 4) + '" width="' + (w - 20) + '" height="92" fill="#fff" fill-opacity=".72"/>', { on: 5, cls: 'keep', wait: '@other' }) + part('<path d="M' + (X + 12) + ',' + cut + ' H' + (X + w - 12) + '" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 6" stroke-linecap="round"/>', { on: 3, cls: 'keep', wait: '@stops' });
    s += part(label(0, 134, 'top-p = 0.7', null, { left: RX }), { on: 1, now: ['1@top', '4@seventy'], wait: '@top' }) + part(text(RX + 176, 142.2, 'Stop at a sum of 70%'), { on: 3, cls: 'keep', wait: '@number' });
    var grp = function (yy, tt, L2, on, w8) { var at = RX + 20, W = rw - 40, sum = L2.reduce(function (a, q) { return a + q[1]; }, 0); return part(k.paper(RX, yy, rw, 124, tt, GREEN), { on: on, cls: 'keep', wait: 0 }) + L2.map(function (q, i) { var z = W * q[1] / sum, x = at; at += z; return part('<rect class="card" x="' + x + '" y="' + (yy + 62) + '" width="' + z + '" height="44"/>' + text(x + z / 2, yy + 92.2, q[0], { a: 'middle' }), { on: on, cls: 'keep', wait: w8 ? L(on, w8, 0) + i * 160 : 200 }); }).join(''); };
    s += grp(180, 'The group for the first word', V.slice(0, 3), 5, '@three') + grp(326, 'The group after Start', [['your, 91%', 91]], 6, '@your');
    s += part(label(0, 492, 'Sure: a small group', null, { left: RX }), { on: 7, now: ['7@small'], wait: '@small' }) + part(label(0, 492, 'Not sure: a large group', null, { left: X }), { on: 7, now: ['7@large'], wait: '@not' });
    s += part(label(0, 556, 'Change the temperature or top-p, not the two together', null, { left: X }), { on: 8, now: ['8@change'], wait: '@change' });
    s += part(note(X, 618, 'Chances of a small model on a laptop. The 70% is an example'), { on: 0, cls: 'keep' });
    return { s: s };
  };

  // step 10: zero
  S[10] = function () {
    var s = '', X = 96, w = 520, RX = 676, rw = 514, tx = RX + 116, Z = 8.6, i;
    s += part(label(0, 134, 'Temperature', null, { left: X }), { on: 0, now: ['1@temperature'] }) + c.rail(300, 134, 300, [[0, 0], [0, .5], [0, 1]], { on: 0 }) + part(text(300, 172, '0', { a: 'middle', c: 'k' }) + text(450, 172, '1', { a: 'middle', c: 'k' }) + text(600, 172, '2', { a: 'middle', c: 'k' }), { on: 0, cls: 'keep' }) + part('<g id="k9">' + c.knob(0, 0) + '</g>', { on: 0, cls: 'keep plain' });
    s += part(label(0, 230, 'No random pick', null, { left: X }), { on: 2, now: ['2@no'], wait: '@no' }) + part(label(0, 230, 'Always the best token', null, { left: 318 }), { on: 2, now: ['2@best'], wait: '@always' });
    s += part(k.paper(X, 282, w, 296, 'The same line each time', GREEN), { on: 3, cls: 'keep', wait: 0 }) + part(k.hi(X + 14, 374, w - 28) + text(X + 28, 382.2, FRI.join(' ')), { on: 3, now: ['3@line'], cls: 'keep', wait: '@line' });
    for (i = 0; i < 24; i++) s += part('<rect x="' + (X + 28 + (i % 12) * 39) + '" y="' + (420 + Math.floor(i / 12) * 42) + '" width="31" height="31" rx="6" fill="#E4EEE2" stroke="' + GREEN + '" stroke-width="1.4"/><g transform="translate(' + (X + 43 + (i % 12) * 39) + ' ' + (436 + Math.floor(i / 12) * 42) + ') scale(.74)">' + k.tick(-1, 0) + '</g>', { on: 3, cls: 'keep', wait: L(3, '@twenty', 0) + i * 45 });
    s += part(text(X + 28, 548, '24 of 24'), { on: 3, cls: 'keep', wait: '@out' });
    s += c.menu(RX, 112, rw, 176, 'At the door', { on: 0, off: 4 }) + c.write(RX + rw / 2, 196, FRI, { on: 0, off: 4 }) + c.menu(RX, 352, rw, 176, 'At the counter', { on: 0, off: 4, now: ['1@same'] }) + c.write(RX + rw / 2, 436, FRI, { on: 3, off: 4, wait: '@line' }) + part('<text x="' + (RX + rw / 2) + '" y="456" text-anchor="middle" style="fill:#C9D3E6;font-size:40px;font-weight:600">?</text>', { on: 0, off: 3, cls: 'keep' });
    // the first token: its chance moves
    s += part(k.paper(RX, 112, rw, 330, 'Chance of the first token', NAVY), { on: 4, cls: 'keep', wait: 0 });
    var ax = function (v) { return tx + v * Z; };
    s += part([0, 10, 20, 30, 40].map(function (v) { return '<path d="M' + ax(v) + ',194 V378" stroke="#E1DED7" stroke-width="1.4"/>' + text(ax(v), 412, v + '%', { a: 'middle', c: 'k', s: 'font-size:20px' }); }).join(''), { on: 4, cls: 'keep', wait: 100 });
    s += part(text(RX + 28, 248.2, 'Start') + '<rect class="bar" x="' + tx + '" y="222" width="' + 33.9 * Z + '" height="36" rx="4"/>', { on: 4, now: ['4@start', '6@start'], cls: 'keep', wait: '@chance' }) + part('<rect x="' + ax(33.9) + '" y="222" width="' + 3.6 * Z + '" height="36" fill="#fff" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="5 4"/><g id="v9"><path d="M0,214 V266" stroke="' + NAVY + '" stroke-width="3.4" stroke-linecap="round"/></g>', { on: 4, cls: 'keep plain', wait: '@moved' });
    s += part(text(RX + 28, 338.2, 'Fresh') + '<rect class="bar" x="' + tx + '" y="312" width="' + 20 * Z + '" height="36" rx="4"/>', { on: 4, now: ['6@fresh'], cls: 'keep', wait: '@chance+200' });
    s += part(label(0, 482, '34% to 37%', null, { left: RX }), { on: 4, now: ['4@between', '5@moved'], wait: '@thirty' }) + part(label(0, 482, 'The same question', null, { left: RX + 186 }), { on: 5, now: ['5@question'], wait: '@question' });
    s += part(label(0, 540, 'Start stays in front: the line stays the same', null, { left: RX }), { on: 6, now: ['6@changes'], wait: '@front' });
    s += part(note(X, 618, 'Measured on a laptop, 24 tries at temperature 0'), { on: 3, cls: 'keep', wait: '@twenty' });
    var mvv = function (mv, t) { var V = [37.4, 34.5, 36.7, 33.9, 37.5, 34.6, 37.4], K = [[0, [ax(37.4), 0], 1], [t, [ax(37.4), 0], 1, 'ease-in-out']]; V.forEach(function (v, j) { K.push([t + 350 + j * 420, [ax(v), 0], 1, 'ease-in-out']); }); k.fly('v9', mv, K); };
    return { s: s, go: { 0: function () { k.fly('k9', false, [[0, [450, 134], 1]]); }, 1: function (mv) { var t = L(1, '@sets', 0); k.fly('k9', mv, [[0, [450, 134], 1], [t, [450, 134], 1, 'cubic-bezier(.4,0,.3,1)'], [t + 900, [300, 134], 1]]); }, 4: function (mv) { mvv(mv, L(4, '@moved', 0)); }, 5: function (mv) { mvv(mv, 200); } } };
  };

  // step 11: the pie for another table
  S[11] = function () {
    var s = '', X = 730, w = 460, W3 = c.WAY, F = c.F, wy = L(4, '@carries', 0), sm = L(5, '@smells', 0), bx = X + 158;
    s += c.room({ on: 0 }) + c.emma({ on: 0, off: 2, now: ['1@emma'] }) + c.emma({ on: 2, now: ['2@she', '6@emma'], wait: 0 }, 'carry', 'soup') + c.cEmma({ on: 0, now: ['1@emma', '2@she', '6@emma'] });
    s += c.table2({ on: 0 }) + c.waiter('w10', { on: 4, now: ['4@waiter'], wait: 0 });
    s += c.guest({ on: 0, now: ['1@guest', '3@he', '5@he'] }) + c.cGuest({ on: 0, now: ['1@guest', '3@he', '5@he'] }) + c.cTable2({ on: 4, now: ['4@table'], wait: '@another' });
    s += part(k.hi(X, 132, 330) + text(X + 60, 140.2, 'Work day: a short break', B) + c.clock(X + 30, 132, 16, .33), { on: 0, now: ['1@short'], cls: 'keep' });
    s += part(label(0, 196, 'So he takes the soup', null, { left: X }), { on: 1, now: ['1@sure'], wait: '@sure' }) + part('<path class="rule" d="M' + X + ',246 H' + (X + w) + '"/>' + text(X, 288, 'His last ten work days', { c: 'k' }) + ['soup', 'soup', 'soup', 'soup', 'pasta', 'soup', 'soup', 'soup', 'soup', 'soup'].map(function (q, i) { return c.sign(X + 34 + (i % 5) * 90, 338 + Math.floor(i / 5) * 58, q, 1.6); }).join(''), { on: 0, off: 2, cls: 'keep' }) + part(k.cross(X + 290, 196), { on: 5, cls: 'keep', wait: '@orders' });
    s += part(c.sign(X + 92, 356, 'soup', 4.4), { on: 2, off: 3, cls: 'keep', wait: '@bowl' }) + part(label(0, 444, 'Ready before he orders', null, { left: X }), { on: 2, off: 3, now: ['2@before'], wait: '@before' });
    s += part(k.paper(X, 250, w, 238, 'How much he likes it today', NAVY), { on: 3, cls: 'keep', wait: '@today' });
    [['soup', 356, 240, '@soup'], ['pie', 432, 232, '@pie']].forEach(function (d) { s += part(c.sign(X + 46, d[1] + 3, d[0], 1.45) + text(X + 86, d[1] + 8.2, c.DN[d[0]]) + '<rect class="bar" x="' + bx + '" y="' + (d[1] - 17) + '" width="' + d[2] + '" height="34" rx="5"/>', { on: 3, now: ['3' + d[3]].concat(d[0] === 'pie' ? ['5@pie'] : []), cls: 'keep', wait: d[3] }); });
    s += part('<rect x="' + (bx + 228) + '" y="415" width="34" height="34" rx="5" fill="' + NAVY + '"/>', { on: 5, cls: 'keep', wait: '@smells' });
    s += part(label(0, 540, 'He orders the pie', null, { left: X }), { on: 5, now: ['5@pie'], wait: '@orders' }) + part(label(0, 600, 'A soup that nobody ordered', null, { left: X }), { on: 6, now: ['6@soup'], wait: '@bowl' });
    return { s: s, go: { 4: function (mv) { k.fly('w10', mv, [[0, W3[0], 1], [wy, W3[0], 1], [wy + 1300, W3[1], 1], [wy + 2500, W3[2], 1]]); }, 5: function () { k.fly('w10', false, [[0, W3[2], 1]]); } } };
  };

  // step 12: two tokens that are nearly equal
  S[12] = function () {
    var s = '', X = 96, w = 1094, T = ['Our tomato soup begins with heirloom tomatoes harvested at peak ripeness, roasted until their', 'skins crackle and sweet juices pool. We gently sauté them with aromatic herbs'], R = [['like', 306, ['38%', '36%'], 'like thyme and basil, ...', '13 tries', [37.93, 36.25]], ['and', 428, ['33%', '36%'], 'and a whisper of garlic, ...', '7 tries', [33.48, 36.25]]], cx = [390, 690];
    s += part(label(0, 132, 'Model = guest', null, { left: X, icon: 'model' }), { on: 0, now: ['1@model'] }) + c.solo(150, 440, 2.3, { on: 0, off: 3 }, 'pie') + part('<g transform="translate(640 372) scale(1.1)"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net('m11') + '</g>', { on: 0, off: 3, now: ['1@model'] }) + part(text(462, 384, '=', { a: 'middle', s: 'font-size:44px' }), { on: 0, off: 3, cls: 'keep' }) + part(k.msg(806, 318, ['Write about 100 words for the', 'menu of my café: the story', 'of our tomato soup.'], { fill: '#DCE5F4' }).s, { on: 2, off: 3, cls: 'keep', wait: '@asks' }) + part(arrow('M798,372 H764', [752, 372], NAVY, { a: 180 }), { on: 2, off: 3, cls: 'draw keep', wait: '@asks+300' }) + part(label(0, 132, 'About 100 words for the menu', null, { left: 336, icon: 'chat' }), { on: 2, now: ['2@longer'], wait: '@longer' }) + part(label(0, 132, 'Temperature 0', null, { left: 752 }), { on: 2, now: ['2@temperature'], wait: '@temperature' });
    s += part('<rect class="sheet" x="' + X + '" y="168" width="' + w + '" height="86" rx="10"/><rect class="hl" x="' + (X + 8) + '" y="175" width="' + (w - 16) + '" height="72" rx="7"/>' + text(X + 24, 205, T[0]) + text(X + 24, 237, T[1]), { on: 3, now: ['3@first'], cls: 'keep', wait: '@tries' }) + part(note(X + w - 20, 236, '33 tokens', 'end'), { on: 3, cls: 'keep', wait: '@thirty' });
    for (var i = 0; i < 20; i++) s += part('<rect x="' + (X + (i % 10) * 46) + '" y="' + (314 + Math.floor(i / 10) * 46) + '" width="36" height="36" rx="7" fill="#E4EEE2" stroke="' + GREEN + '" stroke-width="1.4"/><g transform="translate(' + (X + 18 + (i % 10) * 46) + ' ' + (332 + Math.floor(i / 10) * 46) + ') scale(.84)">' + k.tick(-1, 0) + '</g>', { on: 3, off: 4, cls: 'keep', wait: L(3, '@always', 0) + i * 30 });
    s += part(label(0, 354, 'The same in all 20 tries', null, { left: 600 }), { on: 3, off: 4, now: ['3@same'], wait: '@same' });
    s += part(text(cx[0], 300, '13 tries', B) + text(cx[1], 300, '7 tries', B), { on: 5, cls: 'keep', wait: '@thirteen' });
    R.forEach(function (r, i) {
      var y = 344 + i * 58; s += part('<rect class="card" x="' + X + '" y="' + (y - 22) + '" width="112" height="44" rx="8"/>' + text(X + 56, y + 8.4, r[0], { a: 'middle' }), { on: 4, now: ['4@equal', i ? '5@second' : '5@first'], wait: L(4, '@tokens', 0) + i * 250 });
      [0, 1].forEach(function (j) { s += part('<rect x="' + cx[j] + '" y="' + (y - 14) + '" width="200" height="28" rx="4" fill="#EEF0F4"/><rect class="bar" x="' + cx[j] + '" y="' + (y - 14) + '" width="' + 2 * r[5][j] + '" height="28" rx="4"/>' + text(cx[j] + 212, y + 8.2, r[2][j]), { on: 5, now: j === i ? [i ? '5@second' : '5@first'] : [], cls: 'keep', wait: (j ? L(5, '@seven', 0) : L(5, '@thirteen', 0)) + i * 150 }); });
    });
    s += part(text(232, 381.2, 'Token 34'), { on: 4, cls: 'keep', wait: '@next' });
    s += part(label(0, 373, 'Nearly equal', null, { left: 1000 }), { on: 4, now: ['4@equal'], wait: '@equal' });
    R.forEach(function (r, i) { var y = 484 + i * 60; s += part('<rect class="card" x="' + X + '" y="' + (y - 23) + '" width="350" height="46" rx="8"/>' + text(X + 18, y + 8.2, '... ' + r[3]) , { on: 6, now: ['6@ways'], wait: L(6, '@texts', 0) + i * 260 }) + part(text(X + 368, y + 8.2, r[4]), { on: 6, cls: 'keep', wait: L(6, '@texts', 0) + i * 260 }); });
    [12, 5, 1, 1, 1].forEach(function (n, i) { s += part(k.page(690 + i * 76, 506, 1.15) + text(690 + i * 76, 570, n, { a: 'middle', c: 'k' }), { on: 6, cls: 'keep', wait: L(6, '@five', 0) + i * 130 }); });
    s += part(label(0, 514, '5 texts', null, { left: 1062 }), { on: 6, now: ['6@five'], wait: '@five' });
    s += part(note(X, 618, 'Measured on a laptop: 20 tries of one question at temperature 0'), { on: 3, cls: 'keep', wait: '@tries' });
    return { s: s };
  };

  // step 13: the batch
  S[13] = function () {
    var s = '', X = 96, y = [176, 236, 296, 356], N = ['Emma', 'Person 2', 'Person 3', 'Person 4'], bx = 300, RX = 640, rw = 550, i;
    s += part('<rect class="sheet" x="' + (bx - 24) + '" y="112" width="320" height="300" rx="14" style="fill:#F6F8FC"/>' + k.icon('serve', bx + 6, 140) + text(bx + 34, 148.2, 'Server', B), { on: 2, cls: 'keep' });
    s += part('<g transform="translate(524 268) scale(.62)"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net('m12') + '</g>', { on: 2, now: ['2@server'] }) + part(text(524, 344, 'Model', { a: 'middle', c: 'k' }), { on: 2, cls: 'keep' });
    N.forEach(function (t, i) { s += part(label(0, y[i], t, null, { left: X, icon: 'chat' }), { on: 2, now: i ? ['2@many', '3@questions', '6@another'] : ['3@questions'], wait: i ? L(2, '@many', 0) + i * 160 : 0 }); });
    s += part('<rect class="card" x="' + (bx - 4) + '" y="166" width="128" height="214" rx="10" style="stroke-dasharray:7 5"/>' + text(bx + 60, 198, 'Batch', { a: 'middle' }), { on: 3, now: ['3@batch'], wait: '@group' }) + part(arrow('M' + (bx + 126) + ',268 H446', [458, 268], NAVY), { on: 3, cls: 'draw keep', wait: '@group' });
    for (i = 0; i < 4; i++) s += part('<rect x="' + (bx + 18) + '" y="' + (214 + i * 38) + '" width="84" height="28" rx="8" fill="' + (i ? '#E2DAEA' : '#DCE5F4') + '" stroke="#8793AC" stroke-width="1.2"/>', { on: 3, cls: 'keep', wait: L(3, '@group', 0) + 200 + i * 150 });
    // when the number moved: 23 runs on the laptop, each one next to the run before it (facts/zero.json)
    var Z = [['After another question', 9, 12, '1@another', 228], ['After the same question', 3, 11, '', 326]];
    s += part(k.paper(RX, 112, rw, 276, 'When did the number move?', '#8793AC') + Z.map(function (r) { var q = text(RX + 28, r[4] + 2, r[0]) + text(RX + rw - 28, r[4] + 2, r[1] + ' of ' + r[2], { a: 'end' }); for (var j = 0; j < r[2]; j++) q += '<rect x="' + (RX + 28 + j * 41.5) + '" y="' + (r[4] + 18) + '" width="34" height="30" rx="6" fill="' + (j < r[1] ? NAVY : '#fff') + '" stroke="#8793AC" stroke-width="1.4"/>'; return q; }).join(''), { on: 0, off: 4, cls: 'keep' });
    s += part('<rect class="ring" x="' + (RX + 14) + '" y="200" width="' + (rw - 28) + '" height="88" rx="10"/>', { on: 1, off: 2, now: ['1@another'], cls: 'keep', wait: '@another' }) + part(note(RX, 420, 'Measured: the chance of Start in 24 runs at temperature 0'), { on: 0, off: 4, cls: 'keep' });
    s += c.laptop(300, 372, 2.2, { on: 0, off: 2, now: ['1@laptop'] }) + part(label(300, 484, "Emma's laptop"), { on: 0, off: 2, now: ['1@laptop'] });
    s += part(note(X, 446, 'The size of the batch changes all the time'), { on: 3, cls: 'keep', wait: '@size' });
    var t = k.tok, R1 = '(' + t.n('0.1') + ' + ' + t.n('0.2') + ') + ' + t.n('0.3'), R2 = t.n('0.1') + ' + (' + t.n('0.2') + ' + ' + t.n('0.3') + ')';
    s += part(label(0, 132, 'Another order', null, { left: RX }), { on: 4, now: ['4@order'], wait: '@order' }) + part(label(0, 132, 'Rounded results', null, { left: RX + 204 }), { on: 4, now: ['4@rounds'], wait: '@rounds' });
    s += k.code(RX, 170, rw, 'Python', [[R1, ['5@add']], ['0.600000000000000<tspan font-weight="700">1</tspan>', ['5@last']], [R2, ['5@different']], ['0.6', ['5@last']]], { on: 4, wait: '@sums', rows: 40 });
    s += part(k.halo(150, 584, 48, 20) + k.draw('Waiter', 150, 584, 1.28, { dish: 'pie' }), { on: 6, now: ['6@pie'], wait: '@pie' }) + part(label(0, 534, 'Question of another person = pie for another table', null, { left: 226 }), { on: 6, now: ['6@question'], wait: '@question' });
    s += part(label(0, 598, '1,000 runs at zero', null, { left: 226 }) + arrow('M446,598 H494', [506, 598], NAVY) + label(0, 598, '80 different answers', null, { left: 518 }), { on: 7, now: ['7@thousand'], cls: 'draw', wait: '@ran' }) + part(note(800, 605, 'Thinking Machines, 2025: Qwen3-235B'), { on: 7, cls: 'keep', wait: '@team' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m12', mv, [L(3, '@group', 900)]); } } };
  };

  // step 14: which model takes a temperature
  S[14] = function () {
    var s = '', X = 96, w = 1094, xs = [X + 28, X + 520], Y = function (i) { return 204 + i * 72; }, R = [['A model on your own computer', 'takes it', 2, '@takes', 1], ['The newest Claude models', 'refuse it: error 400', 3, '@refuse', 0], ['The newest Gemini models', 'ignore it', 4, '@ignore', 0]], nm = ['@model', '@claude', '@gemini'];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + w + '" height="278" rx="12"/><path class="rule" d="M' + X + ',164 H' + (X + w) + '"/>' + text(xs[0], 147, 'Model', B) + text(xs[1], 147, 'What it does with a temperature', B), { on: 0, cls: 'keep' });
    R.forEach(function (r, i) { s += part(k.hi(X + 12, Y(i), w - 24) + text(xs[0], Y(i) + 8.2, r[0]), { on: 0, now: [r[2] + nm[i]], cls: 'keep' }) + part(text(xs[1], Y(i) + 8.2, r[1]) + (r[4] ? k.tick(X + w - 60, Y(i)) : k.xmark(X + w - 60, Y(i))), { on: r[2], cls: 'keep', wait: r[3] }); });
    s += part(label(0, 446, 'temperature = 0.2', null, { left: X, icon: 'code' }), { on: 0, now: ['1@temperature', '5@numbers'] }) + part(arrow('M372,446 H428', [440, 446], NAVY) + label(0, 446, 'Only a model that takes it', null, { left: 452 }), { on: 5, now: ['5@only'], cls: 'draw', wait: '@only' });
    s += part(label(0, 446, 'Also for top-p', null, { left: 830 }), { on: 5, now: ['5@top'], wait: '@top' });
    s += part(label(0, 502, 'effort = low', null, { left: X, icon: 'code' }), { on: 6, now: ['6@effort', '7@effort'], wait: '@effort' }) + part(arrow('M372,502 H428', [440, 502], NAVY) + label(0, 502, 'How hard the model works', null, { left: 452 }), { on: 6, now: ['6@works'], cls: 'draw', wait: '@how' }) + part(label(0, 502, 'Not how random', null, { left: 830 }), { on: 7, now: ['7@random'], wait: '@not' });
    var m = k.msg(X, 540, ['Write one line for my menu board.', 'Warm tone, eight words at most.'], { fill: '#DCE5F4' });
    s += part(m.s, { on: 8, cls: 'keep', wait: '@write' }) + part(label(0, 558, 'Tone and length in the question', null, { left: X + m.w + 60 }) + arrow('M' + (X + m.w + 50) + ',558 H' + (X + m.w + 26), [X + m.w + 14, 558], NAVY, { a: 180 }), { on: 8, now: ['8@tone'], cls: 'draw', wait: '@tone' });
    s += part(note(X + w, 616, 'As of December 2026. Read the page of your model first', 'end'), { on: 3, cls: 'keep', wait: '@claude' });
    return { s: s };
  };

  // step 15: what to do
  S[15] = function () {
    var s = '', RX = 700, w = 490, Y = function (i) { return 212 + i * 54; }, X = 96, bw = 340, y = 548, at, W = 480;
    s += part(k.halo(134, 392, 42, 20) + k.draw('Figure', 134, 392, 1.7, Object.assign({ pose: 'stand' }, k.CAST.Emma)) + label(134, 430, 'Emma'), { on: 0, now: ['1@emma'] });
    s += c.menu(238, 112, bw, 136, 'At the door', { on: 0, now: ['1@friday'] }) + c.write(238 + bw / 2, 187, FRI, { on: 0 }) + c.menu(238, 300, bw, 136, 'At the counter', { on: 0, now: ['1@second'] }) + c.write(238 + bw / 2, 375, FRI, { on: 1, wait: '@copies' });
    s += part(note(RX + 60, 168, 'Kept from Friday') + k.msg(RX + 60, 184, FRI).s, { on: 1, off: 2, cls: 'keep', wait: '@friday' }) + part(arrow('M' + (RX + 180) + ',268 V368 H602', [590, 368], NAVY, { a: 180 }), { on: 1, off: 2, now: ['1@copies'], cls: 'draw', wait: '@copies' });
    s += part(k.paper(RX, 112, w, 250, 'In your code', NAVY), { on: 2, cls: 'keep', wait: 0 });
    [['Save the answer', 1, 2, '@save'], ['Check the meaning', 1, 3, '@meaning'], ['Compare the exact words', 0, 3, '@exact']].forEach(function (r, i) { s += part(k.hi(RX + 14, Y(i), w - 28) + text(RX + 30, Y(i) + 8.2, r[0]) + (r[1] ? k.tick(RX + w - 50, Y(i)) : k.xmark(RX + w - 50, Y(i))), { on: r[2], now: [r[2] + r[3]], cls: 'keep', wait: r[3] }); });
    s += c.solo(116, 604, 1.24, { on: 0, now: ['4@guest'] }, 'soup'); at = 238;
    [['Start', 37.4], ['Fresh', 20], ['Today', 13.8], ['', 28.8]].forEach(function (q, i) { var z = W * q[1] / 100; s += part('<rect class="card" x="' + at + '" y="' + (y - 24) + '" width="' + z + '" height="48"/>' + (q[0] && i < 2 ? text(at + z / 2, y + 8.2, q[0], { a: 'middle' }) : ''), { on: 0, now: i ? [] : ['4@picks'] }); at += z; });
    s += part('<path d="M' + (238 + W * .21) + ',' + (y + 28) + ' l-10,18 h20 Z" fill="' + NAVY + '"/>', { on: 4, cls: 'keep', wait: '@picks' });
    s += part(label(0, 618, 'Changed by the temperature', null, { left: 372 }), { on: 5, now: ['5@temperature'], wait: '@temperature' });
    s += part(label(0, 430, 'Zero is not a promise', null, { left: RX }), { on: 5, now: ['5@zero'], wait: '@zero' });
    s += part(label(0, 548, 'One question, two times', null, { left: 790, icon: 'chat' }), { on: 6, now: ['6@ask'], wait: '@ask' }) + part(label(0, 604, 'Find the first different word', null, { left: 790 }), { on: 6, now: ['6@find'], wait: '@find' });
    return { s: s };
  };
})();
