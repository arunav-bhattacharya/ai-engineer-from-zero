/* The numbers of this film. Blue = above zero and the bit 1, slate = not above zero and the bit 0, clay = what is lost, green = the right text.
   k.ruler   the ruler from -0.12 to 0.12 of steps 8 and 9, always at the same place. k.zero   the line around zero of steps 11 and 14. k.duel   the table with the question and the two texts of steps 13 to 15 */
(function () {
  var k = KIT, n = k.nums, C = n.C, h = k.work, KP = h.KP, part = k.part, text = k.text, bold = 'font-weight:650', B = { s: bold };
  C.slate = '#7C8BA6'; C.none = '#7C8BA6';
  var X = 160, W = 960, Y = 214;
  k.ruler = { X: X, W: W, Y: Y, at: function (z) { return X + (z + .12) / .24 * W; },
    body: function (o) { return part('<rect class="own" x="' + (X - 30) + '" y="' + (Y - 28) + '" width="' + (W + 60) + '" height="56" rx="12" fill="#DDEBEA" stroke="#A9C6C5" stroke-width="1.6"/>', KP(o)) + part(text(X, Y - 46, '−0.12', { a: 'middle', s: bold }) + text(X + W, Y - 46, '0.12', { a: 'middle', s: bold }), KP(o)); },
    marks: function (M, o, big) { var d = '', i; for (i = 0; i <= M; i++) d += 'M' + (X + i * W / M).toFixed(1) + ',' + (Y - (big || i % 8 === 0 ? 24 : 14)) + ' V' + (Y + (big || i % 8 === 0 ? 24 : 14)) + ' '; return part('<path class="own" d="' + d + '" fill="none" stroke="#2C6163" stroke-width="' + (big ? 5 : 2.2) + '" stroke-linecap="round"/>', KP(o)); },
    dot: function (id, z, o, tx) { var x = k.ruler.at(z); return part('<g id="' + id + '"><circle class="own" cx="' + x + '" cy="' + Y + '" r="13" fill="#2F6FD6" stroke="#fff" stroke-width="4"/></g>' + (tx ? text(x, Y - 46, tx, { a: 'middle', s: bold + ';fill:#1D4FA8' }) : ''), KP(o)); } };
  var ZX = function (v) { return 640 + v * 500; };
  k.zero = { x: ZX,
    ruler: function (y, o, n1, n0) { return part('<rect class="hl" x="154" y="' + (y - 36) + '" width="486" height="72" rx="13"/><path class="own" d="M640,' + (y - 27) + ' H174 a12,12 0 0 0 -12,12 v30 a12,12 0 0 0 12,12 H640 Z" fill="#E3E8F1" stroke="#B7C2D6" stroke-width="1.5"/>' + text(180, y + 66, 'Not above zero: 0', B), KP(Object.assign({}, o, { now: n0 || [] }))) + part('<rect class="hl" x="640" y="' + (y - 36) + '" width="486" height="72" rx="13"/><path class="own" d="M640,' + (y - 27) + ' H1106 a12,12 0 0 1 12,12 v30 a12,12 0 0 1 -12,12 H640 Z" fill="#D5E4FB" stroke="#9DBCEC" stroke-width="1.5"/>' + text(1100, y + 66, 'Above zero: 1', { a: 'end', s: bold }), KP(Object.assign({}, o, { now: n1 || [] }))) + part('<path class="own" d="M640,' + (y - 36) + ' V' + (y + 36) + '" stroke="#1E3566" stroke-width="5" stroke-linecap="round"/>' + text(640, y + 66, 'zero', { a: 'middle', s: bold }), KP(o)); },
    dot: function (y, v) { return '<circle class="own" cx="' + ZX(+v) + '" cy="' + y + '" r="11" fill="' + (+v > 0 ? '#2F6FD6' : '#6B7A96') + '" stroke="#fff" stroke-width="3.5"/>'; } };
  k.duel = function (W) {
    var T = n.table({ x: 96, y: 112, w: W || 1088, head: 52, rh: 54, rows: ['The question', 'The right text', 'The wrong text'], cols: [{ t: 'Text', x: 24, a: 'start' }, { t: '1st', x: 210, w: 84, c: C.blue }, { t: '2nd', x: 312, w: 84, c: C.blue }, { t: 'Score', x: 428, w: 92, c: C.navy }, { t: 'Bit 1', x: 566, w: 64, c: C.blue }, { t: 'Bit 2', x: 650, w: 64, c: C.blue }, { t: 'Different bits', x: 760, w: 90, c: C.navy }, { t: 'Place', x: 934, w: 84, c: C.navy }] });
    T.num = function (r, c, v, o) { var q = v < 0; return part('<rect class="hl" x="' + (T.X(c) - 6) + '" y="' + (T.Y(r) - 25) + '" width="' + ([84, 84][c - 1] + 12) + '" height="50" rx="12"/>' + n.chip(T.X(c), T.Y(r), 84, v, q ? C.slate : C.blue), KP(o)); };
    T.bit = function (r, c, v, o, bad) { return part('<rect class="hl" x="' + (T.X(c + 3) - 6) + '" y="' + (T.Y(r) - 25) + '" width="76" height="50" rx="12"/><rect x="' + T.X(c + 3) + '" y="' + (T.Y(r) - 20) + '" width="64" height="40" rx="9" fill="' + (v ? C.blue : C.slate) + '"/>' + text(T.X(c + 3) + 32, T.Y(r) + 8.2, v, { a: 'middle', s: bold + ';fill:#fff' }), KP(o)); };
    return T;
  };
  k.duel.V = [[.9, .1], [.8, -.1], [.1, .9]];
  // two bits as one small card
  k.code = function (x, y, a, b) { return [a, b].map(function (v, i) { return '<rect x="' + (x + i * 42) + '" y="' + (y - 18) + '" width="38" height="36" rx="8" fill="' + (v ? C.blue : C.slate) + '"/>' + text(x + i * 42 + 19, y + 8.2, v, { a: 'middle', s: bold + ';fill:#fff' }); }).join(''); };
})();
