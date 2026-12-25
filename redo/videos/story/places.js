/* The flat places that many videos share: the chat window with the person at the left and the model behind it.
   var C = KIT.chatPlace({ name: 'Nina', app: 'Bill app' }); then C.who, C.win, C.drawer, C.q, C.a, C.model. */
(function () {
  var k = KIT, part = k.part, text = k.text, label = k.label, arrow = k.arrow, NAVY = k.NAVY, GREEN = k.GREEN;
  k.chatPlace = function (o) {
    var C = { x: o.x || 296, y: o.y || 106, w: o.w || 420, h: o.h || 500, pw: 212, nx: o.nx || 180, ny: o.ny || 484 }; C.px = C.x + C.w; C.right = C.x + C.w - 14;
    // the network of the model with its name; id: for k.pulse
    C.model = function (x, y, z, id, p, t) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (t === 0 ? '' : label(x, y + 92 * z + 14, t || 'Model')), p); };
    C.who = function (p, f) { return part(k.halo(C.nx, C.ny, 40, 19) + k.draw('Figure', C.nx, C.ny, 1.22, Object.assign({ pose: 'phone' }, k.CAST[o.name], f)) + label(C.nx, C.ny + 42, o.name), p); };
    C.win = function (p) { return part(k.win(C.x, C.y, C.w, C.h, o.app || 'Chat app') + k.input(C.x + 16, C.y + C.h - 62, C.w - 32), Object.assign({ cls: 'keep' }, p)); };
    // the model behind the window: it comes out to the right with C.slide(id, moving, time). id must be there only once
    C.drawer = function (id, p, now) { return part('<clipPath id="cl' + id + '"><rect x="' + C.px + '" y="80" width="260" height="560"/></clipPath><g clip-path="url(#cl' + id + ')"><g id="dr' + id + '"><path class="sheet" d="M' + (C.px - 20) + ',' + C.y + ' H' + (C.px + C.pw - 14) + ' a14,14 0 0 1 14,14 V' + (C.y + C.h - 14) + ' a14,14 0 0 1 -14,14 H' + (C.px - 20) + ' Z" style="fill:#F6F8FC"/>' + C.model(C.px + 104, C.y + 194, 1, 'n' + id, { on: 0, now: now }) + '</g></g>', Object.assign({ cls: 'plain' }, p, { now: now })); };
    C.slide = function (id, mv, t) { k.fly('dr' + id, mv, [[0, [-212, 0], 1], [t, [-212, 0], 1, 'cubic-bezier(.2,.7,.3,1)'], [t + 900, [0, 0], 1]]); };
    C.stay = function (id) { k.fly('dr' + id, false, [[0, [0, 0], 1]]); };
    // a question at the right, an answer at the left (with a highlight behind it)
    C.q = function (y, lines, p) { return part(k.msg(0, y, lines, { right: C.right }).s, Object.assign({ cls: 'keep' }, p)); };
    C.a = function (y, lines, p, fill) { var m = k.msg(C.x + 14, y, lines, { fill: fill }); return part('<rect class="hl" x="' + (C.x + 6) + '" y="' + (y - 6) + '" width="' + (C.w - 12) + '" height="' + (m.h + 12) + '" rx="14"/>' + m.s, Object.assign({ cls: 'keep' }, p)); };
    C.out = function (y, p) { return part(arrow('M' + (C.px - 10) + ',' + y + ' H' + (C.px + 36), [C.px + 48, y], NAVY), Object.assign({ cls: 'draw keep' }, p)); };
    C.back = function (y, x, p) { return part(arrow('M' + (C.px + 36) + ',' + y + ' H' + (x + 12), [x, y], GREEN, { a: 180 }), Object.assign({ cls: 'draw keep' }, p)); };
    return C;
  };
  // ---- small helpers of the videos of Helen, Jack and Peter
  // options that keep a part clear while another one has the highlight
  k.keep = function (o) { return Object.assign({ cls: 'keep' }, o); };
  // a person of the cast on the page, with the name below. (x, y): the feet; f: more options of Figure, f.flip looks left; f.tag: another name card, 0: no card
  k.person = function (name, x, y, s, o, f) { f = f || {}; return part(k.halo(x, y, 31 * s, 15 * s) + k.draw('Figure', x, y, s, Object.assign({}, k.CAST[name] || {}, f)) + (f.tag === 0 ? '' : label(x, y + 36, f.tag || name)), o); };
  // a grey line of 20 units: where a number comes from
  k.small = function (x, y, t, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>'; };
  // one try as a square, (x, y) its middle: 'ok' green with a tick, 'bad' red with a cross, 'off' grey, 'blue'
  k.cell = function (x, y, st, z) { z = z || 40; var c = { ok: ['#E6EFE6', GREEN], bad: ['#F4E2DD', k.BAD], off: ['#F1F3F7', '#C3CAD8'], blue: ['#DCE5F4', '#8DA3C4'] }[st]; return '<rect x="' + (x - z / 2) + '" y="' + (y - z / 2) + '" width="' + z + '" height="' + z + '" rx="' + z * .2 + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.5"/>' + (z < 26 ? '' : '<g transform="translate(' + x + ' ' + y + ') scale(' + z / 44 + ')">' + (st === 'ok' ? k.tick(0, 0) : st === 'bad' ? k.xmark(0, 0) : '') + '</g>'); };
  // n squares, cols in a row, from the middle of the first one at (x, y). st(i): its kind; g: from one middle to the next one; o: options of the parts, o.step: ms between two squares. They come one after the other
  k.cells = function (x, y, n, cols, st, o, z, g) { z = z || 40; g = g || z + 8; o = Object.assign({ on: 1 }, o); var s = '', i, w = typeof o.wait === 'string' ? k.when(o.on, o.wait) : o.wait || 0; for (i = 0; i < n; i++) s += part(k.cell(x + (i % cols) * g, y + Math.floor(i / cols) * g, st(i), z), Object.assign({ cls: 'keep' }, o, { now: [], wait: w + i * (o.step || 60) })); return s; };
  // the network of a model with its name below; id: for k.pulse
  k.brain = function (x, y, z, id, o, t) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (t === 0 ? '' : label(x, y + 92 * z + 16, t || 'Model')), o); };
})();
