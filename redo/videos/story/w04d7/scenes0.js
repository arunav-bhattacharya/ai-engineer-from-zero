/* Step 1, the opening in three parts: a customer at the laptop, the window of the support app, and behind the scene the AI model with three boxes: Fees, Fraud, Passwords. The ticket "Email changed" goes past Fraud into Passwords and waits there as the last one.
   Then it turns red, and a dashed line shows its empty place in Fraud. At the title a rule brings it into the right box. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = 92, G = 10, sc;
  // the place of the ticket: read by the model, in Fees, in Fraud, last in Passwords
  var AT = [40, 40 + H + G, 40 + 2 * (H + G), 40 + 3 * (H + G) + 2 * 48];
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 126, bin = function (id, i, s, h, fill, c) { return T.bar(id, x, y + i * (H + G), w, h, '', { fill: fill, r: 13 }) + T.row(x + 16, y + i * (H + G) + 3, 36, s, 22.5, { b: 1, c: c }); }, tick = function (id, v, s, fill, c) { return T.bar(id, x + 12, y + v, w - 24, 42, s, { fill: fill, z: 22, c: c, b: c ? 1 : 0, r: 9 }); }, P = 40 + 3 * (H + G);
    return T.top('h1', '', 'One box for each') + T.top('h2', '', 'Nobody hurries', T.CLAY) + T.top('h3', '', 'This is fraud', T.CLAY) + T.top('h4', '', 'The right box')
      + bin('b0', 0, 'AI model', H, T.BLUE, '#fff') + T.g('rule', T.row(x + w - 176, y + 3, 36, 'with your rules', 21, { w: 160, al: 'right', c: '#fff' })) + bin('b1', 1, 'Fees', H, '#F3F6FB') + bin('b2', 2, 'Fraud', H, '#F3F6FB') + bin('b3', 3, 'Passwords', 188, '#F3F6FB')
      + T.g('gap', T.svg('<rect x="' + (x + 13.5) + '" y="' + (y + AT[2] + 1.5) + '" width="' + (w - 27) + '" height="39" rx="9" fill="#F6D5CB" fill-opacity=".4" stroke="#B24A31" stroke-width="2.4" stroke-dasharray="9 7"/>'))
      + tick('o0', P, 'Forgot my password', '#DCE5F2') + tick('o1', P + 48, 'No login code', '#DCE5F2')
      + T.g('k', tick('k0', AT[0], '', '#C6D9F6') + tick('k1', AT[0], '', '#F6D5CB') + tick('k2', AT[0], '', '#CFE8DF') + T.row(x + 30, y + AT[0], 42, 'Email changed', 22, { b: 2 }));
  };
  sc = k.scr({ id: 'q1', pair: 'cu3-desk', clean: 1, title: 'Support app', tag: 'Customer', sad: [4, '@stranger'], three: [0], off: [5, '@program'], ray: [1, '@writes'], panel: panel,
    body: function (b, T) { return T.svg(T.box(b.x, b.y + b.h - 46, b.w, 46, 23, '#fff', 1.2)) + T.row(b.x + 22, b.y + b.h - 46, 46, 'Message', 20.5, { c: T.MUT }); },
    x: 440, wide: 332, panelWidth: 350, shift: { x: 96 }, big: { x: 0 }, fade: 580, end: { x: 726, y: 0, s: 1 },
    chat: [{ from: 'Support app', it: ['Hello! How can', 'we help you?'], on: [0, 0] }, { me: ['Someone changed', 'my email. Now I', 'cannot log in.'], on: [1, '@someone'] }, { from: 'Support app', it: ['We have your ticket.', 'Please wait.'], on: [3, '@waits'] }, { bad: 'Account stolen', on: [4, '@stranger'] }] });
  sc.play('h1', {}, [[3, '@nobody', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[3, '@nobody', { o: 1 }, 300, -200], [4, '@fraud', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[4, '@fraud', { o: 1 }, 300, -200], [6, '@rules', { o: 0 }, 200]]); sc.play('h4', { o: 0 }, [[6, '@rules', { o: 1 }, 300, -200]]);
  var D = function (i) { return AT[i] - AT[0]; };
  sc.play('k', { y: -30, o: 0 }, [[1, '@email', { y: 0, o: 1 }, 400], [2, '@ticket', { y: D(1) }, 520], [2, '@puts', { y: D(2) }, 520], [2, '@wrong', { y: D(3) }, 700, 300], [6, '@rules', { y: D(2) }, 700, -300]]);
  sc.fade('k1', 0, [[4, '@fraud', 1], [6, '@rules', 0, 300, -700]]); sc.fade('k2', 0, [[6, '@rules', 1, 300, -700]]); sc.fade('gap', 0, [[4, '@is', 1, 300, -500], [6, '@rules', 0, 200, -700]]); sc.fade('rule', 0, [[6, '@rules', 1]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 92, ['Classifier'], ['It gives each text one label', 'from a fixed set'], { on: 5, wait: '@classifier' }, '@gives', 104) + t.promise(92, 400, [['Write rules for the labels', '@rules'], ['Test them', '@test'], ['Count the dangerous mistakes', '@dangerous']], 6) };
  };
})();
