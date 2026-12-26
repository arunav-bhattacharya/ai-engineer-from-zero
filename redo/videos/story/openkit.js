/* KIT.ok: the helpers of the drawn openings (step 1 of a film with "style": 2). All lessons load this file (cv.json, "shared").
   pose P = {x, y, rx, ry}: one for the whole thing. at = [u, v]: the middle of a block in that space.
   place = a shift on the page from the place where the piece was drawn, {x, y, rz, s, o}. {} is its own place, null is "not there"; ok.to gives all others.
   Times are milliseconds of the sentence: KIT.when(2, '@word', -200). Call enter, fall, hop, drop, flip and steps only when the picture moves: if (!mv) return;
   ONE movement and ONE colour change for each id in one sentence. A second one on the same id hides the first. More than one opacity change: ok.steps. More than one movement: one KIT.studio.move with all keys.
   Example of a whole opening: w03d2/scenes0.js (it has its own copy of these helpers). */
(function () {
  var k = KIT, t = k.studio, OK = k.ok = {}, NO = { o: 0 }, INK = '#16233F', DARK = { blue: 1, clay: 1, slate: 1, navy: 1 };
  var mix = function (a, b) { return Object.assign({}, a, b); }, ms = function (a) { return Math.max(0, a || 0); };
  // to(P, from, to, more): the shift on the page from the place [u, v, z] to another one in the same space. more: {rz, s, o}
  OK.to = function (P, from, to, more) { var a = k.ink.at(P, from[0], from[1], from[2] || 0), b = k.ink.at(P, to[0], to[1], to[2] || 0); return mix({ x: b[0] - a[0], y: b[1] - a[1] }, more); };
  // msg(id, P, [u, v], w, h, text, o): a block with its word, one piece that moves. o: c colour (blue), d depth, r corner, z front, fs letters, col ink of the word, lost: a second colour that lies over it, unseen, as id + 'c' (1 = clay)
  OK.msg = function (id, P, at, w, h, text, o) {
    o = o || {}; var I = k.ink, z = o.z || 0, c = o.c || 'blue', b = function (q) { return I.svg(I.box(P, w, h, { c: q, d: o.d === undefined ? 40 : o.d, r: o.r || 16, z: z, at: [at[0], at[1], 0] })); };
    return I.piece(id, I.at(P, at[0], at[1], z), b(c) + (o.lost ? '<div class="a" id="' + id + 'c" style="inset:0;opacity:0">' + b(o.lost === 1 ? 'clay' : o.lost) + '</div>' : '') + (text ? I.word(P, text, at[1], z, o.fs || 27, o.col || (DARK[c] ? '#fff' : INK), at[0]) : ''));
  };
  // rest({id: place or null, ...}, {id: opacity, ...}): the still picture. Each entry of go calls it first, with ALL pieces, because a still jumps to its sentence
  OK.rest = function (places, seen) { var i; for (i in places) t.move(i, false, [[0, places[i] || NO]]); for (i in seen || {}) k.ink.fade(i, 0, 0, 0, 0, seen[i]); };
  // steps(id, [[ms, opacity], ...]): several opacity changes of one id in one sentence. The last value stays
  OK.steps = function (id, q) { var e = k.el(id), n = q.length - 1, D = Math.max(1, ms(q[n][0]) * k.RATE), last = 0; e.style.opacity = q[n][1]; e.animate((q[0][0] > 0 ? [[0, q[0][1]]] : []).concat(q).map(function (f) { last = Math.max(last, Math.min(1, ms(f[0]) * k.RATE / D)); return { opacity: f[1], offset: last }; }), { duration: D, fill: 'backwards' }); };
  // enter(id, ms, place, o): it comes in and stops at its place. o: dx, dy where it starts (-120, -14), ms how long (700). Start near the thing, not under a bubble
  OK.enter = function (id, a, p, o) { o = o || {}; p = p || {}; a = ms(a); var f = mix(p, { x: (p.x || 0) + (o.dx === undefined ? -120 : o.dx), y: (p.y || 0) + (o.dy === undefined ? -14 : o.dy), s: (p.s || 1) * 1.05, o: 0 }); t.move(id, true, [[0, f], [a, f, t.OUT], [a + (o.ms || 700), p]]); };
  // drop(id, ms, place, up): it comes from above (up, 70) and lands on its place
  OK.drop = function (id, a, p, up) { t.move(id, true, t.drop(mix({ x: 0, y: 0 }, p), ms(a), 600, up || 70)); };
  // fall(id, ms, from, to, o): it falls from one place to another, jumps a little, and turns clay if it was made with lost. o: ms how long (520), keep: 1 = the colour stays
  OK.fall = function (id, a, p, q, o) { o = o || {}; a = ms(a); p = p || {}; var m = o.ms || 520; t.move(id, true, [[0, p], [a, p, t.IN], [a + m, q, t.OUT], [a + m + 90, mix(q, { y: (q.y || 0) - 9 }), t.IN], [a + m + 180, q]]); if (!o.keep && document.getElementById(id + 'c')) k.ink.fade(id + 'c', 1, a + m - 100, 260, 0, 1); };
  // hop(id, ms, place, up): a small jump when the voice names it. up: how high (12)
  OK.hop = function (id, a, p, up) { a = ms(a); p = p || {}; t.move(id, true, [[0, p], [a, p, t.IO], [a + 240, mix(p, { y: (p.y || 0) - (up || 12) }), t.IO], [a + 700, p]]); };
  // flip(id, ms, place, bad): it grows a little and changes its colour on its place. bad 1: to the second colour (lost), 0: back to the first
  OK.flip = function (id, a, p, bad) { a = ms(a); p = p || {}; t.move(id, true, [[0, p], [a, p, t.IO], [a + 260, mix(p, { s: (p.s || 1) * 1.045 }), t.IO], [a + 640, p]]); k.ink.fade(id + 'c', 1, a + 160, 300, bad ? 0 : 1, bad ? 1 : 0); };
})();
