/* The small flat kit of this video (k.q12b): texts, name cards, sheets, rows. */
(function () {
  var k = KIT, part = k.part, text = k.text, label = k.label, KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, bold = 'font-weight:650', B = { s: bold }, glow = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 14) + '"/>'; };
  k.q12b = { B: B, KP: KP, bold: bold, RED: '#C07F6E',
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); }, note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); }, ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    paper: function (x, y, w, h, title, c, o) { return part(glow(x, y, w, h) + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    person: function (who, x, y, z, o, f) { return part(k.halo(x, y, 31 * z, 15 * z) + k.draw('Figure', x, y, z, Object.assign({}, who, f)), o); },
    ar: function (d, tip, o, c, f) { return part(k.arrow(d, tip, c || k.NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); } };
})();
/* Shared by the steps of this video: a card with two lines, an editor, three questions, dos and don'ts, and the small stage for the 3D diagrams (k.o12). */
(function () {
  var k = KIT, v = k.studio, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, z = k.o12 = {}, ZZ = k.q12b;
  k.w3 = Object.assign({}, k.q12b, {
    right: function (x0, x1, y, o, c) { return ZZ.ar('M' + x0 + ',' + y + ' H' + (x1 - 12), [x1, y], o, c); },
    down: function (x, y0, y1, o, c) { return ZZ.ar('M' + x + ',' + y0 + ' V' + (y1 - 12), [x, y1], o, c, { a: 90 }); },
    dash: function (x, y, w, h, s, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="#C07F6E" stroke-width="1.8" stroke-dasharray="7 6"/>' + (s ? text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', s: 'font-weight:650;fill:#8E4636' }) : ''), KP(o)); },
    rect2: function (x, y, w, h, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#E9EEF8"/>', KP(o)); },
    box: function (x, y, w, ic, a, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 38) + '" width="' + (w + 12) + '" height="76" rx="14"/><rect class="sheet" x="' + x + '" y="' + (y - 32) + '" width="' + w + '" height="64" rx="12"/>' + k.icon(ic, x + 32, y, 1.1) + text(x + 60, y + 8, a, B), KP(o)); }
  });
  // ---- a small stage for the 3D diagrams. things: [id, function (n) { the pose at the end of sentence n, or 0 when it is not there }]; acts: {n: function () { its motion }}
  var GONE = { x: 0, y: 0, o: 0 };
  function stage(things, acts, last) { var go = {}, n; for (n = 0; n <= last; n++) (function (n) { go[n] = function (mv) { things.forEach(function (q) { v.move(q[0], false, [[0, q[1](n) || GONE]]); }); if (mv && acts[n]) acts[n](); }; })(n); return go; }
  var T = function (b, w, later) { return Math.max(0, k.when(b, w, 0) + (later || 0)); };
  var lift = function (id, P, a) { v.move(id, true, [[0, P], [a + 1, P, v.IO], [a + 260, Object.assign({}, P, { y: P.y - 12, z: (P.z || 0) + 30 }), v.IO], [a + 640, P]]); };
  // a way through some places: [[ms at the start, pose], ...], each part takes `ms`
  var way = function (id, list, ms, hide) { var K = [], i, a = list[0]; K.push([0, hide ? Object.assign({}, a[1], { o: 0 }) : a[1]]); if (hide) { K.push([a[0] + 1, Object.assign({}, a[1], { o: 0 })]); K.push([a[0] + 160, a[1]]); } for (i = 1; i < list.length; i++) { K.push([Math.max(list[i][0], K[K.length - 1][0] + 1), list[i - 1][1], v.IO]); K.push([K[K.length - 1][0] + (list[i][2] || ms || 600), list[i][1]]); } v.move(id, true, K); };
  var logo = function (n, z) { return '<svg width="' + z + '" height="' + z + '" viewBox="' + [-z / 2, -z / 2, z, z].join(' ') + '" style="vertical-align:-' + z * .22 + 'px;margin-right:10px;overflow:visible">' + (n === 'data' || n === 'serve' ? k.icon(n, 0, 0) : k.logo(n, 0, 0, z)) + '</svg>'; };
  var name3 = function (id, s, z) { return '<div class="a" id="' + id + '" style="left:0;top:0;width:0;height:0"><div class="a t" style="left:0;top:0;white-space:nowrap;font-size:' + (z || 24) + 'px;font-weight:650;color:#1F2A44">' + s + '</div></div>'; };
  z.stage = stage; z.T = T; z.lift = lift; z.way = way; z.name3 = name3; z.logo = logo; z.up = function (n, p) { return function (m) { return m >= n && p; }; }; z.tiny = function (p) { return Object.assign({}, p, { s: .001 }); };
  // the thing changes its colour at ms a: the second one takes the place of the first one, and both keep their sides
  z.swap = function (id, id2, p, a, then) { v.move(id, true, [[0, p], [a, p], [a + 1, z.tiny(p)]]); v.move(id2, true, [[0, z.tiny(p)], [a, z.tiny(p)], [a + 1, p, v.IO]].concat(then || [[a + 240, Object.assign({}, p, { y: p.y - 8, z: (p.z || 0) + 20 }), v.IO], [a + 560, p]])); };
  z.duo = function (x, y, W, a, b, o, c, o2) { [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > W) throw new Error('card too narrow: ' + q); }); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] }))); };
  z.file = function (x, y, W, name, lines, o, note) { var w = k.work; return w.ide(x, y, W, 72 + lines.length * 35, name, o, note) + lines.map(function (l, i) { return w.src(x + 12, y + 74 + i * 35, W - 24, i + 1, l[0], Object.assign({ on: o.on, off: o.off, wait: o.wait }, l[1]), l[2]); }).join(''); };
  z.shell = function (x, y, W, n, title, lines, o) { var w = k.work; return w.term(x, y, W, 58 + n * 35, title, o) + lines.map(function (l, i) { return w.cmd(x + 12, y + 68 + i * 35, W - 24, l[0], l[1], l[2]); }).join(''); };
  z.dd = function (D, N, last) { var t = k.w3, s = ''; [[96, 'Do', '#EAF1E8', D], [652, 'Do not', '#F6E9E4', N]].forEach(function (c, j) {
    s += part('<rect class="sheet" x="' + c[0] + '" y="110" width="532" height="' + (76 + 106 * Math.max(D.length, N.length) + 4) + '" rx="16"/><path d="M' + c[0] + ',166 V126 a16,16 0 0 1 16,-16 H' + (c[0] + 516) + ' a16,16 0 0 1 16,16 V166 Z" fill="' + c[2] + '"/>' + text(c[0] + 28, 147, c[1], B), KP({ on: j ? N[0][2] : 0 }));
    c[3].forEach(function (r, i) { var y = 222 + i * 106; s += part('<rect class="hl" x="' + (c[0] + 10) + '" y="' + (y - 42) + '" width="512" height="92" rx="12"' + (j ? ' style="fill:#FBE5DE"' : '') + '/>' + (j ? k.xmark(c[0] + 38, y - 7) : k.tick(c[0] + 38, y - 7)) + text(c[0] + 66, y, r[0], B) + text(c[0] + 66, y + 34, r[1], { c: 'k' }), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); }); }); return s; };
  // questions with an answer: [question, its small line, answer, its small line, sentence, '@word', sentence of the answer, '@word']
  z.qa = function (Q, yes) { var t = k.w3, s = ''; Q.forEach(function (q, i) { var y = 122 + i * 160; s += part('<circle cx="116" cy="' + (y + 47) + '" r="18" fill="' + NAVY + '"/><text x="116" y="' + (y + 55) + '" text-anchor="middle" style="font-weight:650;fill:#fff">' + (i + 1) + '</text>', KP({ on: 0, now: [] })) + z.duo(156, y, 440, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }) + t.ar('M610,' + (y + 47) + ' H716', [728, y + 47], { on: q[6], wait: q[7] }, GREEN) + part(text(666, y + 32, 'Yes', { a: 'middle', s: bold }), KP({ on: q[6], wait: q[7] })) + z.duo(744, y, 440, q[2], q[3], { on: q[6], now: [q[6] + q[7]], wait: q[7] }, GREEN);
    if (i < Q.length - 1) s += t.ar('M220,' + (y + 104) + ' V' + (y + 138), [220, y + 150], { on: Q[i + 1][4], wait: 0 }, '#8793AC', { a: 90 }) + part(text(244, y + 134, 'Next question', { c: 'k' }), KP({ on: Q[i + 1][4], wait: 0 })); }); return s; };
})();
