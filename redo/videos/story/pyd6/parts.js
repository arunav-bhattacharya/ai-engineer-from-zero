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
  // a person at a desk with a laptop
  t.desk = function (x, y, f, who, q) { var a = at({ x: x, y: y, f: f }, 6, 21); return part(draw('Figure', a[0], a[1] + 9 * f, f, Object.assign({ sit: 1, pose: 'type', flip: 1 }, who)), KP(q)) + k.solid(draw('Desk', x, y, f), KP(0)); };
  k.t = t;
})();

/* A piano, a practice room and a concert hall from the store of 3D objects */
(function () {
  var P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, onU = P.onU, onV = P.onV, r = P.r, n = P.n, mix = P.mix, ln = P.stroke, line = P.stroke, shadow = P.shadow;
  var WOOD = { t: '#B98A6A', l: '#A5785A', r: '#855C44' };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; }, pt = function (q) { return n(q[0]) + ',' + n(q[1]); };
  var WOOD = { t: '#B98A6A', l: '#A5785A', r: '#855C44' }, LEAF = { f: '#7E9FA6', d: '#567880', g: '#93B1B7' };
  K.UprightPiano = function (x, y) {
    var s = shadow(x, y, -32, 32, -20, 9), i, w = '';
    s += box(x, y, -30, 30, -8, 8, 0, 46, WOOD, { R: 2.4 }) + g(onU(x, y, -8, 46), r(-25, 6, 50, 12, '#C49A7C', { s: 1, w: .6, rx: 1.4 }) + r(-25, 31, 50, 10, '#B0805F', { s: 1, w: .6, rx: 1.4 }) + r(-9, 5, 18, 12, '#fff', { s: 1, w: .6, rx: .8 }) + line('M0,5.4 V16.6 M-6.6,9 h4.4 M-6.6,12 h4.4 M2.4,9 h4.4 M2.4,12 h4.4', '#9FB0CC', .8));
    [-26, 26].forEach(function (u) { s += box(x, y, u - 2, u + 2, -19, -15, 0, 20, WOOD, { R: 1 }); });
    s += box(x, y, -30, 30, -20, -8, 20, 25, WOOD, { R: 1.6 });
    for (i = 0; i < 14; i++) w += face([Q(x, y, -26 + i * 3.72, -18.6, 25.3), Q(x, y, -22.6 + i * 3.72, -18.6, 25.3), Q(x, y, -22.6 + i * 3.72, -10, 25.3), Q(x, y, -26 + i * 3.72, -10, 25.3)], '#fff', { R: .3 });
    for (i = 0; i < 13; i++) if (i % 7 !== 2 && i % 7 !== 6) w += face([Q(x, y, -23.4 + i * 3.72, -15, 25.7), Q(x, y, -21.4 + i * 3.72, -15, 25.7), Q(x, y, -21.4 + i * 3.72, -10, 25.7), Q(x, y, -23.4 + i * 3.72, -10, 25.7)], '#2B3750', { R: .2 });
    return s + w;
  };
  // the pianist on her stool, with the hands on the keys; (x, y): the place of the piano, as in UprightPiano. She is drawn in front of the piano
  K.Pianist = function (x, y) {
    var q = Q(x, y, -3, -30);
    return shadow(q[0], q[1], -8, 8, -8, 8) + [[-6, 5], [5, 5], [-6, -6], [5, -6]].map(function (a) { return box(q[0], q[1], a[0] - 1, a[0] + 1, a[1] - 1, a[1] + 1, 0, 17, WOOD, { R: .6 }); }).join('') + box(q[0], q[1], -8, 8, -8, 8, 17, 21, { t: '#6A5A7E', l: '#574968', r: '#463A55' }, { R: 2 }) + K.Figure(x - 25, y + 23, { sit: 'legs', who: 'sit3', nr: 2 });
  };
  K.ChoirRoom = function (x, y) {
    var U = 78, V = 58, H = 98, b, w, p = Q(x, y, -14, 46), q = Q(x, y, 64, 44);
    b = '<g transform="translate(30 2)">' + r(4, 18, 34, 42, '#fff', { s: 1, w: .8, rx: 1.4 }) + r(7, 21, 28, 36, '#CFD3E8', { rx: 1 }) + line('M17,46 V30 l10,-3 V43', '#2C4273', 1.8) + '<ellipse cx="14.6" cy="46.4" rx="2.9" ry="2.2" fill="#2C4273"/><ellipse cx="24.6" cy="43.4" rx="2.9" ry="2.2" fill="#2C4273"/>' + '</g>';
    w = P.view(-40, 22, 56, 38, 2, { green: 1 });
    return P.room(x, y, U, V, H, T.plum, b, w, [-44, 44, -44, 4]) + K.UprightPiano(p[0], p[1]) + P.plant(q[0], q[1]);
  };
  var WOOD = { t: '#B98A6A', l: '#A5785A', r: '#855C44' }, LEAF = { f: '#7E9FA6', d: '#567880', g: '#93B1B7' };
  // ---- a door on a wall, drawn in the plane of the wall. X: its left edge, H: the height of the wall, w and h: the size of the opening
  //      st: 'shut' | 'open' | 'stuck' (a small gap, and chairs in the gap); two: a door with two leaves; bar: a bar to push
  function door(X, H, w, h, st, o) {
    o = o || {}; var y = H - h, s = r(X - 4, y - 4, w + 8, h + 4, '#8FA6AC', { s: 1, rx: 1.4 }) + r(X, y, w, h, '#41505F'), leaf = function (a, b, far) {
      var d = far ? 5 : 0, m = (a + b) / 2;
      return '<path d="M' + a + ',' + y + ' L' + b + ',' + n(y + d) + ' V' + n(H - d * .4) + ' L' + a + ',' + H + ' Z" fill="' + (far ? LEAF.g : LEAF.f) + '" stroke="' + LEAF.d + '" stroke-width=".9" stroke-linejoin="round"/>' + (Math.abs(b - a) > 12 ? '<rect x="' + n(Math.min(a, b) + 5) + '" y="' + (y + 8) + '" width="' + n(Math.abs(b - a) - 10) + '" height="17" rx="1.4" fill="#D6E2F0" stroke="' + LEAF.d + '" stroke-width=".7"/>' + ln('M' + n(Math.min(a, b) + 4) + ',' + n(y + h * .56) + ' H' + n(Math.max(a, b) - 4), '#F4F6FA', 3.4) + ln('M' + n(Math.min(a, b) + 4) + ',' + n(y + h * .56) + ' H' + n(Math.max(a, b) - 4), LEAF.d, .6) : '');
    };
    if (st === 'open') { s += r(X + 1, y + 1, w - 2, h - 1, '#E9F0E4') + '<path d="M' + (X + 1) + ',' + H + ' L' + (X + 8) + ',' + (H - 9) + ' H' + (X + w - 1) + ' V' + H + ' Z" fill="#CFC9BC"/>' + leaf(X + w, X + w - 11, 1); if (o.two) s += leaf(X, X + 11, 1); }
    else if (st === 'stuck') { s += r(X + 1, y + 1, w - 2, h - 1, '#5B6878') + [0, 1, 2, 3, 4].map(function (i) { var b = H - 14 - i * 7; return ln('M' + (X + 1.6) + ',' + b + ' h10', '#D9B98F', 3) + ln('M' + (X + 2.6) + ',' + b + ' v-9', '#B98F64', 1.6); }).join('') + ln('M' + (X + 3.6) + ',' + (H - 13) + ' V' + (H - 2) + ' M' + (X + 9.6) + ',' + (H - 13) + ' V' + (H - 2), '#8A6A48', 1.8) + leaf(X + w, X + 11, 0); }
    else s += o.two ? leaf(X, X + w / 2, 0) + leaf(X + w / 2, X + w, 0) : leaf(X, X + w, 0);
    return s;
  }
  // the green sign over a way out
  function exit(cx, y) { return r(cx - 13, y, 26, 11, '#5C8A67', { s: 1, rx: 1.6 }) + ln('M' + (cx - 7) + ',' + (y + 5.5) + ' h12 m-4,-3 l4,3 l-4,3', '#fff', 1.7); }
  // the bell of the alarm on a wall; ring: with waves
  function bell(cx, cy, ring) { return (ring ? ln('M' + (cx - 13) + ',' + (cy - 8) + ' q-5,8 0,16 M' + (cx + 13) + ',' + (cy - 8) + ' q5,8 0,16 M' + (cx - 19) + ',' + (cy - 11) + ' q-7,11 0,22 M' + (cx + 19) + ',' + (cy - 11) + ' q7,11 0,22', '#A06353', 1.8) : '') + '<circle cx="' + cx + '" cy="' + cy + '" r="8.6" fill="#C07F6E" stroke="#8E4F41" stroke-width=".9"/><circle cx="' + cx + '" cy="' + cy + '" r="3.2" fill="#F4E2DD" stroke="#8E4F41" stroke-width=".7"/>'; }
  // a concert hall with a stage and a piano, a main door at the left and a side door at the back; main, side: 'shut', 'open' or 'stuck' (chairs stand in the way); ring: 1 = the alarm bell rings
  K.ConcertHall = function (x, y, o) {
    o = o || {}; var U = 124, V = 82, H = 104, b, w, p = Q(x, y, -58, 56, 9), i;
    // the back wall: a curtain behind the stage, the bell, the side door
    b = ''; for (i = 0; i < 9; i++) b += '<path d="M' + (-112 + i * 12) + ',10 h12 V94 q-6,4 -12,0 Z" fill="' + (i % 2 ? '#A394B8' : '#8E7FA6') + '"/>';
    b = '<g>' + b + '</g>' + r(-115, 6, 114, 6, '#6F6187', { s: 1, rx: 1.4 }) + bell(27, 30, o.ring) + door(50, H, 40, 66, o.side || 'shut') + exit(70, 18);
    w = door(-62, H, 46, 66, o.main || 'shut', { two: 1 }) + exit(-39, 18) + P.view(22, 20, 44, 34, 2, {});
    var s = P.room(x, y, U, V, H, T.blue, b, w, 0) + box(x, y, -118, -8, 22, 78, 0, 9, { t: '#DDC4A2', l: '#C6A880', r: '#A98A63' }) + K.UprightPiano(p[0], p[1]);
    return s;
  };
})();
