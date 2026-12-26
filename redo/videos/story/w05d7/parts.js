/* The helpers of this video: flat cards, sheets, windows, code, rooms with people. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E';
  var at = function (R, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [R.x + R.f * q[0], R.y + R.f * q[1]]; };
  var C = { blue: '#8DA3C4', plum: '#84749B', olive: '#8E9F66', teal: '#5E9698', red: RED, navy: NAVY, grey: '#8793AC', green: GREEN };
  // a sheet or a window with one of these titles stands there from the start of its step, and then it fills
  var FIRST = [], first = function (t, o) { return FIRST.indexOf(t) < 0 ? o : Object.assign({}, o, { on: 0, wait: 0 }); };
  k.h = {
    B: B, KP: KP, at: at, RED: RED, C: C, L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // a room of the store: R = { n: name, x, y, f: scale, U, V: half floor, o: options }
    room: function (R, o) { return part(k.under(R.x, R.y, R.U, R.V, R.f) + draw(R.n, R.x, R.y, R.f, R.o || {}), KP(o)); },
    // a thing on the floor of a room, solid
    put: function (R, name, u, v, o, f, z, hw) { var p = at(R, u, v, z); return k.solid(draw(name, p[0], p[1], R.f, f || {}), o, halo(p[0], p[1], (hw || 30) * R.f, (hw || 30) * R.f * .5)); },
    who: function (R, u, v, who, o, f, id) { var p = at(R, u, v), s = k.solid(draw('Figure', p[0], p[1], R.f, Object.assign({}, who, f)), o, halo(p[0], p[1], 30 * R.f, 14 * R.f)); return id ? '<g id="' + id + '">' + s + '</g>' : s; },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 40, tag) : ''), o); },
    obj: function (name, x, y, z, o, f, hw) { return part(halo(x, y, (hw || 30) * z, (hw || 30) * z * .5) + draw(name, x, y, z, f || {}), o); },
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(o)); },
    tag: function (s, x, y, o, to) { return part(label(x, y, s, to), o); },
    ltag: function (s, x, y, o, to) { return part(label(0, y, s, to, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { o = first(title, o); return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    // a row with a sign at its left: c = 'ok' | 'bad' | a colour
    srow: function (x, y, w, c, a, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + (c === 'ok' ? k.tick(x + 38, y - 8) : c === 'bad' ? k.xmark(x + 38, y - 8) : '<rect x="' + (x + 28) + '" y="' + (y - 18) + '" width="20" height="20" rx="5" fill="' + c + '"/>') + text(x + 62, y, a), KP(o)); },
    card: function (x, y, w, rows, o, c) { rows = [].concat(rows); w = Math.max(w, Math.max.apply(null, rows.map(function (q) { return k.tw(q); })) + 48); var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    win: function (x, y, w, h, title, icon, o) { o = first(title, o); return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon), KP(o)); },
    // a coloured block with a text in it (a part of a prompt, a share)
    block: function (x, y, w, h, s, c, o, f) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + c + '"/>' + (s ? text(x + 18, y + h / 2 + 8, s, Object.assign({ s: 'font-weight:650;fill:#fff' }, f)) : ''), KP(o)); },
    // code: lines [html, on, now, wait]
    code: function (x, y, w, title, lines, o, H) { H = H || 40; return k.h.paper(x, y, w, 80 + lines.length * H, title, '#8793AC', o) + lines.map(function (l, i) { var ly = y + 88 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1] === undefined ? o.on : l[1], off: o.off, now: l[2] || [], wait: l[3] === undefined ? (typeof o.wait === 'string' ? k.when(o.on || 1, o.wait) : o.wait || 0) + (o.on ? 120 * (i + 1) : 0) : l[3] }); }).join(''); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    // the bar with a coloured part, to scale
    bar: function (x, y, w, h, c, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(6, w / 2) + '" fill="' + c + '"/>', KP(o)); }
  };
})();

/* The hotel: a lobby, the reception with a binder, Nina and her dog. Dog: a dog from the side (from the video of w10d5). */
(function () {
  var k = KIT, h = k.h, P = PRO, K = P.K, part = k.part, draw = k.draw, Q = P.Q, n = P.n, r = P.r, ln = P.stroke;
  K.Dog = function (x, y, o) {
    o = o || {}; var C = '#C99A6B', D = '#A97B50', E = '#7E5A39', LT = '#F3E4CF', a = P.lin(-22, 20, [[0, '#B98A5C'], [.5, '#CFA274'], [1, '#D8AE83']]), s = '', st = ' stroke="' + E + '" stroke-width=".8" stroke-linejoin="round" stroke-linecap="round"';
    var leg = function (d, f) { return '<path d="' + d + '" fill="' + f + '"' + st + '/>'; }, sole = function (cx, cy) { return '<path d="M' + (cx - 3) + ',' + (cy - 3.4) + ' q3.4,-1.4 5.4,0 q2.6,.8 2.4,2.6 q-.2,.9 -1.4,.9 h-5.6 q-1.4,0 -1.2,-1.6 Z" fill="' + LT + '"' + st + '/>'; };
    s += '<ellipse cx="1" cy="0" rx="25" ry="5" fill="#1B2B4D" fill-opacity=".2" filter="url(#soft2)"/><defs>' + a.d + '</defs>';
    // the far legs
    s += leg('M-12,-15 L-9.6,-8 L-11,-2 h4.6 L-5,-8.4 L-5.4,-15 Z', D) + sole(-8.6, -.6) + leg('M7,-14 L7.4,-2 h4.4 L13,-14 Z', D) + sole(9.8, -.6);
    // the tail, the body
    s += '<path d="M-18.6,-23.6 C-25,-25 -28.6,-30 -28.4,-36.6 C-28.2,-38.6 -25.8,-38.6 -25.4,-36.8 C-24.6,-32 -21.6,-29 -16.6,-28 Z" fill="' + C + '"' + st + '/>';
    s += '<path d="M-19.6,-24.6 C-15,-29.4 -6,-27.6 2,-28 C6,-28.4 9,-31 11,-35.4 L22,-30 C20.6,-25 19.8,-20 17,-15.4 C13.6,-10.6 6,-12.4 -1,-13.4 C-8,-14.4 -11,-11.4 -16.6,-12 C-22,-13 -23,-20.4 -19.6,-24.6 Z" fill="url(#' + a.id + ')"' + st + '/>';
    s += '<path d="M19.6,-23 C18.6,-18.6 16.6,-14.6 13.4,-13.4 C11.4,-17 13.4,-22.6 16.6,-25.4 Z" fill="' + LT + '"/>';
    // the near legs
    s += leg('M-20.4,-20 C-14,-23.4 -9,-18.4 -10.4,-13 L-13.4,-8.6 L-12.6,-2 h-4.8 L-19,-9 C-21.4,-12.6 -22.4,-17 -20.4,-20 Z', C) + sole(-15, 0);
    if (o.lift) s += leg('M10.4,-19 C14,-20.4 17.4,-18 17,-14.4 L21.4,-11.6 L18.4,-7 L11.6,-11.4 C9.4,-13.4 9,-17 10.4,-19 Z', C) + '<path d="M18,-7.2 q1,-3.6 3.6,-4.6 q3,.6 2.8,3.4 q-.4,3 -3,3.4 q-2.6,0 -3.4,-2.2 Z" fill="' + (o.red ? '#D98A78' : LT) + '"' + st + '/>';
    else s += leg('M10.6,-20 C14.6,-21 17.4,-18.4 16.8,-14 L15.6,-2 h-4.8 L10.4,-12 C9.4,-14.6 9.2,-18 10.6,-20 Z', C) + sole(13.6, 0) + (o.red ? '<ellipse cx="15.2" cy="-2.2" rx="2.6" ry="1.7" fill="#C0584A"/>' : '');
    // the head: skull, muzzle, ear, eye, collar
    s += ln('M10.4,-31 Q15.6,-24.6 21.4,-25.4', '#2C4273', 2.6) + '<circle cx="19.6" cy="-23.6" r="1.7" fill="#E3C27A" stroke="#A3803F" stroke-width=".5"/>';
    s += '<path d="M11.6,-37 C11.6,-43.6 17,-46.4 22,-44.8 C25,-43.8 26.6,-41.4 27.6,-39.4 L34.6,-37.6 C36.8,-36.8 36.8,-33.4 34.8,-32 C31.4,-29.8 26.4,-29.4 22.4,-29.2 C15.6,-29 11.6,-31.8 11.6,-37 Z" fill="url(#' + a.id + ')"' + st + '/>';
    s += '<path d="M27.6,-35.4 C30,-37.4 33,-37.6 35.4,-36.6 C36.6,-35 36.2,-33 34.8,-32 C32,-30.2 28.6,-29.7 25.4,-29.4 C25.2,-31.6 26,-34 27.6,-35.4 Z" fill="' + LT + '"/>' + ln('M34.4,-33.4 Q31.4,-31.6 28.6,-32.4', E, .9);
    s += '<path d="M33.2,-38.2 q3.4,-.4 3.8,1.4 q0,2 -2.2,2.2 q-1.8,-.8 -1.6,-3.6 Z" fill="#3A2C26"/><circle cx="25.4" cy="-38.4" r="1.35" fill="#2F2624"/><circle cx="25.9" cy="-38.9" r=".42" fill="#fff"/>' + ln('M23.6,-41.2 q1.6,-1 3,-.2', E, .8);
    s += '<path d="M14.2,-43.2 C9.4,-42.4 7.4,-35 9,-30.4 C10.2,-27.6 14.4,-28.4 16,-31.4 C17.6,-34.6 18.6,-39.4 17.6,-42.2 C16.8,-43.8 15.6,-43.6 14.2,-43.2 Z" fill="' + D + '"' + st + '/>';
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')' + (o.flip ? ' scale(-1 1)' : '') + '">' + s + '</g>';
  };
  var STEEL = { t: '#E3E9F1', l: '#B4C0D2', r: '#8B9AB3' };

  h.REC = { top: '#46536E', topD: '#36425C', hair: '#5B4032', cut: 'short', wears: 'shirt', tie: 1, pants: '#3F4B66', pantsD: '#323D56' };
  h.YOU = { top: '#8DA3C4', topD: '#6E86AB', hair: '#5B4032', cut: 'crop', wears: 'jumper', pants: '#4F5668', pantsD: '#3E4556' };
  var R = h.R = { n: 'HotelLobby', x: 380, y: 396, f: 1.5, U: 104, V: 68, o: { rows: 2 } };
  // the lobby with the counter; book: 'binder' | 'open'
  h.lobby = function (o) { return h.room(R, Object.assign({}, o, { now: [] })); };
  h.counter = function (book, o) { var p = h.at(R, 22, 4); return part(k.halo(p[0], p[1] - 24, 96, 74) + draw('HotelCounter', p[0], p[1], R.f * 1.12, { who: h.REC, book: book, on: 2 }), h.KP(o)); };
  h.nina = function (o, f) { return h.who(R, -44, -34, k.CAST.Nina, o, f); };
  h.dog = function (o) { var p = h.at(R, -61, -49); return k.solid(draw('Dog', p[0], p[1], R.f * .5, {}), o, k.halo(p[0], p[1], 26, 11)); /* a small dog: the page says that small dogs can stay */ };
})();
