/* The calculations of steps 6 to 14 and 19. The places 1, 2, 3 of a list have one colour each; points are blue, a length is grey, a similarity is navy, a distance is plum. All numbers: labs/w05/score_steps.py */
(function () {
  var k = KIT, h = k.work, KP = h.KP, n = k.nums, C = n.C, part = k.part, text = k.text, L = k.when, bold = 'font-weight:650', B = { s: bold }, M = { a: 'middle', s: bold }, SIGN = bold + ';font-size:28px;fill:#4A5876';
  var e = k.v5 = {
    bold: bold, B: B, M: M, Q: C.blue, A: C.navy, LEN: '#6B7B96', SIM: C.navy, DIS: '#94587E', PTS: C.blue, PC: [C.teal, C.ochre, C.violet],
    big: function (x, y, v, o) { return part('<rect class="hl" x="' + (x - 56) + '" y="' + (y - 34) + '" width="112" height="68" rx="15"/><rect class="sheet" x="' + (x - 50) + '" y="' + (y - 28) + '" width="100" height="56" rx="11"/>' + text(x, y + 10, v, { a: 'middle', s: bold + ';font-size:29px' }), KP(o)); },
    open: function (x, y, o, wd) { var q = wd || 96; return part('<rect class="own" x="' + (x - q / 2) + '" y="' + (y - 24) + '" width="' + q + '" height="48" rx="11" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x, y + 10, '?', { a: 'middle', s: bold + ';font-size:28px' }), KP(o)); },
    // one calculation in a line: the text ends at x + ew, the result stands after it. o1, o2 = the times of the two
    ex: function (x, y, s, v, c, o1, o2, ew, cw) { ew = ew || 130; cw = cw || 76; return part(text(x + ew, y + 8.4, s + ' =', { a: 'end', s: bold }), KP(o1)) + part('<rect class="hl" x="' + (x + ew + 4) + '" y="' + (y - 26) + '" width="' + (cw + 12) + '" height="52" rx="13"/>' + n.chip(x + ew + 10, y, cw, v, c), KP(Object.assign({ now: [o2.on + (typeof o2.wait === 'string' ? o2.wait : '')].filter(function (q) { return /@/.test(q); }) }, o2))); },
    mark: function (x, y, w, v, t, o) { var X = x + w * v; return part('<path d="M' + X + ',' + (y - 9) + ' l-9,-15 h18 Z" fill="' + k.NAVY + '"/>' + k.label(X, y - 47, t), o); },
    scale: function (x, y, w, o) { return part('<rect x="' + x + '" y="' + (y - 5) + '" width="' + w + '" height="10" rx="5" fill="#D6DEEC"/><path d="M' + x + ',' + (y - 13) + ' v26 M' + (x + w) + ',' + (y - 13) + ' v26" stroke="#8793AC" stroke-width="2.400"/>' + text(x, y + 40, '0', M) + text(x + w, y + 40, '1', M) + text(x - 26, y + 8.4, 'Score', { a: 'end', s: bold }), KP(o)); },
    // a long list as small cells without numbers
    strip: function (x, y, N, w, d) { var s = '', i; for (i = 0; i < N; i++) s += '<rect x="' + (x + i * (w + 4)) + '" y="' + (y - 17) + '" width="' + w + '" height="34" rx="4" fill="#6B7B96" fill-opacity="' + [.85, .3, .55, .2, .7, .4, .95, .25, .6, .45, .15][(i * 7 + (d || 0)) % 11] + '"/>'; return s; },
    // the table of steps 6 to 8 with its products below the columns. yE: the line of the products, yR: the line of the results
    lists: function (q) {
      var T = n.table({ x: 96, y: q.y, w: q.w, head: q.head || 54, rh: q.rh || 56, cols: [{ t: q.name || 'Text', x: 24 }].concat([0, 1, 2].map(function (i) { return { t: 'Place ' + (i + 1), x: 220 + i * 150, w: 110, c: e.PC[i] }; }), q.score ? [{ t: 'Score', x: 690, w: 110, c: C.blue }] : []), rows: q.rows }), yE = q.yE, yR = q.yR, SX = 841;
      T.yE = yE; T.yR = yR; T.SX = SX;
      T.row = function (r, v, o) { return v.map(function (z, i) { return T.chip(r, i + 1, z, typeof o === 'function' ? o(i) : o); }).join(''); };
      T.pair = function (r, c, o) { return T.ring(0, c, o) + T.ring(r, c, o); };
      T.prod = function (c, t, v, on, we, wr, off) { var x = T.mid(c); return part(text(x, yE + 9, t, { a: 'middle', s: bold + ';font-size:26px' }), KP({ on: on, off: off, wait: we })) + h.ar('M' + x + ',' + (yE + 20) + ' V' + (yR - 36), [x, yR - 26], { on: on, off: off, wait: wr }, '#8DA3C4', { a: 90 }) + part('<rect class="hl" x="' + (x - 61) + '" y="' + (yR - 26) + '" width="122" height="52" rx="13"/>' + n.chip(x - 55, yR, 110, v, e.PC[c - 1], 40), KP({ on: on, off: off, now: typeof wr === 'string' ? [on + wr.split('+')[0]] : [], wait: wr })); };
      T.plus = function (on, wa, off) { return [1, 2].map(function (i) { return part(text(T.mid(i) + 75, yR + 10, '+', { a: 'middle', s: SIGN }), KP({ on: on, off: off, wait: wa })); }).join('') + part(text((T.mid(3) + SX) / 2, yR + 10, '=', { a: 'middle', s: SIGN }), KP({ on: on, off: off, wait: wa })); };
      T.res = function (v, on, wr, off) { return e.big(SX, yR, v, { on: on, off: off, now: typeof wr === 'string' ? [on + wr.split('+')[0]] : [], wait: wr }); };
      T.sum = function (v, on, wa, wr, off) { return T.plus(on, wa, off) + T.res(v, on, wr, off); };
      T.bar = function (r, v, o) { return part(n.bar(946, T.Y(r), 214, v, C.blue, 22), KP(o)); };
      return T;
    },
    // the plane of steps 9 to 11, always at the same place: the first two places of a list as an arrow
    PX: 130, PY: 560, U: 200, BC: C.teal,
    plane: function () {
      var P = n.plane(e.PX, e.PY, e.U, 2, { on: 0 }), G = { P: P };
      G.s = P.s + part(text(e.PX + 2 * e.U, e.PY + 60, 'Place 1', { a: 'end', s: bold }) + text(e.PX, e.PY - 2 * e.U - 26, 'Place 2', M), KP({ on: 0 }));
      G.q = function (o) { return P.arrow(.8, .6, e.Q, o, 'Question', [28, 6]); }; G.a = function (o) { return P.arrow(.6, .8, e.A, o, 'Page A', [-2, -22]); }; G.b = function (o) { return P.arrow(1, 0, e.BC, o, 'Page B', [12, -16]); };
      // the long arrow of page B. It comes out of the point 0: k.fly(id, mv, G.keys(...)); cut: a break in the line
      G.long = function (id, o, t, cut) { var x = e.PX, y = e.PY, z = x + 2 * e.U; return part('<clipPath id="' + id + 'c"><rect class="own" x="' + x + '" y="' + (y - 30) + '" width="500" height="60"/></clipPath><g clip-path="url(#' + id + 'c)"><g id="' + id + '"><path d="M' + x + ',' + y + ' H' + (z - 14) + '" stroke="' + e.BC + '" stroke-width="6" stroke-linecap="round"/><path class="own" d="M' + z + ',' + y + ' l-18,-9 v18 Z" fill="' + e.BC + '"/>' + (cut ? '<path class="own" d="M' + (z - 86) + ',' + (y + 14) + ' l10,-28 h12 l-10,28 Z" fill="#fff"/><path class="own" d="M' + (z - 86) + ',' + (y + 14) + ' l10,-28 m12,0 l-10,28" stroke="' + e.BC + '" stroke-width="2.500" fill="none"/>' : '') + '</g></g>', KP(o)) + (t ? part(text(x + 1.5 * e.U, y - 20, t, M), KP(Object.assign({}, o, { wait: L(o.on, o.wait || 0, 0) + 700 }))) : ''); };
      return G;
    },
    SHORT: [-200, 0], FULL: [0, 0],
    // the table beside the plane. len: with the column of the lengths
    T9: function (len) { return n.table({ x: 624, y: 112, w: len ? 560 : 460, head: 54, rh: 50, cols: [{ t: 'Text', x: 20 }, { t: '', x: 148, w: 58, c: C.teal }, { t: 'Numbers', x: 214, w: 58, c: C.ochre }, { t: '', x: 280, w: 58, c: C.violet }, { t: 'Score', x: 356, w: 84, c: C.blue }, { t: 'Length', x: 460, w: 84, c: e.LEN }].slice(0, len ? 6 : 5), rows: ['Question', 'Page A', 'Page B', 'Page C'] }); },
    V: [[0.8, 0.6, 0], [0.6, 0.8, 0], [1, 0, 0], [0, 0.6, 0.8]]
  };
})();
