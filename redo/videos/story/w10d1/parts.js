/* The helpers of this video: the hall of the flat, the list of scans, the rows of a trace, flat cards. Objects: objects-post.js, objects-clinic.js (House), objects-shop.js (PackTable) */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var SCANS = [['Mon 9:10', 'Shop', 'Label for Lakeside'], ['Tue 2:40', 'Depot', 'Sorted for Lakeside'], ['Wed 8:15', 'Van', 'Out for delivery'], ['Wed 11:30', 'Door', 'Delivered']];
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, SCANS: SCANS,
    HALL: { x: 352, y: 396, f: 1.48 }, HALL2: { x: 262, y: 288, f: .96 },
    tom: function (g, u, v, o, f, id) { var q = at(g, u, v); return part((id ? '<g id="' + id + '">' : '') + halo(q[0], q[1], 24 * g.f, 11 * g.f) + draw('Figure', q[0], q[1], g.f, Object.assign({}, k.CAST.Tom, f)) + (id ? '</g>' : ''), KP(o)); },
    thing: function (name, g, u, v, o, f) { var q = at(g, u, v); return part(draw(name, q[0], q[1], g.f, f || {}), KP(o)); },
    pic: function (name, x, y, z, o, f, hw) { return part((hw === 0 ? '' : halo(x, y, hw || 24 * z, (hw || 24 * z) * .46)) + draw(name, x, y, z, f || {}), KP(o)); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    // one row: cells = [[x, text, style or 0, anchor or 0], …]; the light band goes behind the full row
    row: function (x, y, w, cells, o, bad, h) { h = h || 44; return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y - h + 13) + '" width="' + (w - 20) + '" height="' + h + '" rx="8"/>' + cells.map(function (c) { return text(c[0], y, c[1], { s: c[2] || '', a: c[3] || '' }); }).join(''), KP(o)); },
    // the web page of the parcel with its scans. r: the times of the four rows
    scans: function (x, y, w, gap, o, r) { return t.paper(x, y, w, 80 + 4 * gap, 'Your parcel', '#5E9698', o) + SCANS.map(function (q, i) { return t.row(x, y + 72 + gap * (i + .5) + 9, w, r[i].bare ? [] : [[x + 26, q[0], 'fill:#5A6884'], [x + 166, q[1]], [x + 268, q[2], bold]], r[i]); }).join(''); },
    badge: function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + ({ bad: '#F6E9E4', ok: '#EAF1E8' }[c]) + '" stroke="' + ({ bad: RED, ok: GREEN }[c]) + '" stroke-width="1.8"/>' + (c === 'ok' ? k.tick(x, y) : '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>'); },
    mark: function (x, y, c, o) { return part(t.badge(x, y, c), KP(o)); },
    // the elbow of a tree: from the parent line down and to the right
    elbow: function (x, y0, y1, w) { return '<path d="M' + x + ',' + y0 + ' V' + y1 + ' H' + (x + w) + '" fill="none" stroke="#A9B5CD" stroke-width="2" stroke-linejoin="round"/>'; },
    card: function (x, y, w, h, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>', KP(o)); },
    line: function (x, y, s, o, st) { return part(text(x, y, s, { s: st || '' }), KP(o)); },
    bub: function (x, y, w, s) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="14" fill="#DCE5F4"/>' + text(x + w / 2, y + 30.2, s, { a: 'middle' }); }
  };
  k.p1 = t;
})();
