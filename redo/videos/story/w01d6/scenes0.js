/* Step 1, the opening in three parts: a student at his desk in the night, the phone with the chat bot, and behind the scene the test of the developer as a corridor: each question is a door. The developer opens two doors, both are right, and the change goes out through the door Live.
   The student asks the third question on the phone: nobody opened this door before, and the answer behind it is wrong.
   At the title, an eval opens all the doors and counts the good ones, and the door Live is locked. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, NAMES = ['Late fee', 'Autopay', 'Students', 'Refund', 'Card fee'], BAD = [2, 4];
  // the panel has the shape of its topic: a corridor on two floors. Each question is a door, only two were opened before the change went out through the door Live
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, y = B.y, DW = 116, DH = 184, X = function (i) { return x + 18 + (i % 3) * 150; }, V = function (i) { return y + 142 + Math.floor(i / 3) * 272; };
    var plate = function (i, q, f, c) { return T.svg(T.box(X(i) - 4, V(i) - 46, DW + 8, 34, 4, f, 1.3)) + T.row(X(i) - 4, V(i) - 46, 34, q, 22, { b: 1, c: c, w: DW + 8, al: 'center' }); };
    var leaf = function (i) { var a = X(i) + 8, v = V(i) + 8, w = DW - 16; return T.box(a, v, w, DH - 8, 0, C.mid, 1.4) + [[16, 62], [94, 66]].map(function (q) { return T.box(a + 16, v + q[0], w - 32, q[1], 1, '#D3E0F5', 1.1); }).join('') + d.disc(a + w - 9, v + 87, 5, '#fff', 1.4); };
    var open = function (id, i, f, m) { return T.g(id + i, T.svg(T.box(X(i) + 8, V(i) + 8, DW - 16, DH - 8, 0, f, 1.4) + T.box(X(i) + 8, V(i) + 8, 11, DH - 8, 0, C.mid, 1.4) + d.disc(X(i) + 22, V(i) + 95, 4, '#fff', 1.3) + (m ? T[m](X(i) + DW / 2 + 5, V(i) + 92, 23) : ''))); };
    var frame = function (i) { return T.box(X(i), V(i), DW, DH, 0, '#fff', 1.6); }, a5 = X(5) + 8, v5 = V(5) + 8, lw = DW - 16;
    return T.top('h0', '', 'One new line for the bot') + T.top('ht', '', 'Your test: 2 questions') + T.top('hl', '', 'The change is live') + T.top('h1', '2', 'questions tried') + T.top('h2', '', 'Try all the questions') + T.top('h3', '2', 'questions fail') + T.top('h4', '', 'Stop: not live yet')
      + T.svg([0, 1].map(function (f) { var v = y + 326 + f * 272; return T.box(x, v - 236, B.w, 236, 0, C.pale, 1.6) + T.box(x, v, B.w, 14, 0, C.mid, 1.6) + T.box(x, v - 14, B.w, 14, 0, C.blue, 1.2); }).join(''))
      + NAMES.map(function (q, i) { var b = BAD.indexOf(i) > -1; return plate(i, q, '#fff') + (i === 2 ? T.g('ask', plate(i, q, T.BLUE, '#fff')) : '') + T.svg(frame(i) + leaf(i)) + open('o', i, '#fff') + open(b ? 'b' : 'g', i, b ? C.clay : C.green, b ? 'cross' : 'tick'); }).join('')
      // the door to the users: two leaves, open while the change is live
      + plate(5, 'Live', '#fff') + T.g('lp', plate(5, 'Live', T.BLUE, '#fff')) + T.svg(frame(5) + [0, 1].map(function (q) { return T.box(a5 + q * lw / 2, v5, lw / 2, DH - 8, 0, C.mid, 1.4) + T.box(a5 + q * lw / 2 + 11, v5 + 16, 28, 62, 1, '#fff', 1.1) + T.box(a5 + q * lw / 2 + 8, v5 + 94, 34, 9, 4, '#fff', 1.2); }).join(''))
      + T.g('lo', T.svg(T.box(a5, v5, lw, DH - 8, 0, '#fff', 1.4) + [0, 1].map(function (q) { return T.box(a5 + q * (lw - 11), v5, 11, DH - 8, 0, C.mid, 1.4); }).join('') + d.arrow(a5 + 24, v5 + 88, a5 + lw - 26, v5 + 88, T.BLUE, 5))) + T.g('lk', T.svg(d.lock(a5 + lw / 2, v5 + 88, 1.9)), a5 + lw / 2, v5 + 88);
  };
  sc = k.scr({ id: 'd1', open: 1, pair: 'cu8-room', clean: 1, tag: 'Student', app: 'Chat bot', small: .8, gap: 44, sad: [4, '@made'], three: [1, '@add'], off: [6, '@eval'], cue: { want: ['I do not know', [4, '@knows']], got: ['An invented no', [4, '@made']] }, panel: panel,
    chat: [{ it: ['Hi! How can', 'I help you?'], on: [1, 0] }, { me: ['Do students', 'pay a lower', 'late fee?'], on: [3, '@asks'] }, { it: ['No.'], think: [4, '@bot'], on: [4, '@no'] }, { bad: 'Made up', on: [4, '@made'] }] });
  sc.play('h0', {}, [[2, '@two', { o: 0 }, 180, 80]]); sc.play('ht', { o: 0 }, [[2, '@two', { o: 1 }, 300, -120], [2, '@live', { o: 0 }, 180, 80]]); sc.play('hl', { o: 0 }, [[2, '@live', { o: 1 }, 300, -120], [5, '@not', { o: 0 }, 180, 80]]);
  sc.play('h1', { o: 0 }, [[5, '@not', { o: 1 }, 300, -120], [6, '@eval', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[6, '@eval', { o: 1 }, 300, -200], [6, '@counts', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@counts', { o: 1 }, 300, -200], [7, '@stops', { o: 0 }, 200]]); sc.play('h4', { o: 0 }, [[7, '@stops', { o: 1 }, 300, -200]]);
  // a door opens at its question, then the light in it is green or clay
  var opens = function (i, n, w, d) { sc.play('o' + i, { o: 0 }, [[n, w, { o: 1 }, 220, d]]); };
  opens(0, 2, '@try', 0); opens(1, 2, '@questions', 0); opens(2, 4, '@rule', 0); opens(3, 6, '@asks', 0); opens(4, 6, '@many', 0);
  [['g0', 2, '@both', 0], ['g1', 2, '@right', 0], ['b2', 4, '@made', 0], ['g3', 6, '@asks', -420], ['b4', 6, '@questions', 0]].forEach(function (q) { sc.fade(q[0], 0, [[q[1], q[2], 1, 220, q[3]]]); });
  sc.play('ask', { o: 0 }, [[3, '@asks', { o: 1 }, 260], [6, '@eval', { o: 0 }, 260]]);
  sc.play('lp', { o: 0 }, [[2, '@live', { o: 1 }, 260], [6, '@eval', { o: 0 }, 260]]); sc.play('lo', { o: 0 }, [[2, '@live', { o: 1 }, 260], [6, '@eval', { o: 0 }, 260]]); sc.play('lk', { s: .5, o: 0 }, [[7, '@stops', { s: 1, o: 1 }, 280, -100]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Evals'], ['A test with many questions', 'that counts the right answers'], { on: 6, wait: '@eval+650' }, '@test', 104) + t.promise(92, 400, [['Build one', '@build'], ['Read its score', '@score'], ['Stop a bad change', '@stops']], 7) };
  };
})();
