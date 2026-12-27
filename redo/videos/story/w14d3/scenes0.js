/* Step 1, the opening: Zoe in the office, and beside her the full window of the video call: the interviewer, the spoken words and the shared whiteboard. No panel "Behind the scene": both people see all of it. Zoe draws AI agent, Machine, Customer, and the first payment goes through.
   The interviewer takes the machine away, only its place stays. A new machine comes, knows nothing and pays again. At the title the payment has the same key as before (step 9: the history alone does not save the customer), and the customer pays one time. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, MX = 326, MW = 204, CX = 584, CW = 200, RY = 300, RH = 104, QY = 486;
  var arrow = function (x1, y1, x2, y2) { var v = x1 === x2; return '<path d="M' + x1 + ' ' + y1 + (v ? 'V' + (y2 - 12) : 'H' + (x2 - 12)) + '" stroke="#2E5FB4" stroke-width="5" fill="none"/><path d="' + (v ? 'M' + (x2 - 11) + ' ' + (y2 - 17) + 'h22l-11 16z' : 'M' + (x2 - 17) + ' ' + (y2 - 11) + 'v22l16-11z') + '" fill="#2E5FB4"/>'; };
  var paid = function (T, id, x, y, w, h, red) { return T.g(id, T.bar(id + 'a', x, y, w, h, '', { fill: '#CFE8DF' }) + (red ? T.bar(id + 'r', x, y, w, h, '', { fill: '#F6D5CB' }) : '') + T.row(x, y, h, 'Paid $84.50', 24, { b: 1, w: w, al: 'center' }), x + w / 2, y + h / 2); };
  var free = function (b, T) {
    var V = { x: 72, y: 100, w: 292 }, say = function (id, who, l) { return T.says(id, 380, 94, 428, who, l, { me: who === 'Zoe', h: 108, z: 23 }); };
    return T.win('w', b.x, b.y, b.w, b.h, 'Video call', {}, '') + T.run({ x: 72, y: 106, w: 736 }, '18:20') + T.video(V, ['cu2', 'Zoe'], ['Interviewer', 'Zoe'], { talk: 1 })
      + say('w1', 'Interviewer', ['Draw a platform for AI agents', 'that can pay bills.']) + say('w2', 'Zoe', ['This is my design.', 'It pays the bill of the customer.']) + say('w3', 'Interviewer', ['This machine stopped, one', 'second after the payment.'])
      + '<div class="a hand" style="inset:0">' + T.svg(T.box(72, 214, 736, 446, 14, '#FFFFFF', 1.4)) + T.t(96, 230, 'Shared whiteboard', 22, { c: T.MUT })
        + T.g('l1', T.svg(arrow(272, RY + RH / 2, MX, RY + RH / 2))) + T.g('l2', T.svg(arrow(MX + MW, RY + RH / 2, CX, RY + RH / 2))) + T.bar('a', 96, RY, 176, RH, 'AI agent', { fill: '#C6D9F6', b: 1, z: 26, mid: 1 })
        + T.g('d', T.svg(T.dash(MX, RY, MW, RH, 11, '#A03E28')) + T.g('dt', T.row(MX, RY, RH, 'Stopped', 26, { b: 1, c: T.CLAY, w: MW, al: 'center' })))
        + T.g('c', T.svg(T.box(CX, 254, CW, 196, 13, '#F3F6FB', 1.3)) + T.row(CX, 260, 36, 'Customer', 24, { b: 1, w: CW, al: 'center' })) + T.g('kn', T.t(MX - 40, RY + RH + 14, 'Knows no payment', 23, { c: T.CLAY, b: 1, w: MW + 80, al: 'center' }))
        + paid(T, 'p1', CX + 14, 300, CW - 28, 62) + paid(T, 'p2', CX + 14, 374, CW - 28, 62, 1)
        + T.svg(T.dash(96, QY, 688, 152, 13)) + T.g('q0', T.row(96, QY, 152, 'Questions about the design', 24, { c: T.MUT, w: 688, al: 'center' })) + T.bar('q1', 106, QY + 10, 668, 61, 'The machine stopped. What now?', { fill: '#C6D9F6', b: 1, z: 25, mid: 1 }) + T.bar('q2', 106, QY + 81, 668, 61, 'No answer to this', { fill: '#F6D5CB', c: T.CLAY, b: 1, z: 25, mid: 1 })
        + T.bar('n', MX, RY, MW, RH, 'New machine', { fill: T.BLUE, c: '#fff', b: 1, z: 27, mid: 1 }) + T.bar('m', MX, RY, MW, RH, 'Machine', { fill: T.BLUE, c: '#fff', b: 1, z: 28, mid: 1 }) + '</div>'
      + T.g('pt', T.svg('<path d="M' + (MX + 26) + ' ' + (RY + 74) + 'l0 32l8 -7l5.500 12.500l7 -3l-5.500 -12l10.500 -1.200Z" fill="#fff" stroke="' + T.INK + '" stroke-width="2.2" stroke-linejoin="round"/>' + T.box(MX + 52, RY + 86, 122, 36, 12, T.INK, 1.6, '#fff')) + T.row(MX + 52, RY + 86, 36, 'Interviewer', 21, { c: '#fff', b: 1, w: 122, al: 'center' }));
  };
  // beside the title: the same drawing from top to bottom, and the key between the machine and the customer
  var fin = function (B, T) {
    var x = B.x + 26, w = B.w - 52, y = B.y + 26, cx = x + w / 2;
    return T.svg(arrow(cx, y + 84, cx, y + 112) + arrow(cx, y + 204, cx, y + 232) + arrow(cx, y + 312, cx, y + 340)) + T.bar('fa', x, y, w, 84, 'AI agent', { fill: '#C6D9F6', b: 1, z: 27, mid: 1 }) + T.bar('fm', x, y + 112, w, 92, 'New machine', { fill: T.BLUE, c: '#fff', b: 1, z: 30, mid: 1 })
      + T.g('fd', T.svg(T.dash(x, y + 232, w, 80, 11))) + T.bar('fh', x, y + 232, w, 80, 'Same key: paid', { fill: '#CFE8DF', b: 1, z: 28, mid: 1 })
      + T.svg(T.box(x, y + 340, w, 240, 13, '#F3F6FB', 1.3)) + T.row(x, y + 350, 46, 'Customer', 26, { b: 1, w: w, al: 'center' }) + paid(T, 'f1', x + 18, y + 402, w - 36, 74) + paid(T, 'f2', x + 18, y + 488, w - 36, 74, 1);
  };
  sc = k.scr({ id: 'p1', pair: 'zoe-office', clean: 1, tag: 'Zoe, developer', sad: [4, '@again'], three: [0], off: [6, '@platform'], cue: { want: ['One payment', [3, '@payment']], got: ['Two payments', [5, '@two']] }, ray: [0, ''], shift: { x: 70 }, big: { x: 70 }, free: free, fin: fin });
  // the call: who speaks, and the words
  sc.play('talk0', {}, [[2, '@your', { o: 0 }, 200], [3, '@this', { o: 1 }, 200], [4, '@new', { o: 0 }, 200]]); sc.play('talk1', { o: 0 }, [[2, '@your', { o: 1 }, 200], [2, '@wait', { o: 0 }, 200]]);
  sc.play('w1', {}, [[2, '@your', { o: 0 }, 160]]); sc.play('w2', { in: 1 }, [[2, '@your', {}, 300, -140], [3, '@away', { o: 0 }, 160, -300]]); sc.play('w3', { in: 1 }, [[3, '@this']]);
  // the board: she draws, and the first payment goes through
  sc.play('a', { in: 1 }, [[1, '@draw']]); sc.play('m', { in: 1 }, [[1, '@platform'], [3, '@away', { y: -62 }, 460, 300], [3, '@away', { y: -84, o: 0 }, 240, -160]]); sc.play('c', { in: 1 }, [[1, '@pay']]); sc.play('l1', { o: 0 }, [[1, '@agents', { o: 1 }, 260]]); sc.play('l2', { o: 0 }, [[1, '@bills', { o: 1 }, 260]]);
  sc.play('p1', { x: MX + MW / 2 - CX - CW / 2, y: 21, s: .5, o: 0 }, [[2, '@design', { x: 0, y: 0, s: 1, o: 1 }, 760]]);
  // the interviewer takes the machine away
  sc.play('pt', { x: 180, y: -70, o: 0 }, [[3, '@takes', { x: 0, y: 0, o: 1 }, 520, 260], [3, '@away', { y: -62 }, 460, 300], [3, '@away', { y: -84, o: 0 }, 240, -160]]); sc.play('d', { o: 0 }, [[3, '@away', { o: 1 }, 160, 260], [4, '@new', { o: 0 }, 160, -420]]); sc.play('dt', { o: 0 }, [[3, '@stopped', { o: 1 }, 220], [4, '@new', { o: 0 }, 140, 200]]);
  sc.play('q0', {}, [[3, '@this', { o: 0 }, 200]]); sc.play('q1', { in: 1 }, [[3, '@stopped']]); sc.play('q2', { in: 1 }, [[5, '@no']]);
  sc.play('n', { y: -84, o: 0 }, [[4, '@new', { y: 0, o: 1 }, 480]]); sc.play('kn', { in: 1 }, [[4, '@know']]);
  sc.play('p2', { x: MX + MW / 2 - CX - CW / 2, y: -53, s: .5, o: 0 }, [[4, '@pays', { x: 0, y: 0, s: 1, o: 1 }, 700, 200]]); sc.fade('p2r', 0, [[4, '@again', 1, 260]]);
  // beside the title: the key comes, and the second payment goes
  sc.play('fh', { in: 1 }, [[6, '@keeps', {}, 360]]); sc.play('fd', {}, [[6, '@keeps', { o: 0 }, 160, -300]]); sc.play('f2', {}, [[6, '@work', { x: 60, o: 0 }, 420]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Agent', 'platform'], ['It keeps the work,', 'the secrets and the limits'], { on: 6, wait: '@platform+300' }, '@keeps', 104) + t.promise(92, 462, [['Survive a crash', '@survives'], ['Guard the secrets', '@guards'], ['Stop a run in time', '@stops']], 7) };
  };
})();
