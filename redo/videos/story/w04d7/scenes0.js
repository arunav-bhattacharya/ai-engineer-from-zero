/* Step 1, the opening in three parts: a customer at the laptop, the window of the support app, and behind the scene a sorting machine: the AI model on its track, three chutes, and the bins Fees, Fraud and Passwords. The ticket "Email changed" goes past Fraud, falls into Passwords and waits there as the last one.
   Then it turns red, and a dashed line shows its empty place in Fraud. At the title a rule brings it into the right bin. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the panel is a sorting machine from the front: the AI model with its track and rollers, three chutes, three bins. The ticket is read at the left end of the track. OV = above the bin (from the read place), DN = down in the bin
  var BIN = [[0, 74, 'Fees'], [82, 124, 'Fraud'], [214, 136, 'Passwords']], CW = 112, CH = 58, MID = function (i) { return BIN[i][0] + BIN[i][1] / 2; }, OV = function (i) { return MID(i) - 70; }, DN = function (n) { return 370 - n * 64; };
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = 350, y = B.y + 100, ty = y + 50, top = y + 244, bot = y + 526;
    var card = function (id, i, v, s, fill, b) { var u = x + MID(i) - CW / 2; return T.g(id, T.svg(d.box(u, v, CW, CH, 4, fill, 1.3)) + (s ? T.t(u, v + 6, s, 20.5, { w: CW, al: 'center', lh: 1.12, b: b || 0 }) : '')); }, me = function (id, fill) { return T.g(id, T.svg(d.box(x + 14, ty, CW, CH, 4, fill, 1.5))); };
    return T.top('h1', '', 'One box for each') + T.top('h2', '', 'Nobody hurries', T.CLAY) + T.top('h3', '', 'This is fraud', T.CLAY) + T.top('h5', '', 'One label for each') + T.top('h4', '', 'The right box')
      + T.svg(BIN.map(function (q) { var u = x + q[0], m = u + q[1] / 2, c = Math.min(q[1] - 10, CW + 6) / 2; return d.box(m - c, y + 140, 2 * c, 98, 0, d.c.pale, 1.4) + d.line('M' + (m - c + 7) + ' ' + (y + 166) + 'v62M' + (m + c - 7) + ' ' + (y + 166) + 'v62', '#BFD0EE', 1.4) + d.box(m - c - 4, y + 226, 2 * c + 8, 10, 2, d.c.mid, 1.2) + d.shape('M' + u + ' ' + top + 'V' + bot + 'H' + (u + q[1]) + 'V' + top + 'h-5V' + (bot - 44) + 'H' + (u + 5) + 'V' + top + 'Z', d.c.mid, 1.4) + d.box(u + 5, top + 6, q[1] - 10, bot - 50 - top, 0, '#fff', 0); }).join('')
        + d.box(x, y, w, 154, 8, d.c.deep, 1.8) + d.box(x + 8, y + 44, w - 16, 70, 3, '#fff', 1.3) + d.many(15, function (i) { return d.disc(x + 22 + i * (w - 44) / 14, y + 134, 8, '#fff', 1.3) + d.disc(x + 22 + i * (w - 44) / 14, y + 134, 1.8, d.c.ink, 0); }))
      + T.row(x + 16, y + 2, 42, 'AI model', 24, { b: 2, c: '#fff' }) + T.g('rule', T.row(x + w - 176, y + 2, 42, 'with your rules', 21, { w: 160, al: 'right', c: '#fff' }))
      + BIN.map(function (q) { return T.row(x + q[0], bot - 44, 44, q[2], q[0] > 200 ? 20.5 : 21.5, { b: 1, w: q[1], al: 'center' }); }).join('')
      + T.g('gap', T.svg('<rect x="' + (x + MID(1) - CW / 2 + 1) + '" y="' + (ty + DN(0) + 1) + '" width="' + (CW - 2) + '" height="' + (CH - 2) + '" rx="4" fill="#F6D5CB" fill-opacity=".4" stroke="#B24A31" stroke-width="2.4" stroke-dasharray="9 7"/>'))
      + card('o0', 2, ty + DN(0), 'Forgot my<br>password', d.c.blue) + card('o1', 2, ty + DN(1), 'No login<br>code', d.c.blue)
      + T.g('k', me('k0', '#C6D9F6') + me('k1', d.c.clay) + me('k2', d.c.green) + T.t(x + 14, ty + 6, 'Email<br>changed', 20.5, { b: 2, w: CW, al: 'center', lh: 1.12 }), x + 70, ty + CH / 2);
  };
  sc = k.scr({ id: 'q1', open: 1, pair: 'cu3-desk', clean: 1, title: 'Support app', tag: 'Customer', sad: [4, '@stranger'], three: [0], off: [5, '@program'], cue: { want: ['Fraud: help at once', [4, '@fraud']], got: ['Passwords: it waits', [3, '@waits']] }, ray: [1, '@writes'], panel: panel,
    body: function (b, T) { return T.svg(T.box(b.x, b.y + b.h - 46, b.w, 46, 23, '#fff', 1.2)) + T.row(b.x + 22, b.y + b.h - 46, 46, 'Message', 20.5, { c: T.MUT }); },
    x: 440, wide: 332, panelWidth: 350, shift: { x: 96 }, big: { x: 0 }, fade: 580, end: { x: 726, y: 0, s: 1 },
    chat: [{ from: 'Support app', it: ['Hello! How can', 'we help you?'], on: [0, 0] }, { me: ['Someone changed', 'my email. Now I', 'cannot log in.'], on: [1, '@someone'] }, { from: 'Support app', it: ['We have your ticket.', 'Please wait.'], on: [3, '@waits'] }, { bad: 'Account stolen', on: [4, '@stranger'] }] });
  sc.play('h1', {}, [[3, '@nobody', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[3, '@nobody', { o: 1 }, 300, -200], [4, '@fraud', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[4, '@fraud', { o: 1 }, 300, -200], [5, '@program', { o: 0 }, 160]]); sc.play('h5', { o: 0 }, [[5, '@gives', { o: 1 }, 300, -200], [6, '@rules', { o: 0 }, 200]]); sc.play('h4', { o: 0 }, [[6, '@rules', { o: 1 }, 300, -200]]);
  sc.play('k', { x: -14, o: 0 }, [[1, '@email', { x: 0, o: 1 }, 400], [2, '@puts', { x: OV(1) }, 520], [2, '@wrong', { x: OV(2) }, 440, 500], [2, '@wrong', { y: DN(2) }, 560, 40], [6, '@rules', { y: 0 }, 420, 0], [6, '@rules', { x: OV(1) }, 340, -430], [6, '@rules', { y: DN(0) }, 560, -780]]);
  sc.fade('k1', 0, [[4, '@fraud', 1], [6, '@rules', 0, 300, -480]]); sc.fade('k2', 0, [[6, '@rules', 1, 300, -480]]); sc.fade('gap', 0, [[4, '@is', 1, 300, -500], [6, '@rules', 0, 200, -1000]]); sc.fade('rule', 0, [[6, '@rules', 1]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 92, ['Classifier'], ['It gives each text one label', 'from a fixed set'], { on: 5, wait: '@classifier' }, '@gives', 104) + t.promise(92, 400, [['Write rules for the labels', '@rules'], ['Test them', '@test'], ['Count the dangerous mistakes', '@dangerous']], 6) };
  };
})();
