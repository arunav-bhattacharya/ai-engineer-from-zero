/* KIT.ok: the helpers of the drawn openings (step 1 of a film with "style": 2). All lessons load this file (cv.json, "shared").
   pose P = {x, y, rx, ry}: one for the whole thing. at = [u, v]: the middle of a block in that space.
   place = a shift on the page from the place where the piece was drawn, {x, y, rz, s, o}. {} is its own place, null is "not there"; ok.to gives all others.
   Times are milliseconds of the sentence: KIT.when(2, '@word', -200). Call enter, fall, hop, nod, jump, send, flood, draw, drop, flip and steps only when the picture moves: if (!mv) return;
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
  // nod(id, ms, place, up): the same as hop, a short hop when the voice names it
  OK.nod = OK.hop;
  // jump(id, ms, from, to, o): it goes from one place to another in an arc, with a small landing. For a sort or a change of places. o: up how high over the higher place (86), ms how long (620)
  OK.jump = function (id, a, p, q, o) { o = o || {}; a = ms(a); p = p || {}; q = q || {}; var m = o.ms || 620, h = Math.min(p.y || 0, q.y || 0) - (o.up === undefined ? 86 : o.up); t.move(id, true, [[0, p], [a, p, 'ease-out'], [a + m * .5, mix(q, { x: ((p.x || 0) + (q.x || 0)) / 2, y: h }), 'ease-in'], [a + m, q, t.OUT], [a + m + 90, mix(q, { y: (q.y || 0) - 5 }), t.IN], [a + m + 180, q]]); };
  // shift(P, [u, v], down, more): the shift on the page for a move of "down" units in the space of the box, from the place [u, v]. For piles: a layer that sinks by one layer is shift(P, [0, v], height)
  OK.shift = function (P, at, down, more) { return OK.to(P, at, [at[0], at[1] + down, at[2] || 0], more); };
  // line(P, [u, v], text, o): a word on a box that never breaks (KIT.ink.word breaks at 300). o: z front (0), fs letters (24), col ink (white)
  OK.line = function (P, at, text, o) { o = o || {}; return k.ink.word(P, '<span style="white-space:nowrap">' + text + '</span>', at[1], o.z || 0, o.fs || 24, o.col || '#fff', at[0]); };
  // leaf(P, [u, v], w, h, o): a small page with three lines of text. o: c colour (white), id (a layer to fade over another leaf), z front, d depth (16), r corner (11), text a word below the lines. Two leaves on one place: the word only one time, with line, on top of both
  OK.leaf = function (P, at, w, h, o) {
    o = o || {}; var I = k.ink, c = o.c || 'white', dark = DARK[c], z = o.z || 0, f = function (n) { return Math.round(n * 10) / 10; };
    var row = function (dy, len) { var a = I.at(P, at[0] - w / 3, at[1] - h / 2 + h * dy, z), b = I.at(P, at[0] - w / 3 + w * len, at[1] - h / 2 + h * dy, z); return '<path d="M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(b[0]) + ' ' + f(b[1]) + '" stroke="' + (dark ? '#fff' : '#8FA3C4') + '" stroke-opacity="' + (dark ? .75 : 1) + '" stroke-width="4" stroke-linecap="round"/>'; };
    return '<div class="a"' + (o.id ? ' id="' + o.id + '"' : '') + ' style="inset:0">' + I.svg(I.box(P, w, h, { c: c, d: o.d === undefined ? 16 : o.d, r: o.r || 11, z: z, at: [at[0], at[1], 0] }) + row(.2, .66) + row(.33, .51) + row(.46, .61)) + (o.text ? OK.line(P, [at[0], at[1] + h * .275], o.text, { z: z, fs: o.fs || 27, col: dark ? '#fff' : INK }) : '') + '</div>';
  };
  // ask(x, y, lines, o, size): a blue question bubble with its tail at the upper left, for a chat below the phone. x, y: its upper left corner, the tail is 21 higher. o: {on, off, wait} as in KIT.studio.says. size: letters (28)
  OK.ask = function (x, y, lines, o, size) { var c = t.KIND.me; return t.part('<div class="a" style="left:' + x + 'px;top:' + y + 'px;padding:18px 26px 20px;border-radius:30px;background:' + t.face(c) + ';color:' + c[4] + ';font-weight:650;letter-spacing:-.015em;font-size:' + (size || 28) + 'px;line-height:1.24;white-space:nowrap;box-shadow:0 2px 4px rgba(28,58,120,.08),0 8px 20px rgba(28,58,120,.16)"><svg style="position:absolute;left:24px;top:-21px" width="38" height="24"><path d="M2 24 C6 12 6 6 2 0 C16 2 28 10 34 24 Z" fill="' + c[0] + '"/></svg><span class="t">' + lines.join('<br>') + '</span></div>', o, { from: 'scale(.6)', at: [x + 20, y - 20] }); };
  // pen(id, P, [[u, v], ...], o): a line with an arrow head, drawn with a pen on a board. o: z (1), w how thick (4.5), c colour (navy), head: 0 = no arrow head. To hide it in rest, put it into a layer with its own id. See w14d3
  OK.pen = function (id, P, pts, o) {
    o = o || {}; var n = pts.length, e = pts[n - 1], b = pts[n - 2], l = Math.hypot(e[0] - b[0], e[1] - b[1]) || 1, x = (e[0] - b[0]) / l * 15, y = (e[1] - b[1]) / l * 15, H = [[e[0] - x - y * .6, e[1] - y + x * .6], e, [e[0] - x + y * .6, e[1] - y - x * .6]];
    var d = function (q) { return 'M' + q.map(function (c) { var a = k.ink.at(P, c[0], c[1], o.z === undefined ? 1 : o.z); return a[0].toFixed(1) + ' ' + a[1].toFixed(1); }).join('L'); };
    return k.ink.svg('<g fill="none" stroke="' + (o.c || '#24406F') + '" stroke-width="' + (o.w || 4.5) + '" stroke-linecap="round" stroke-linejoin="round"><path id="' + id + '" pathLength="1" stroke-dasharray="1 2" d="' + d(pts) + '"/>' + (o.head === 0 ? '' : '<path id="' + id + 'h" d="' + d(H) + '"/>') + '</g>');
  };
  // draw(id, ms, long): the line of pen draws itself from its start to its end, then its head comes. long: how many ms (520). See w14d3
  OK.draw = function (id, a, m) { a = ms(a); m = m || 520; k.el(id).animate([{ strokeDashoffset: 1.02 }, { strokeDashoffset: 0 }], { duration: m * k.RATE, delay: a * k.RATE, fill: 'backwards', easing: 'ease-in-out' }); if (document.getElementById(id + 'h')) k.ink.fade(id + 'h', 1, a + m - 60, 120, 0, 1); };
  // dash(id, P, [u, v], w, h, o): the dashed outline of a thing that is missing. o: z (1), c the line (clay), fill (pale clay). Show it with KIT.ink.fade(id, ...). See w14d3
  OK.dash = function (id, P, at, w, h, o) { o = o || {}; var z = o.z === undefined ? 1 : o.z, q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (c) { var a = k.ink.at(P, at[0] + c[0] * w / 2, at[1] + c[1] * h / 2, z); return a[0].toFixed(1) + ' ' + a[1].toFixed(1); }); return '<div class="a" id="' + id + '" style="inset:0">' + k.ink.svg('<path d="M' + q.join('L') + 'Z" fill="' + (o.fill || '#F1D3CA') + '" fill-opacity=".35" stroke="' + (o.c || '#C0614A') + '" stroke-width="3.5" stroke-dasharray="11 9" stroke-linejoin="round" stroke-linecap="round"/>') + '</div>'; };
  // send(id, ms, from, place, long): a small block grows out of another block and goes to its place, for example a payment. from: OK.to(P, its place, the block that sends it). long: how many ms (900). See w14d3
  OK.send = function (id, a, p, q, m) { a = ms(a); m = m || 900; q = q || {}; var f = mix(p, { s: .5, o: 0 }); t.move(id, true, [[0, f], [a, f, t.OUT], [a + m * .25, mix(p, { y: (p.y || 0) - 6 }), t.IO], [a + m, q]]); };
  // flood([id, ...], ms, into, o): a row of blocks comes from the side, one after the other, and each one falls into a slot. Each block is drawn over the slot (its place {}), into = OK.shift(P, [0, v], down). In rest each id is null.
  // o: from where they come ({x: 1160}), gap ms between two (430), run ms of the way (1750). It gives back the ms at which each block is in the slot, to move something at that moment. See w13d2
  // The slot trick, the order on the page: 1. the full box, 2. the dark slot on its top side, 3. the blocks, 4. the front half of the box again (the same box with a smaller depth d, and its word). So a block goes in behind the front
  OK.flood = function (ids, a, into, o) { o = o || {}; a = ms(a); var f = mix({ x: 1160, y: 0 }, o.from), off = mix(f, { o: 0 }), w = o.run || 1750; return ids.map(function (id, i) { var b = a + i * (o.gap || 430), e = b + w; t.move(id, true, [[0, off], [b, off], [b + 1, f, 'linear'], [e, {}, t.IN], [e + 300, into], [e + 301, mix(into, { o: 0 })]]); return e + 300; }); };
  // tell(x, y, lines, o, size): the blue question bubble of a person at the RIGHT side: the tail is at the lower right. x, y: its upper left corner. o: {on, off, wait}. size: letters (28). See w02d3
  OK.tell = function (x, y, lines, o, size) { var c = t.KIND.me; return t.part('<div class="a" style="left:' + x + 'px;top:' + y + 'px;padding:18px 26px 20px;border-radius:30px;background:' + t.face(c) + ';color:' + c[4] + ';font-weight:650;letter-spacing:-.015em;font-size:' + (size || 28) + 'px;line-height:1.24;white-space:nowrap;box-shadow:0 2px 4px rgba(28,58,120,.08),0 8px 20px rgba(28,58,120,.16)"><svg style="position:absolute;right:28px;bottom:-21px;transform:scaleX(-1)" width="38" height="24"><path d="M2 0 C6 12 6 18 2 24 C16 22 28 14 34 0 Z" fill="' + c[2] + '"/></svg><span class="t">' + lines.join('<br>') + '</span></div>', o, { from: 'scale(.6)', at: [x + 230, y + 120] }); };
})();
