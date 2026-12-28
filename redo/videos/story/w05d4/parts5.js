/* The calculations of steps 3 to 5, the line of 64 offers (9, 10), the small net (13 to 15) and SQL that is typed. The places 1, 2, 3 of a list have one colour each; a score is navy, a distance is plum. All numbers: labs/w05/graph_steps.py */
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
      var T = n.table({ x: 96, y: q.y, w: q.w, head: q.head || 54, rh: q.rh || 56, cols: [{ t: q.name || 'Text', x: 24 }].concat([0, 1, 2].map(function (i) { return { t: 'Place ' + (i + 1), x: 250 + i * 124, w: 96, c: e.PC[i] }; }), [{ t: 'Score', x: 646, w: 96, c: C.navy }, { t: 'Distance', x: 776, w: 96, c: e.DIS }]), rows: q.rows }), yE = q.yE, yR = q.yR, SX = 790;
      T.yE = yE; T.yR = yR; T.SX = SX;
      T.row = function (r, v, o) { return v.map(function (z, i) { return T.chip(r, i + 1, z, typeof o === 'function' ? o(i) : o); }).join(''); };
      T.pair = function (r, c, o) { return T.ring(0, c, o) + T.ring(r, c, o); };
      T.prod = function (c, t, v, on, we, wr, off) { var x = T.mid(c); return part(text(x, yE + 9, t, { a: 'middle', s: bold + ';font-size:26px' }), KP({ on: on, off: off, wait: we })) + h.ar('M' + x + ',' + (yE + 20) + ' V' + (yR - 36), [x, yR - 26], { on: on, off: off, wait: wr }, '#8DA3C4', { a: 90 }) + part('<rect class="hl" x="' + (x - 54) + '" y="' + (yR - 26) + '" width="108" height="52" rx="13"/>' + n.chip(x - 48, yR, 96, v, e.PC[c - 1], 40), KP({ on: on, off: off, now: typeof wr === 'string' ? [on + wr.split('+')[0]] : [], wait: wr })); };
      T.plus = function (on, wa, off) { return [1, 2].map(function (i) { return part(text(T.mid(i) + 62, yR + 10, '+', { a: 'middle', s: SIGN }), KP({ on: on, off: off, wait: wa })); }).join('') + part(text((T.mid(3) + SX) / 2, yR + 10, '=', { a: 'middle', s: SIGN }), KP({ on: on, off: off, wait: wa })); };
      T.res = function (v, on, wr, off) { return e.big(SX, yR, v, { on: on, off: off, now: typeof wr === 'string' ? [on + wr.split('+')[0]] : [], wait: wr }); };
      T.sum = function (v, on, wa, wr, off) { return T.plus(on, wa, off) + T.res(v, on, wr, off); };
      T.bar = function (r, v, o) { return part(n.bar(996, T.Y(r), 164, v, e.DIS, 22), KP(o)); };
      return T;
    }
  };
  // SQL in psql that is typed: the prompt stands there, the letters come. q.go(sentence, mv) goes into the go of the step
  e.sql = function (id, x, y, w, s, o, at, ms) {
    var pre = 'market=# ', cx = x + 12 + 12 * pre.length, len = s.replace(/&[a-z]+;/g, '.').length, W = 12 * len;
    return { s: part(k.cmd(x, y, w, pre) + '<clipPath id="' + id + 'c"><rect class="own" id="' + id + '" x="' + cx + '" y="' + (y - 18) + '" width="' + (W + 4) + '" height="36"/></clipPath><g clip-path="url(#' + id + 'c)"><text class="mono term" xml:space="preserve" x="' + cx + '" y="' + (y + 7) + '">' + s + '</text></g><rect class="own" id="' + id + 'k" x="' + (cx + 1) + '" y="' + (y - 12) + '" width="10" height="24" fill="#E9EBEE" opacity="0"/>', Object.assign({ cls: 'code dark' }, o)),
      go: function (n, mv) { var st = 'steps(' + len + ',end)', end = at + len * ms; if (!mv || n !== o.on) { k.fly(id, false, [[0, [0, 0], 1]]); k.fly(id + 'k', false, [[0, [W, 0], 0]]); return; } k.fly(id, mv, [[0, [-W - 4, 0], 1], [at, [-W - 4, 0], 1, st], [end, [-4, 0], 1], [end + 10, [0, 0], 1]]); k.fly(id + 'k', mv, [[0, [0, 0], 1], [at, [0, 0], 1, st], [end, [W, 0], 1], [end + 260, [W, 0], 1], [end + 290, [W, 0], 0]]); } };
  };
  // the line of 64 offers: x of the offer i (1 to 64, and 65 = behind the end)
  e.lx = function (i) { return 105 + (i - 1) * 16.6; };
  e.cells = function (y, list, c, o, H) { return part(list.map(function (i) { return '<rect x="' + (e.lx(i) - 6.3) + '" y="' + (y - (H || 34) / 2) + '" width="12.600" height="' + (H || 34) + '" rx="3.500" fill="' + c + '"/>'; }).join(''), KP(o)); };
  e.every = function (n) { var r = [], i; for (i = 1; i <= 64; i += n) r.push(i); return r; };
  e.ball = function (id, i, y, o) { return part('<g id="' + id + '"><circle class="own" cx="' + e.lx(i) + '" cy="' + y + '" r="12" fill="#2F66C8" stroke="#fff" stroke-width="3"/></g>', KP(o)); };
  // a jump over some offers, as an arc above the line
  e.jump = function (a, b, y, h, c, o, dash) { var x = e.lx(a), z = e.lx(b); return h_ar('M' + x + ',' + y + ' C' + (x + 30) + ',' + (y - h) + ' ' + (z - 30) + ',' + (y - h) + ' ' + (z - 4) + ',' + (y - 13), [z, y], o, c, { a: 72, w: 3.200, dash: dash }); };
  var h_ar = function (d, tip, o, c, f) { return h.ar(d, tip, o, c, f); };
  // the small net of steps 13 to 15. The number of an offer is its distance to the question
  var NET = e.NET = { chair: [186, 358, 'Garden chair'], steel: [424, 244, 'Steel ladder'], stool: [424, 472, 'Wooden stool'], roof: [664, 244, 'Roof ladder'], best: [664, 472, 'Best ladder'] }, CW = 178, CH = 92;
  e.node = function (name, o, now, col) { var q = NET[name], x = q[0] - CW / 2, y = q[1] - CH / 2, dead = col === 'dead', off = col === 'off'; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (CW + 12) + '" height="' + (CH + 12) + '" rx="17"/><rect class="' + (dead || off ? 'own' : 'sheet') + '" x="' + x + '" y="' + y + '" width="' + CW + '" height="' + CH + '" rx="13"' + (dead ? ' fill="#F6DDD4" stroke="#C0583F" stroke-width="2.500"' : off ? ' fill="#ECEFF4" stroke="#B9C1D0" stroke-width="1.500" stroke-dasharray="6 5"' : '') + '/>' + text(q[0], q[1] - 12, q[2], M), KP(Object.assign({ now: now || [] }, o))); };
  e.dist = function (name, v, o, c) { var q = NET[name]; return part(n.chip(q[0] - 30, q[1] + 20, 60, v, c || e.DIS, 34), KP(o)); };
  e.dask = function (name, o) { var q = NET[name]; return part('<rect class="own" x="' + (q[0] - 30) + '" y="' + (q[1] + 3) + '" width="60" height="34" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(q[0], q[1] + 28.2, '?', M), KP(o)); };
  e.link = function (a, b, o, c, w) { var p = NET[a], q = NET[b]; return part('<path class="own" d="M' + (p[0] + CW / 2 + 5) + ',' + (p[1] + (q[1] - p[1]) * .12) + ' L' + (q[0] - CW / 2 - 5) + ',' + (q[1] - (q[1] - p[1]) * .12) + '" stroke="' + (c || '#A9B9D6') + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" fill="none"/>', KP(o)); };
  e.links = function (o) { return e.link('chair', 'steel', o) + e.link('chair', 'stool', o) + e.link('steel', 'roof', o) + e.link('stool', 'best', o); };
  // the place where the search is now: k.fly(id, mv, [[ms, e.go('steel'), 1], ...])
  e.here = function (id, o) { var q = NET.chair; return part('<g id="' + id + '"><rect class="own" x="' + (q[0] - CW / 2 - 7) + '" y="' + (q[1] - CH / 2 - 7) + '" width="' + (CW + 14) + '" height="' + (CH + 14) + '" rx="19" fill="none" stroke="#4680DB" stroke-width="5"/></g>', KP(o)); };
  e.go = function (name) { return [NET[name][0] - NET.chair[0], NET[name][1] - NET.chair[1]]; };
  // the list of the search at the right: a slot, and an offer in it
  var LX = 806, LW = 378, LY = function (i) { return 206 + i * 64; }; e.LX = LX; e.LY = LY;
  e.slot = function (i, o) { return part('<rect class="own" x="' + (LX + 20) + '" y="' + (LY(i) - 26) + '" width="' + (LW - 40) + '" height="52" rx="11" fill="#F6F9FE" stroke="#8DA3C4" stroke-width="2" stroke-dasharray="7 6"/>', KP(o)); };
  e.item = function (i, t, v, o, now, c) { if (typeof o.wait === 'string' && o.wait.indexOf('+') < 0) o = Object.assign({}, o, { wait: o.wait + '+260' }); /* the old offer goes first */ return part('<rect class="hl" x="' + (LX + 14) + '" y="' + (LY(i) - 32) + '" width="' + (LW - 28) + '" height="64" rx="14"/><rect class="own" x="' + (LX + 18) + '" y="' + (LY(i) - 28) + '" width="' + (LW - 36) + '" height="56" rx="12" fill="#E3ECFB" stroke="#9DB5DE" stroke-width="1.500"/>' + text(LX + 40, LY(i) + 8.4, t, B) + n.chip(LX + LW - 100, LY(i), 60, v, c || e.DIS, 34), KP(Object.assign({ now: now || [] }, o))); };
})();
