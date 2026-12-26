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
/* New objects (PRO.K): LineBelt (a long factory belt), LineStation {c} (one station over that belt), LinePart {bad, m} (a part on the belt), FlourBag, HomeCake {flat} (a round apple cake). */
(function () {
  var P = PRO, K = P.K, Q = P.Q, box = P.box, n = P.n, STEEL = { t: '#DDE2EB', l: '#C3CBD9', r: '#A3AEC2' };
  K.LineBelt = function (x, y) { var L = 190, s = P.shadow(x, y, -L, L, -17, 17), u; for (u = -176; u <= 176; u += 88) s += box(x, y, u - 2.4, u + 2.4, 10, 14, 0, 22, STEEL) + box(x, y, u - 2.4, u + 2.4, -14, -10, 0, 22, STEEL); return s + box(x, y, -L, L, -17, 17, 22, 28, STEEL, { R: 4 }) + P.plate(x, y, -L + 4, L - 4, -12, 12, 28.2, '#7683A0', { R: 3 }); };
  K.LineStation = function (x, y, o) { var c = P.T[(o || {}).c || 'teal'], C = { t: c.t, l: c.m, r: c.d }; return box(x, y, -17, 17, 18, 26, 0, 62, C, { R: 3 }) + box(x, y, -17, 17, -26, 26, 62, 76, C, { R: 4 }) + box(x, y, -4, 4, -4, 4, 50, 62, STEEL, { R: 2 }); };
  K.LineFoot = function (x, y, o) { var c = P.T[(o || {}).c || 'teal']; return box(x, y, -17, 17, -26, -18, 0, 62, { t: c.t, l: c.m, r: c.d }, { R: 3 }); };
  K.LinePart = function (x, y, o) { o = o || {}; var c = o.bad ? { t: '#E3C6BD', l: '#C48C7D', r: '#A06353' } : { t: '#DCE5F4', l: '#A9BEDC', r: '#8DA3C4' }, s = box(x, y, -9, 9, -7, 7, 0, 7, c, { R: 2 }); if ((o.m || 0) > 0) s += o.bad ? '<g transform="rotate(24 ' + n(x) + ' ' + n(y - 10) + ')">' + box(x + 4, y - 7, -5, 5, -4, 4, 0, 9, c, { R: 2 }) + '</g>' : box(x, y, -5, 5, -4, 4, 7, 16, c, { R: 2 }); return s; };
  K.HomeCake = function (x, y, o) { o = o || {}; var h = o.flat ? 4 : 14, c = o.flat ? ['#B98F62', '#C9A57E'] : ['#E3C9A9', '#F1E0C6'], e = ' stroke="#8A6A48" stroke-opacity=".6" stroke-width=".9"', s = '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="22" ry="10" fill="#fff" stroke="#8793AC" stroke-opacity=".6" stroke-width=".9"/><path d="M' + n(x - 16) + ',' + n(y - h) + ' v' + h + ' q16,9.6 32,0 v' + -h + ' Z" fill="' + c[0] + '"' + e + '/><ellipse cx="' + n(x) + '" cy="' + n(y - h) + '" rx="16" ry="7" fill="' + c[1] + '"' + e + '/>', i; for (i = 0; i < 6; i++) { var a = i / 6 * 6.283; s += '<ellipse cx="' + n(x + Math.cos(a) * 9.4) + '" cy="' + n(y - h + Math.sin(a) * 4) + '" rx="3.6" ry="1.7" fill="' + (o.flat ? '#A9835A' : '#D9A27E') + '" transform="rotate(' + n(a * 57.3) + ' ' + n(x + Math.cos(a) * 9.4) + ' ' + n(y - h + Math.sin(a) * 4) + ')"/>'; } return s; };
  // the same cake after four pieces: the front half is gone, and the inside shows
  K.CutCake = function (x, y) {
    var h = 14, e = ' stroke="#8A6A48" stroke-opacity=".6" stroke-width=".9" stroke-linejoin="round"', D = Math.PI / 180, p = function (a, z) { return n(x + 16 * Math.cos(a * D)) + ',' + n(y - z + 7 * Math.sin(a * D)); }, c = function (z) { return n(x) + ',' + n(y - z); }, A = 14, B = 150, s, i;
    var wall = function (a, b) { return '<path d="M' + p(a, h) + ' A16,7 0 0 1 ' + p(b, h) + ' L' + p(b, 0) + ' A16,7 0 0 0 ' + p(a, 0) + ' Z" fill="#E3C9A9"' + e + '/>'; }, cut = function (a, f) { return '<path d="M' + c(h) + ' L' + p(a, h) + ' L' + p(a, 0) + ' L' + c(0) + ' Z" fill="' + f + '"' + e + '/>'; };
    s = '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="22" ry="10" fill="#fff" stroke="#8793AC" stroke-opacity=".6" stroke-width=".9"/>' + cut(A, '#EBCB98') + cut(B, '#F3DBB0') + wall(0, A) + wall(B, 180) + '<path d="M' + c(h) + ' L' + p(B, h) + ' A16,7 0 1 1 ' + p(A, h) + ' Z" fill="#F1E0C6"' + e + '/>';
    [180, 240, 300].forEach(function (a) { var u = n(x + Math.cos(a * D) * 9.4), v = n(y - h + Math.sin(a * D) * 4); s += '<ellipse cx="' + u + '" cy="' + v + '" rx="3.6" ry="1.7" fill="#D9A27E" transform="rotate(' + a + ' ' + u + ' ' + v + ')"/>'; });
    return s;
  };
  // a small plate with one piece of the cake
  K.CakePiece = function (x, y) { var q = function (a, b) { return n(x + a) + ',' + n(y + b); }, e = ' stroke="#8A6A48" stroke-opacity=".7" stroke-width=".7" stroke-linejoin="round"'; return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="10" ry="4" fill="#fff" stroke="#8793AC" stroke-width=".8"/><path d="M' + q(-6, -7) + ' L' + q(6, -5) + ' V' + n(y + 1) + ' L' + q(-6, -1) + ' Z" fill="#F3DBB0"' + e + '/><path d="M' + q(-6, -7) + ' L' + q(3, -10) + ' Q' + q(7, -8.5) + ' ' + q(6, -5) + ' Z" fill="#F1E0C6"' + e + '/>'; };
  // a paper bag of flour with an ear of wheat
  K.FlourBag = function (x, y) { var w = '', i; for (i = 0; i < 4; i++) w += '<ellipse cx="-1.9" cy="' + (-12 + i * 2.1) + '" rx="1.7" ry=".95" transform="rotate(38 -1.9 ' + (-12 + i * 2.1) + ')"/><ellipse cx="1.9" cy="' + (-12 + i * 2.1) + '" rx="1.7" ry=".95" transform="rotate(-38 1.9 ' + (-12 + i * 2.1) + ')"/>'; return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><path d="M-9,0 V-19 q0,-2 2,-2 h14 q2,0 2,2 V0 q0,1.6 -1.6,1.6 h-14.8 q-1.6,0 -1.6,-1.6 Z" fill="#F7F1E6" stroke="#B09376" stroke-width=".5"/><path d="M-9,-19 q0,-5 2,-5 h14 q2,0 2,5 Z" fill="#E6D3BC" stroke="#B09376" stroke-width=".5"/><g fill="#C9A06A">' + w + '</g><path d="M0,-13 V-1.6" stroke="#C9A06A" stroke-width=".7" stroke-linecap="round"/></g>'; };
})();
