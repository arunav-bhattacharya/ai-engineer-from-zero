/* The helpers of this video (the same as in "Calling a model from code"): a short way to write the times, flat cards, code, tables, pages, the office rooms.
   Times: O('3@word') comes in at this word and has the highlight there; '3@word~' without the highlight; '0 2@x 4@y' is there from the start, highlight at 2@x and 4@y; '>5@w' goes away.
   New objects (PRO.K): OfficeRoom (a calm office: a shelf with binders, a window, a clock; tone), PaperStack (n sheets that lie on each other), Drill (a drill from the side) */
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
  // a drill from the side, it looks right; (x, y): the end of its handle
  K.Drill = function (x, y) {
    var e = ' stroke="#4E5E7E" stroke-width="1" stroke-linejoin="round"';
    return '<g transform="translate(' + P.n(x) + ' ' + P.n(y) + ')"><path d="M-6,-4 L-3,-24 H7 L5,-4 Z" fill="#46536E"' + e + '/><rect x="-9" y="-5" width="17" height="9" rx="3" fill="#6E86AB"' + e + '/><rect x="-13" y="-38" width="32" height="16" rx="6" fill="#8DA3C4"' + e + '/><path d="M-8,-34 H14" stroke="#C5D3E8" stroke-width="2.4" stroke-linecap="round"/><path d="M19,-35 L27,-33 V-27 L19,-25 Z" fill="#46536E"' + e + '/><path d="M27,-30 H47" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/><path d="M6,-22 q4,2 2,6" stroke="#A06353" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>';
  };
  // the bathroom of the story. g: {x, y, f}; o: what is there: tiles, cabinet, tub
  t.bath = function (g, q, o) { o = o || {}; return part((o.room === 0 ? '' : draw('BathRoom', g.x, g.y, g.f, {})) + (o.tiles ? draw('WallTiles', g.x, g.y, g.f, { cm: 80 }) : '') + (o.cabinet ? draw('Cabinet', g.x, g.y, g.f, { cm: 80, pipe: 1 }) : '') + (o.pipe ? draw('WallPipe', g.x, g.y, g.f, { cm: 80 }) : '') + (o.tub ? draw('Tub', g.x, g.y, g.f, {}) : ''), KP(q)); };
  t.crew = function (g, u, v, q, f) { var p = at(g, u, v); return k.solid(draw('Crew', p[0], p[1], g.f, Object.assign({ job: 'pipe', tool: 'wrench' }, f)), O(q), halo(p[0], p[1], 30 * g.f, 14 * g.f)); };
  k.t = t;
})();
