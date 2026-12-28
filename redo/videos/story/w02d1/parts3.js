/* The small tokenizer of steps 8 to 18: one table with three words, the pairs of neighbors, the list of joins. All numbers are outputs of labs/w02/tokenizer_steps.py.
   Colours: a letter is white, a joined piece teal, "how many times" ochre, tokens blue, the number of a piece violet, what is saved green. */
(function () {
  var k = KIT, h = k.work, n = k.nums, C = n.C, KP = h.KP, part = k.part, text = k.text, L = k.when, bold = 'font-weight:650', B = { s: bold }, W = 46, G = 6;
  function mix(a, b) { return Object.assign({}, a, b); }
  var wide = function (t) { return t.length * W + (t.length - 1) * G; };
  // one card. A letter or a full word is white, a joined piece is teal. o: { w, H, whole, c }
  function pc(x, y, t, o) { o = o || {}; var w = o.w || wide(t), H = o.H || 44, col = o.c || (t.length > 1 && !o.whole ? C.teal : ''); return '<rect x="' + x + '" y="' + (y - H / 2) + '" width="' + w + '" height="' + H + '" rx="9" fill="' + (col || '#FFFFFF') + '" stroke="' + (col || '#A9B8D2') + '" stroke-width="1.6"/>' + text(x + w / 2, y + 8.6, t, { a: 'middle', s: bold + (col ? ';fill:#fff' : '') }); }
  function run(x, y, L0, o) { return L0.map(function (t) { var s = pc(x, y, t, o); x += wide(t) + G; return s; }).join(''); }
  var q = { x: 96, y: 112, w: 620, rh: 62, head: 56, cols: [{ t: 'Word', x: 24 }, { t: 'Pieces', x: 322, w: 64, c: C.teal }, { t: 'Times', x: 424, w: 64, c: C.ochre }, { t: 'Tokens', x: 530, w: 70, c: C.blue }], rows: ['late', 'later', 'fee'] };
  var T0 = n.table(q), T = n.table(mix(q, { rows: ['', '', ''] })), X0 = 120, Y = T.Y, TIMES = [4, 2, 3];
  var JN = [['l + a', 'la'], ['la + t', 'lat'], ['lat + e', 'late'], ['f + e', 'fe'], ['fe + e', 'fee']], PX = 750, PW = 434, PY = function (i) { return 200 + i * 50; };
  k.tk = {
    pc: pc, run: run, wide: wide, T0: T0, T: T, X0: X0, Y: Y, TIMES: TIMES, JN: JN, PX: PX, PW: PW, PY: PY, B: B, bold: bold, mix: mix,
    // the card of piece t in row r; i = the number of its first letter; id: it makes a small hop when it is joined
    card: function (r, i, t, o, id, f) { return part((id ? '<g id="' + id + '">' : '') + pc(X0 + i * (W + G), Y(r), t, f) + (id ? '</g>' : ''), KP(mix({ cls: 'keep plain' }, o))); },
    cards: function (r, L0, o) { var i = 0; return L0.map(function (t) { var s = k.tk.card(r, i, t, o); i += t.length; return s; }).join(''); },
    hop: function (id, mv, w) { k.fly(id, mv, mv ? [[0, [0, 0], 1], [w + 60, [0, 0], 1, 'cubic-bezier(.3,0,.3,1)'], [w + 280, [0, -9], 1, 'cubic-bezier(.4,0,.4,1)'], [w + 560, [0, 0], 1]] : [[0, [0, 0], 1]]); },
    ring: function (x, y, w, o, H) { H = H || 56; return part('<rect class="own" x="' + (x - 6) + '" y="' + (y - H / 2) + '" width="' + (w + 12) + '" height="' + H + '" rx="13" fill="none" stroke="#4680DB" stroke-width="4"/>', KP(o)); },
    pair: function (r, i, len, o) { return k.tk.ring(X0 + i * (W + G), Y(r), len * W + (len - 1) * G, o); },
    // × and = of one row: letters × times = tokens
    signs: function (r, o, o2) { return part(text(505, Y(r) + 9, '×', { a: 'middle', s: bold }), KP(o)) + part(text(605, Y(r) + 9, '=', { a: 'middle', s: bold }), KP(o2 || o)); },
    times: function (o) { return T.head(2, o) + TIMES.map(function (v, r) { return T.chip(r, 2, v, o); }).join(''); },
    // the full table, as it stands at the start of a step. P: pieces of each word; from: for each row the time when its pieces or its tokens change
    count: function (P, S, off, sumoff) { return T.head(1, { on: 0 }, 'Pieces') + T.head(3, { on: 0 }) + k.tk.times({ on: 0 }) + P.map(function (v, r) { return k.tk.signs(r, { on: 0 }) + T.chip(r, 1, v, { on: 0, off: off[r] }) + T.chip(r, 3, v * TIMES[r], { on: 0, off: off[r] }); }).join('') + T.sum(3, S, { on: 0, off: sumoff }, 'Tokens together'); },
    // a join changes the pieces at once; the tokens of the rows R and the sum are open until the voice says the result. R: [row, pieces]; j = [sentence, word] of the join, e = of the result
    open: function (R, j, e, offP) { var w = L(j[0], j[1], 0) + 120, o = { on: j[0], off: e[0] + e[1], wait: w }; return R.map(function (q) { return T.chip(q[0], 1, q[1], { on: j[0], off: offP, wait: w }) + T.ask(q[0], 3, o); }).join('') + part(text(T.X(3) - 22, 400.2, 'Tokens together', { a: 'end', s: bold }) + '<rect class="own" x="' + T.X(3) + '" y="372" width="70" height="40" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(T.mid(3), 400.2, '?', { a: 'middle', s: bold }), KP(o)); },
    done: function (R, S, e, offP, offS) { var w = L(e[0], e[1], 0) + 60; return R.map(function (q) { return T.chip(q[0], 3, q[1] * TIMES[q[0]], { on: e[0], off: offP, wait: w }); }).join('') + T.sum(3, S, { on: e[0], off: offS, now: [e[0] + e[1]], wait: w }, 'Tokens together'); },
    now: function (r, v, o) { return T.chip(r, 1, v, o) + T.chip(r, 3, v * TIMES[r], o); },
    // the panel at the right: the pairs. R: [a, b, options of the row]
    pairs: function (title, rows, o) { return h.paper(PX, 112, PW, 70 + rows * 50, title, '#8DA3C4', o); },
    prow: function (i, a, b, o) { var w = function (t) { return Math.max(42, 20 + t.length * 14); }, y = PY(i); return part('<rect class="hl" x="' + (PX + 8) + '" y="' + (y - 24) + '" width="' + (PW - 16) + '" height="48" rx="9"/>' + pc(PX + 22, y, a, { w: w(a), H: 38 }) + pc(PX + 26 + w(a), y, b, { w: w(b), H: 38 }), KP(o)); },
    val: function (i, v, o, c, x) { return part(n.chip(PX + (x || 206), PY(i), 64, v, c || C.ochre, 38), KP(o)); },
    pask: function (i, o, x) { return part('<rect class="own" x="' + (PX + (x || 206)) + '" y="' + (PY(i) - 18) + '" width="64" height="36" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(PX + (x || 206) + 32, PY(i) + 8.4, '?', { a: 'middle', s: bold }), KP(o)); },
    pt: function (x, i, t, o, f) { return part(text(PX + x, PY(i) + 8.4, t, f || {}), KP(o)); },
    ask: function (x, y, w, o, t) { return part('<rect class="own" x="' + x + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + w / 2, y + 9, t || '?', { a: 'middle', s: bold + ';font-size:26px' }), KP(o)); },
    // the list of the joins as a row at the bottom. have = how many stand there; news: [number, options]
    strip: function (have, news, o) {
      var at = function (i) { return 96 + i * 219.5; }, cell = function (i, p) { var x = at(i), q = JN[i], w = 26 + q[1].length * 13; return part('<rect class="hl" x="' + (x - 5) + '" y="579" width="220" height="56" rx="13"/><rect class="sheet" x="' + x + '" y="584" width="210" height="46" rx="10"/>' + text(x + 14, 615.2, i + 1, { c: 'k' }) + text(x + 40, 615.2, q[0]) + '<rect x="' + (x + 200 - w) + '" y="590" width="' + w + '" height="34" rx="8" fill="' + C.teal + '"/>' + text(x + 200 - w / 2, 615.2, q[1], { a: 'middle', s: bold + ';fill:#fff' }), KP(p)); }, s = part(text(96, 570, 'The list of joins', B), KP(o || { on: 0 }));
      for (var i = 0; i < have; i++) s += cell(i, { on: 0 }); (news || []).forEach(function (q) { s += cell(q[0], q[1]); }); return s;
    },
    slot: function (i, t, o) { var x = 96 + i * 219.5; return part('<rect class="own" x="' + x + '" y="584" width="210" height="46" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + 105, 615.2, t, { a: 'middle' }), KP(o)); },
    // "Join 2": 29 − 6 = 23. x = the left edge; o3 = the times of the three numbers
    minus: function (x, y, name, a, b, c, o3) { return part(text(x, y + 8.6, name, B), KP(o3[0])) + n.eq(x + 84, y, [{ v: a, c: C.blue, o: o3[0] }, '−', { v: b, c: C.green, o: o3[1] }, '=', { v: c, big: 1, o: o3[2] }]); },
    // two or more counts of tokens on one scale
    bars: function (x, y, R) { return R.map(function (q, i) { var yy = y + i * 50; return part('<rect class="hl" x="' + (x - 8) + '" y="' + (yy - 24) + '" width="' + (PW + 8) + '" height="48" rx="9"/>' + text(x, yy + 8.4, q[0]) + '<rect x="' + (x + 130) + '" y="' + (yy - 16) + '" width="' + q[1] * 7 + '" height="32" rx="6" fill="' + C.blue + '"/>' + text(x + 130 + q[1] * 7 + 12, yy + 8.6, q[1], { s: bold + ';font-size:26px' }), KP(q[2])); }).join(''); }
  };
})();
