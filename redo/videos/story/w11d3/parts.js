/* The flat helpers of this video (k.z): sheets, rows, tiles, code lines, badges, arrows, a person at a desk. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = { s: 'font-weight:650' }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E';
  var esc = function (s) { return s; }, box = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 15) + '"/>'; };
  var z = {
    B: B, KP: KP, RED: RED, OK: 'font-weight:650;fill:#4C7A57', NO: 'font-weight:650;fill:#8E4636',
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    at: function (g, u, v, h) { var q = Q(0, 0, u, v, h || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; },
    txt: function (x, y, s, o, f) { return part([].concat(s).map(function (q, i) { return text(x, y + i * 34, q, f); }).join(''), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    // name cards in one row, with an equal space: [[text, options]]
    tags: function (x, y, list, g) { return list.map(function (q) { var r = z.ltag(q[0], x, y, q[1]); x += k.tw(q[0]) + 30 + (g || 16); return r; }).join(''); },
    // steps in one row with an arrow between them: [[text, options]]
    chain: function (x, y, list, g) { g = g || 58; return list.map(function (q, i) { var o = q[1], r = (i ? z.ar('M' + (x - g + 7) + ',' + y + ' H' + (x - 19), [x - 7, y], { on: o.on, wait: o.wait }) : '') + z.ltag(q[0], x, y, o); x += k.tw(q[0]) + 30 + g; return r; }).join(''); },
    // a name card with a line to the point `to` of a drawing
    lead: function (s, x, y, to, o) { return part(label(x, y, s, to), o); },
    rtag: function (s, x, y, o) { return part(label(0, y, s, null, { right: x }), o); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    paper: function (x, y, w, h, title, c, o) { return part(box(x, y, w, h) + k.paper(x, y, w, h, title, c), KP(o)); },
    sheet: function (x, y, w, h, o) { return part(box(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part(box(x, y, w, h, 19) + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: f || B.s }) : ''), KP(o)); },
    // the value of a row alone, when it comes later than its name
    val: function (x, y, w, b, o, f) { return part(text(x + w - 24, y, b, { a: 'end', s: f || B.s }), KP(o)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(box(m.x, y, m.w, m.h, 18) + m.s, KP(o)); },
    // a tile: an icon, a bold name and lines below
    tile: function (x, y, w, h, icon, title, sub, o) { return part(box(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (icon ? k.icon(icon, x + 32, y + 34) : '') + text(x + (icon ? 58 : 20), y + 42, title, B) + [].concat(sub || []).map(function (q, i) { return text(x + 20, y + 84 + i * 32, q); }).join(''), KP(o)); },
    // a sealed container: a box with ribs, its name on top
    cont: function (x, y, w, h, title, o, c) { c = c || ['#DCE5F4', '#6E86AB']; var s = box(x, y, w, h) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#fff" stroke="' + c[1] + '" stroke-width="2.4" filter="url(#lift)"/><path d="M' + (x + 1.4) + ',' + (y + 50) + ' V' + (y + 11) + ' a9.6,9.6 0 0 1 9.6,-9.6 H' + (x + w - 11) + ' a9.6,9.6 0 0 1 9.6,9.6 V' + (y + 50) + ' Z" fill="' + c[0] + '"/><path d="M' + (x + 1.4) + ',' + (y + 50) + ' H' + (x + w - 1.4) + '" stroke="' + c[1] + '" stroke-width="1.4"/>', i; for (i = 0; i < 4; i++) s += '<path d="M' + (x + w - 20 - i * 9) + ',' + (y + 15) + ' v22" stroke="' + c[1] + '" stroke-width="2.4" stroke-linecap="round" stroke-opacity=".55"/>'; return part(s + text(x + 20, y + 34, title, B), KP(o)); },
    // a panel of code: lines are [html, on, now, wait]
    code: function (x, y, w, title, lines, o, H) { H = H || 40; var a = z.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o); return a + lines.map(function (l, i) { var ly = y + 88 + i * H; return l ? part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1], now: l[2] || [], wait: l[3] || 0 }) : ''; }).join(''); },
    badge: function (x, y, c, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + (c ? '#EAF1E8' : '#F6E9E4') + '" stroke="' + (c ? GREEN : RED) + '" stroke-width="1.8"/>' + (c ? k.tick(x, y) : '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>'), KP(o)); },
    net: function (x, y, s, id, o, tag) { return k.brain(x, y, s, id, o, tag); },
    // one bar: x, y its corner, and a text at its right end
    bar: function (x, y, w, h, c, s, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + c + '"/>' + (s ? text(x + w + 14, y + h / 2 + 8.2, s, B) : ''), KP(o)); },
    person: function (who, x, y, s, o, f, tag) { return part(halo(x, y, 31 * s, 15 * s) + draw(who === 'Cook' ? 'Cook' : 'Figure', x, y, s, Object.assign({}, k.CAST[who], f)) + (tag === 0 ? '' : label(x, y + 40, tag || who)), o); },
    // a person who sits behind a desk with a laptop; (x, y): the middle of the desk
    atDesk: function (who, x, y, s, o, f) { var q = Q(0, 0, -5, 17); return part(halo(x, y, 52 * s, 28 * s) + draw('Figure', x + q[0] * s, y + q[1] * s, s, Object.assign({ pose: 'type' }, k.CAST[who], f)) + draw('Desk', x, y, s), KP(o)); }
  };
  // the empty place of a sheet that comes later: it stands there from the start of the step. o.ghost: 0 = no place
  // late: a card with a title comes in with its first content, and not before it. m: {step: [start of the title, ...]}
  z.late = function (m) { Object.keys(m).forEach(function (n) { var f = k.S[n]; k.S[n] = function () { var r = f.apply(k.S, arguments), q = r.s.split('<g class="part '), g = function (t, a) { return +(new RegExp('data-' + a + '="([-\\d.]+)"').exec(t) || [0, 0])[1]; };
    m[n].forEach(function (t) { var i, j, c, b, p, best = null; for (i = 1; i < q.length; i++) if (q[i].indexOf('>' + t) > 0 && /<rect class="(sheet|card)"/.test(q[i])) break; if (i >= q.length) throw new Error('late ' + n + ': no card ' + t);
      c = /<rect class="(?:sheet|card)" x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"/.exec(q[i]).slice(1).map(Number);
      for (j = 1; j < q.length; j++) { if (j === i) continue; b = q[j].replace(/<rect class="hl"[^>]*>/g, ''); p = /translate\(([-\d.]+)[ ,]([-\d.]+)\)|M ?([-\d.]+)[ ,]([-\d.]+)|x="([-\d.]+)" y="([-\d.]+)"|cx="([-\d.]+)" cy="([-\d.]+)"/.exec(b); if (!p) continue; p = p.slice(1).filter(function (v) { return v !== undefined; }).map(Number); if (p[0] < c[0] - 2 || p[0] > c[0] + c[2] || p[1] < c[1] + 50 || p[1] > c[1] + c[3]) continue; b = [g(q[j], 'on'), g(q[j], 'wait')]; if (!best || b[0] < best[0] || b[0] === best[0] && b[1] < best[1]) best = b; }
      if (best && best[0] > g(q[i], 'on')) q[i] = q[i].replace(/data-on="\d+"/, 'data-on="' + best[0] + '"').replace(/data-wait="[^"]*"/, 'data-wait="' + Math.max(0, best[1] - 600) + '"'); });
    r.s = q.join('<g class="part '); return r; }; }); };
  z.gh = function () { return ''; };   // no pale place holders: each object comes in at its word
  [['paper', 6], ['sheet', 4], ['win', 6], ['tile', 7], ['cont', 5]].forEach(function (q) { var f = z[q[0]]; z[q[0]] = function (x, y, w, h) { return z.gh(x, y, w, h, arguments[q[1]]) + f.apply(z, arguments); }; });
  k.z = z;
})();
/* New objects: PostRoom {n} (a room of a post office with six boxes for letters on the back wall; n: letters in the boxes, 0 to 18), PriceBook {} (an open book of prices that lies on a counter), LetterHeap {n} (envelopes that lie on a table). */
(function () {
  var P = PRO, K = P.K, Q = P.Q, T = P.T, r = P.r, n = P.n, ln = P.stroke, C = ['#8DA3C4', '#C07F6E', '#93AB90', '#D2B48C', '#A394B8', '#5E9698'];
  K.PostRoom = function (x, y, o) {
    o = o || {}; var g, w, i, j, a, b, m = o.n || 0, c;
    g = r(-58, 10, 92, 55, '#D8BE9C', { s: 1, rx: 2 });
    for (i = 0; i < 6; i++) { a = -55 + (i % 3) * 29.4; b = 13 + (i / 3 | 0) * 25.6; g += r(a, b, 27, 23.4, '#F3E9DB', { s: 1, rx: 1 }) + r(a, b, 27, 5.4, C[i], { rx: 1 }); c = Math.floor(m / 6) + (i < m % 6 ? 1 : 0); for (j = 0; j < Math.min(3, c); j++) g += r(a + 4 + j * .8, b + 18.4 - j * 3.8, 18, 3.2, '#fff', { s: 1 }); }
    g += r(46, 18, 40, 28, '#fff', { s: 1, rx: 1.6 }) + ln('M52,26 h28 M52,32 h20 M52,38 h24', '#A9B5CD', 2);
    w = P.view(-36, 14, 62, 40, 2);
    return P.room(x, y, 104, 66, 94, T.sage, g, w, [-70, 66, -48, 26], { ground: 'wood' });
  };
  K.PriceBookShut = function (x, y) { var p = function (u, v, h) { var q = Q(0, 0, u, v, h || 0); return n(q[0]) + ',' + n(q[1]); }, f4 = function (a, b, c, d, fill) { return '<path d="M' + [a, b, c, d].join(' L') + ' Z" fill="' + fill + '" stroke="#47787B" stroke-width=".8" stroke-linejoin="round"/>'; };
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')">' + f4(p(-6, 7), p(6, 7), p(6, 7, 4), p(-6, 7, 4), '#F4F2EC') + f4(p(6, -7), p(6, 7), p(6, 7, 4), p(6, -7, 4), '#E2DED4') + f4(p(-6, -7, 4), p(6, -7, 4), p(6, 7, 4), p(-6, 7, 4), '#5E9698') + f4(p(-3.4, -3, 4.1), p(3.4, -3, 4.1), p(3.4, 1, 4.1), p(-3.4, 1, 4.1), '#fff') + '</g>'; };
  K.PriceBook = function (x, y) { var p = function (u, v, h) { var q = Q(0, 0, u, v, h || 0); return n(q[0]) + ',' + n(q[1]); }, s = '<path d="M' + p(-11, -7) + ' L' + p(11, -7) + ' L' + p(11, 7) + ' L' + p(-11, 7) + ' Z" fill="#5E9698" stroke="#47787B" stroke-width=".8" stroke-linejoin="round"/>', i; s += '<path d="M' + p(-10, -6, 1.4) + ' L' + p(0, -6, .6) + ' L' + p(0, 6, .6) + ' L' + p(-10, 6, 1.4) + ' Z M' + p(0, -6, .6) + ' L' + p(10, -6, 1.4) + ' L' + p(10, 6, 1.4) + ' L' + p(0, 6, .6) + ' Z" fill="#fff" stroke="#AEB8CB" stroke-width=".6" stroke-linejoin="round"/>'; for (i = 0; i < 4; i++) s += '<path d="M' + p(-8, 4 - i * 2.7, 1.4) + ' L' + p(-2, 4 - i * 2.7, 1) + ' M' + p(2, 4 - i * 2.7, 1) + ' L' + p(8, 4 - i * 2.7, 1.4) + '" stroke="#A9B5CD" stroke-width=".9"/>'; return '<g transform="translate(' + n(x) + ' ' + n(y) + ')">' + s + '</g>'; };
  K.LetterHeap = function (x, y, o) { var m = (o && o.n) || 3, s = '', i, e = function (u, v, h) { var p = function (a, b) { var q = Q(0, 0, u + a, v + b, h); return n(q[0]) + ',' + n(q[1]); }; return '<path d="M' + p(-7, -4.6) + ' L' + p(7, -4.6) + ' L' + p(7, 4.6) + ' L' + p(-7, 4.6) + ' Z" fill="#fff" stroke="#8792A8" stroke-width=".6" stroke-linejoin="round"/><path d="M' + p(-7, 4.6) + ' L' + p(0, -.4) + ' L' + p(7, 4.6) + '" fill="none" stroke="#8792A8" stroke-width=".6"/>'; }; for (i = 0; i < m; i++) s += e([-6, 6, -1, 3, -4][i % 5], [1, -1, 2, 0, -1][i % 5], i * 1.3); return '<g transform="translate(' + n(x) + ' ' + n(y) + ')">' + s + '</g>'; };
})();
