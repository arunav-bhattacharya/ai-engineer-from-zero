/* The helpers of this video (the same as in "Calling a model from code"): a short way to write the times, flat cards, code, tables, pages, the office rooms.
   Times: O('3@word') comes in at this word and has the highlight there; '3@word~' without the highlight; '0 2@x 4@y' is there from the start, highlight at 2@x and 4@y; '>5@w' goes away.
   New objects (PRO.K): OfficeRoom (a calm office: a shelf with binders, a window, a clock; tone), PaperStack (n sheets that lie on each other) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, r = P.r, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, RED = '#A06353';
  var O = function (q, more) {
    if (typeof q === 'number') return Object.assign({ on: q, now: [] }, more);
    if (typeof q === 'object') return Object.assign({ now: [] }, q, more);
    var o = { now: [] }; q.split(' ').forEach(function (x, i) {
      if (x[0] === '>') { o.off = x.slice(1); if (o.off.indexOf('@') < 0) o.off = +o.off; return; }
      var quiet = x.slice(-1) === '~', a = (quiet ? x.slice(0, -1) : x).split('@');
      if (!i) { o.on = +a[0]; if (a[1]) { o.wait = '@' + a[1]; if (!quiet) o.now.push(a[0] + '@' + a[1].replace(/[+-]\d+$/, '')); } } else o.now.push(a[1] ? x : +x);
    }); return Object.assign(o, more);
  }, KP = function (q, m) { return O(q, Object.assign({ cls: 'keep' }, m)); };
  var at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  K.PaperStack = function (x, y, o) { var i, s = P.shadow(x, y, -9, 9, -7, 7), m = (o && o.n) || 6; for (i = 0; i < m; i++) s += P.box(x + (i % 2), y, -9, 9, -7, 7, i * 1.5, i * 1.5 + 1.3, { t: '#fff', l: '#DDE3EC', r: '#B4BFD0' }); return s; };
  K.OfficeRoom = function (x, y, o) {
    o = o || {}; var U = o.U || 92, V = o.V || 60, H = 88, b = '', i, j, F = ['#8DA3C4', '#93AB90', '#C9B08F', '#A394B8', '#7E93B8', '#C07F6E'];
    for (j = 0; j < 2; j++) { b += r(-54, 32 + j * 22, 66, 2.6, '#C0AD95', { s: 1 }); for (i = 0; i < 9; i++) b += r(-52 + i * 7, 14 + j * 22 + (i * 5 + j) % 3, 6, 18 - (i * 5 + j) % 3, F[(i * 5 + j * 2) % 6], { s: 1, w: .5 }) + r(-50.8 + i * 7, 20 + j * 22, 3.4, 5, '#fff'); }
    b += '<circle cx="42" cy="26" r="11" fill="#fff" stroke="#8793AC" stroke-width="2"/><path d="M42,26 V19 M42,26 L47,29" stroke="#46536E" stroke-width="1.6" stroke-linecap="round" fill="none"/>';
    return P.room(x, y, U, V, H, P.T[o.tone || 'blue'], b, P.view(-34, 16, 58, 36, 2), 0, { ground: 'tile' });
  };
  var YOU = { top: '#7C8BB0', topD: '#616F94', hair: '#4A3A33', cut: 'short', wears: 'hoodie', pants: '#4A5265', pantsD: '#3B4254' };
  // the pale place of a card that comes in later, only for a chart that has its title: t.G = 1 turns it on for one step
  var gh = function (x, y, w, h, q) { var o = O(q); return !t.G || o.off || !(o.on > 0 && o.on < 90) || w < 50 ? '' : part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#F4F2EC" stroke="#E9E5DC" stroke-width="1.4"/>', { on: 0, now: [], cls: 'keep' }); };
  var t = {
    G: 0,
    O: O, KP: KP, B: B, bold: bold, RED: RED, at: at, YOU: YOU, L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    MAN: { top: '#8A93A8', topD: '#6F788D', hair: '#A9865C', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' },
    WOM: { top: '#7FAFA6', topD: '#64938A', hair: '#2F2624', cut: 'pony', skin: '#C99B7C', skinD: '#B08566', wears: 'blazer', pants: '#5E7F86', pantsD: '#4B696F' },
    tag: function (s, x, y, q, c) { return part(label(x, y, s, null, c), O(q)); },
    ltag: function (s, x, y, q, c) { return part(label(0, y, s, null, Object.assign({ left: x }, c)), O(q)); },
    rtag: function (s, x, y, q) { return part(label(0, y, s, null, { right: x }), O(q)); },
    // a name card with a line to the point to
    ptag: function (s, x, y, to, q) { return part(label(x, y, s, to), O(q)); },
    txt: function (x, y, s, q, f) { return part(text(x, y, s, f), KP(q)); },
    note: function (x, y, s, q, a) { return part(k.small(x, y, s, a), KP(q)); },
    mono: function (x, y, s, q) { return part(k.mono(x, y, s), KP(q)); },
    // a straight arrow from (x1, y1) to (x2, y2)
    a: function (x1, y1, x2, y2, q, c, f) { var d = Math.hypot(x2 - x1, y2 - y1), e = [x2 - (x2 - x1) / d * 12, y2 - (y2 - y1) / d * 12]; return part(arrow('M' + x1 + ',' + y1 + ' L' + e[0] + ',' + e[1], [x2, y2], c || NAVY, Object.assign({ a: Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI }, f)), KP(q, { cls: 'draw keep', now: [] })); },
    path: function (d, tip, q, c, f) { return part(arrow(d, tip, c || NAVY, f), KP(q, { cls: 'draw keep', now: [] })); },
    box: function (x, y, w, h, q, f) { return gh(x, y, w, h, q) + part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11"' + (f ? ' style="' + f + '"' : '') + '/>', KP(q)); },
    dash: function (x, y, w, h, q, c) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="' + (c || '#9AA5BA') + '" stroke-width="2" stroke-dasharray="7 6"/>', KP(q)); },
    paper: function (x, y, w, h, title, q, c) { return gh(x, y, w, h, q) + part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c || '#5E9698'), KP(q)); },
    win: function (x, y, w, h, title, icon, q) { return gh(x, y, w, h, q) + part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon), KP(q)); },
    row: function (x, y, w, a, b, q, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(q)); },
    card: function (x, y, w, rows, q, c) { var h = 26 + rows.length * 34; return gh(x, y, w, h, q) + part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (z, i) { return text(x + 22, y + 38 + i * 34, z, i ? {} : B); }).join(''), KP(q)); },
    // code: lines are [html, time]; the first line stands 86 below the top, each one 38 more
    code: function (x, y, w, title, lines, q, c) { return t.paper(x, y, w, 80 + lines.length * 38, title, q, c || '#8793AC') + lines.map(function (l, i) { var ly = y + 86 + i * 38; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), O(l[1], { cls: 'code' })); }).join(''); },
    // a table: xs the left edges of the columns (from x), rows [[cell, cell], time]
    table: function (x, y, w, xs, heads, rows, q, h) { h = h || 54; return gh(x, y, w, 52 + rows.length * h, q) + part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (52 + rows.length * h) + '" rx="12"/><path class="rule" d="M' + x + ',' + (y + 50) + ' H' + (x + w) + '"/>' + heads.map(function (a, i) { return text(x + xs[i], y + 34, a, { s: bold }); }).join(''), KP(q)) + rows.map(function (l, i) { var ry = y + 50 + i * h; return part('<rect class="hl" x="' + (x + 8) + '" y="' + (ry + 5) + '" width="' + (w - 16) + '" height="' + (h - 8) + '" rx="8"/>' + l[0].map(function (a, j) { return text(x + xs[j], ry + h / 2 + 9, a, j ? {} : B); }).join(''), KP(l[1])); }).join(''); },
    net: function (x, y, z, id, q, tag) { return k.brain(x, y, z, id, O(q), tag); },
    // one thing that moves: k.fly(id, ...)
    fly: function (id, s, q) { return part('<g id="' + id + '">' + s + '</g>', KP(q)); },
    msg: function (x, y, lines, q, f) { var m = k.msg(x, y, lines, f); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(q)); },
    ok: function (x, y, q) { return part('<circle cx="' + x + '" cy="' + y + '" r="16" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.8"/>' + k.tick(x, y), KP(q)); },
    no: function (x, y, q) { return part(k.cross(x, y), KP(q)); },
    bar: function (x, y, w, h, s, q, c, f) { return gh(x, y, w, h, q) + part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (c || '#A9B9D6') + '"/>' + (s ? text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', s: bold + (f ? ';fill:' + f : '') }) : ''), KP(q)); },
    lines: function (x, y, ws, q, c) { return part('<path d="' + ws.map(function (w, i) { return 'M' + x + ',' + (y + i * 22) + ' h' + w; }).join(' ') + '" stroke="' + (c || '#C3CAD8') + '" stroke-width="8" stroke-linecap="round" fill="none"/>', KP(q)); },
    // a small page with its number
    pg: function (x, y, w, s, q, st) { var h = w * 1.35, d = st === 'gone'; return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + (d ? 'none' : st === 'hot' ? '#DCE5F4' : '#fff') + '" stroke="' + (d ? '#C9B3AB' : st === 'hot' ? NAVY : '#8793AC') + '" stroke-width="' + (st === 'hot' ? 2.2 : 1.4) + '"' + (d ? ' stroke-dasharray="4 4"' : '') + '/>' + (s ? text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', s: bold }) : d ? '' : '<path d="M' + (x + w * .2) + ',' + (y + h * .3) + ' h' + w * .6 + ' M' + (x + w * .2) + ',' + (y + h * .5) + ' h' + w * .6 + ' M' + (x + w * .2) + ',' + (y + h * .7) + ' h' + w * .35 + '" stroke="#C3CAD8" stroke-width="2" fill="none"/>'), KP(q)); },
    man: function (who, x, y, z, q, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 38, tag) : ''), O(q)); },
    // a person in a room, solid
    who: function (g, u, v, who, q, f) { var p = at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, who, f)), O(q), halo(p[0], p[1], 30 * g.f, 14 * g.f)); },
    thing: function (name, g, u, v, q, f) { var p = at(g, u, v); return k.solid(draw(name, p[0], p[1], g.f, f || {}), O(q), halo(p[0], p[1], 40 * g.f, 18 * g.f)); },
    room: function (g, q, f) { return part(draw('OfficeRoom', g.x, g.y, g.f, f || {}), KP(q)); }
  };
  // a box with a sign and a name; icon: model, code, serve, chat, data. (x, y): its middle
  t.mod = function (x, y, w, s, q, c, icon) { var z = typeof q === 'object' ? Object.assign({}, q, { now: [] }) : typeof q === 'number' ? q : q.split(' ').filter(function (e, i) { return !i || e[0] === '>'; }).map(function (e, i) { return i || e.indexOf('@') < 0 || e.slice(-1) === '~' ? e : e + '~'; }).join(' '); return t.box(x - w / 2, y - 32, w, 64, q, c ? 'fill:' + c : '') + part(k.icon(icon || 'model', x - w / 2 + 32, y, 1.15), KP(z)) + t.txt(x - w / 2 + 60, y + 8, s, z, B); };
  t.ANA = { top: '#A8604F', topD: '#8A4C3E', hair: '#4A3325', cut: 'long', skin: '#E3BFA2', skinD: '#C79F80', wears: 'cardigan', pants: '#4A5265', pantsD: '#3B4254' };
  // an object of the store as one solid thing; (x, y) its place, f its size
  t.obj = function (name, x, y, f, q, o) { return k.solid(draw(name, x, y, f, o || {}), KP(q)); };
  // a floor without walls; U, V: half its sides
  t.floor = function (x, y, f, U, V, q, c) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + f + ')">' + P.shadow(0, 0, -U, U, -V, V) + P.box(0, 0, -U, U, -V, V, -8, 0, c || { t: '#EEEAE1', l: '#D8D1C3', r: '#C4BBAA' }) + '</g>', KP(q)); };
  k.t = t;
})();
/* New objects for the bathroom of step 3: Shower (a tray in the corner, tiles, a glass wall, a pipe with a head), ShowerWater (the water that runs), ShowerGap (the red edge with no seal). (x, y) is the place of the BathRoom */
(function () {
  var P = PRO, K = P.K, Q = P.Q, n = P.n, box = P.box, U0 = 26, U1 = 82, V0 = -6, V1 = 37;
  var pt = function (x, y, u, v, z) { return Q(x, y, u, v, z || 0).map(n).join(','); }, ln = function (d, c, w, a) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (a || '') + '/>'; };
  K.Shower = function (x, y) {
    var g = '', i, a = Q(x, y, 62, V1 - 1, 0), h = Q(x, y, 62, V1 - 16, 72);
    for (i = U0 + 11; i < U1; i += 11) g += 'M' + (i) + ',14 V94 '; for (i = 25; i < 94; i += 11) g += 'M' + U0 + ',' + i + ' H' + U1 + ' ';
    var s = '<g transform="' + P.onU(x, y, 38, 94) + '"><rect x="' + U0 + '" y="14" width="' + (U1 - U0) + '" height="80" fill="#C6DDE2"/><path d="' + g + '" stroke="#fff" stroke-width="1.1" fill="none"/></g>';
    s += P.shadow(x, y, U0, U1, V0, V1) + box(x, y, U0, U1, V0, V1, 0, 7, { t: '#FFFFFF', l: '#EDF0F3', r: '#D5DAE2' }) + '<path d="M' + pt(x, y, U0 + 4, V0 + 4, 7.2) + ' L' + pt(x, y, U1 - 4, V0 + 4, 7.2) + ' L' + pt(x, y, U1 - 4, V1 - 4, 7.2) + ' L' + pt(x, y, U0 + 4, V1 - 4, 7.2) + ' Z" fill="#DCE8EE" stroke="#A9B8CC" stroke-width=".8" stroke-linejoin="round"/>';
    s += ln('M' + n(a[0]) + ',' + n(a[1] - 26) + ' V' + n(a[1] - 78) + ' L' + n(h[0]) + ',' + n(h[1] - 5) + ' V' + n(h[1]), '#5B6785', 3.4) + ln('M' + n(a[0] - 4) + ',' + n(a[1] - 34) + ' h8', '#5B6785', 3.4) + '<path d="M' + n(h[0] - 9) + ',' + n(h[1] + 3.6) + ' q9,-9 18,0 q-9,4.600 -18,0 Z" fill="#8792A8" stroke="#46536E" stroke-width="1" stroke-linejoin="round"/>';
    return s + '<path d="M' + pt(x, y, U0 + 1, V0 + 1, 7) + ' L' + pt(x, y, U0 + 1, V1, 7) + ' L' + pt(x, y, U0 + 1, V1, 74) + ' L' + pt(x, y, U0 + 1, V0 + 1, 74) + ' Z" fill="#B9D4EA" fill-opacity=".34" stroke="#6E86AB" stroke-width="1.4" stroke-linejoin="round"/>';
  };
  K.ShowerWater = function (x, y) { var h = Q(x, y, 62, V1 - 16, 72), b = Q(x, y, 62, V1 - 16, 7), s = '', i; for (i = 0; i < 5; i++) s += 'M' + n(h[0] - 7 + i * 3.5) + ',' + n(h[1] + 7) + ' L' + n(b[0] - 11 + i * 5.5) + ',' + n(b[1] - 2 + (i % 2) * 3) + ' '; return ln(s, '#4F8FD0', 1.7, ' stroke-dasharray="9 5"') + '<ellipse cx="' + n(b[0]) + '" cy="' + n(b[1]) + '" rx="18" ry="8" fill="#7FB0E0" fill-opacity=".7"/>'; };
  K.ShowerGap = function (x, y) { return ln('M' + pt(x, y, U0, V1 - 6, 1) + ' L' + pt(x, y, U0, V0, 1) + ' L' + pt(x, y, U1 - 2, V0, 1), '#B8472F', 3.4); };
  // the water on the floor, drawn around (0, 0) = the corner of the tray, so that it grows from there
  K.FloorWater = function () { return '<path d="M6,-3 C-14,-15 -30,-10 -38,-6 C-52,-7 -66,0 -62,8 C-60,16 -40,15 -30,20 C-14,27 12,24 22,17 C34,12 24,4 6,-3 Z" fill="#8DB9E6" fill-opacity=".85" stroke="#5F96CF" stroke-opacity=".6" stroke-width="1"/><path d="M-46,4 q10,-5 20,-2 M-14,14 q10,4 20,0" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="1.6" stroke-linecap="round"/>'; };
  P.SHOWER = { corner: [U0, V0] };
})();
