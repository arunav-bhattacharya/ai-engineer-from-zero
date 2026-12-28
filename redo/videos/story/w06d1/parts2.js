/* The numbers of this film. One word, one colour: R03 teal, payment ochre, bank grey. Points from the words are blue, points from the meaning are violet.
   k.two(name)   the table with the two small texts. It stands at the same place in steps 6, 8 and 10. Row 0 = the points of each word */
(function () {
  var k = KIT, n = k.nums, C = n.C, h = k.work, KP = h.KP, part = k.part, text = k.text;
  k.wc = { R03: C.teal, payment: C.ochre, bank: C.grey };
  k.two = function (name, o0, oT) {
    var T = n.table({ x: 96, y: 112, w: 1088, head: 56, rh: 70, rows: ['', '', ''], cols: [{ t: 'Text', x: 24, a: 'start' }, { t: 'payment', x: 440, w: 92, c: C.ochre }, { t: 'bank', x: 584, w: 92, c: C.grey }, { t: 'R03', x: 728, w: 92, c: C.teal }, { t: 'Points', x: 914, w: 104, c: C.blue }] });
    T.base = function (hl) { return T.sheet(oT) + T.names(oT, hl) + T.head(0, oT) + part(text(120, T.Y(0) + 8.2, name, h.B) + '<path class="rule" d="M116,' + (T.Y(0) + 35) + ' H1164"/>', KP(o0)) + [['The right text', 'The bank found no account: R03'], ['Another text', 'The bank refused the payment']].map(function (q, i) { return part(text(120, T.Y(i + 1) - 6, q[0], h.B) + text(120, T.Y(i + 1) + 22, q[1], { c: 'k' }), KP(oT)); }).join(''); };
    return T;
  };
})();
