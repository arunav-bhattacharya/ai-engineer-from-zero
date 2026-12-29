/* The time in steps, drawn to scale: one field = one token in one step. k.grid8 for steps 10 and 11: the four answers, two places, the steps 1 to 18. */
(function () {
  var k = KIT, w = k.work, C = k.nums.C, KP = w.KP, part = k.part, text = k.text, bold = 'font-weight:650', g = k.grid8 = { X: 316, U: 48, H: 56, Y: [274, 338], COL: [C.blue, C.violet, C.teal, C.ochre], N: [1, 9, 1, 9] };
  g.x = function (s) { return g.X + (s - 1) * g.U; };      // the left edge of step s
  // one field: answer a (0 to 3) in place p at step s; y: another row
  g.cell = function (p, s, a, o, y, H) { H = H || g.H; y = y === undefined ? g.Y[p] : y; return part('<rect x="' + (g.x(s) + 1.5) + '" y="' + (y - H / 2) + '" width="' + (g.U - 3) + '" height="' + H + '" rx="8" fill="' + g.COL[a] + '"/>' + text(g.x(s) + g.U / 2, y + 8.2, a + 1, { a: 'middle', s: bold + ';fill:#fff' }), KP(Object.assign({ now: [] }, o))); };
  g.hole = function (p, s, o, y, H) { H = H || g.H; y = y === undefined ? g.Y[p] : y; return part('<rect class="own" x="' + (g.x(s) + 2.5) + '" y="' + (y - H / 2 + 1) + '" width="' + (g.U - 5) + '" height="' + (H - 2) + '" rx="8" fill="#F1F3F7" stroke="#A9B4C8" stroke-width="1.8" stroke-dasharray="5 5"/>', KP(Object.assign({ now: [] }, o))); };
  g.run = function (p, a, from, n, o, at, gap) { var s = '', i; for (i = 0; i < n; i++) s += g.cell(p, from + i, a, Object.assign({}, o, { wait: at + i * (gap || 0) })); return s; };
  // the card with the places and the numbers of the steps
  g.card = function (o) { var s = '', i; for (i = 1; i <= 18; i++) s += text(g.x(i) + g.U / 2, 230, i, { a: 'middle', c: 'k' }); return part('<rect class="sheet" x="96" y="200" width="1088" height="178" rx="12"/>' + text(120, 230, 'Step', { s: bold }) + s + text(120, g.Y[0] + 8.2, 'Place one', { s: bold }) + text(120, g.Y[1] + 8.2, 'Place two', { s: bold }), KP(o)); };
  // the four answers as rows of tokens. at: for each answer [sentence, start in ms]; name: sentence of the card
  g.list = function (o, at, now) { return part('<rect class="sheet" x="96" y="108" width="1088" height="76" rx="12"/>', KP(o)) + g.N.map(function (n, a) { var x = [120, 392, 664, 936][a], i, b = '', z = 21; for (i = 0; i < n; i++) b += '<rect x="' + (x + 0 + i * z) + '" y="149" width="18" height="24" rx="5" fill="' + g.COL[a] + '"/>'; return part('<rect class="hl" x="' + (x - 8) + '" y="114" width="236" height="65" rx="10"/>' + text(x, 139, 'Answer ' + (a + 1) + ': ' + n + (n > 1 ? ' tokens' : ' token'), { s: bold }) + b, KP(Object.assign({}, o, at ? { on: at[a][0], wait: at[a][1] } : {}, { now: (now || [])[a] || [] }))); }).join(''); };
  // a line that marks the end after step s
  g.end = function (s, t, c, o, y0, y1) { var x = g.x(s + 1); return part('<path d="M' + x + ',' + (y0 || 238) + ' V' + (y1 || 372) + '" stroke="' + c + '" stroke-width="3.4" stroke-linecap="round"/>' + (t ? text(x - 10, (y1 || 372) + 2, t, { a: 'end', s: bold }) : ''), KP(o)); };
})();
