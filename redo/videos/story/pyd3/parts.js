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
/* New object: Stones {} (four round stones, to lie in an open MoveBox or on a table). */
(function () {
  var P = PRO, K = P.K, n = P.n;
  K.Stones = function (x, y) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ')">' + [[-9, -3, 8, 5.6], [8, -4, 7.4, 5.2], [-1, 1.4, 8.6, 6], [2, -7, 6.4, 4.6]].map(function (q, i) { return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="' + q[3] + '" fill="' + ['#9AA3B2', '#AEB6C3', '#8891A3', '#A5ADBB'][i] + '" stroke="#5B6785" stroke-width=".8"/><path d="M' + (q[0] - q[2] * .5) + ',' + (q[1] - q[3] * .4) + ' q' + n(q[2] * .4) + ',' + n(-q[3] * .4) + ' ' + n(q[2] * .9) + ',-.4" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1"/>'; }).join('') + '</g>'; };
})();

KIT.zz = KIT.z;
// version 3: the flat parts of the engine (k.work) with the parts of this video: a sheet with two lines, a number, a list of rules
(function () {
  var k = KIT, part = k.part, text = k.text, NAVY = k.NAVY, KP = k.work.KP, B = k.work.B, t = k.z = Object.assign({}, k.work), h = { hl: function (x, y, w, H, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (H + 12) + '" rx="' + (r || 12) + '"/>'; } };
  t.duo = function (x, y, w, a, b, o, c, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part(h.hl(x, y, w, 94, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  t.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  t.rules = function (Y, H, dos, donts) {
    var s = '', W = 532, X = [96, 652], HD = 56;
    [['Do', '#E3EFE3', dos], ['Do not', '#F6E9E3', donts]].forEach(function (c, j) {
      var x = X[j], o = { on: j ? 5 : 0, wait: 0 };
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP(o));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP(o));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return s;
  };
})();


/* The object of this video: two texts slide together and make one wrong number; a glass gate opens a value and makes a right number of it */
(function () {
  var k = KIT, v = k.studio, GONE = { x: 0, y: 0, o: 0, s: .001 };
  var g = k.jn = {
    GONE: GONE,
    html: function (id) { return '<div class="a d3" id="' + id + 'g" style="left:0;top:0;width:0;height:0">' + v.solid(id + 'track', '', 680, 190, 'slate', { d: 22, r: 30 }) + v.solid(id + 'a', '"100"', 210, 96, 'sky', { d: 84, fs: 44, r: 18 }) + v.solid(id + 'b', '"1.5"', 170, 96, 'violet', { d: 84, fs: 44, r: 18 }) + v.solid(id + 'j', '1001.5', 380, 96, 'clay', { d: 84, fs: 56, r: 18 }) + v.solid(id + 'n', '100.00', 210, 96, 'mint', { d: 84, fs: 44, r: 18 }) + v.solid(id + 'x', '"oops"', 210, 96, 'clay', { d: 84, fs: 44, r: 18 }) + v.glass(id + 'gl', 260, 170, '', { d: 150, r: 26, e: 8 }) + '</div>'; },
    p: { track: { x: 0, y: 0, z: -30 }, a0: { x: -210, y: 0, z: 48 }, b0: { x: 200, y: 0, z: 48 }, a1: { x: -104, y: 0, z: 48 }, b1: { x: 88, y: 0, z: 48 }, j: { x: 0, y: 0, z: 48 }, gl: { x: 0, y: -4, z: 60 }, out: { x: 215, y: 0, z: 48 }, in0: { x: -215, y: 0, z: 48 }, mid: { x: 0, y: 0, z: 48 } },
    set: function (id, st) { v.move(id + 'track', false, [[0, g.p.track]]); ['a', 'b', 'j', 'n', 'x', 'gl'].forEach(function (c) { v.move(id + c, false, [[0, st[c] ? g.p[st[c]] : GONE]]); }); }
  };
})();
