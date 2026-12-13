/* Origin diagram kit (sample). One sheet, two views.
   Every object has a flat "plan" form and an isometric "axon" form.
   Both forms share: the ink outline, the material tint, the label tag and the arrow grammar.
   Colours come from CSS variables, so light and dark themes need no second drawing. */
(function (root) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var INK = 'var(--d-ink)';
  var SW = 1.5; // one outline weight for every object in both views

  function el(tag, attrs, kids) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function g(attrs, kids) { return el('g', attrs || {}, kids); }
  function mat(m, n) { return 'var(--m-' + m + '-' + n + ')'; }
  function poly(pts, fill, extra) {
    var a = { points: pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' '), fill: fill, stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' };
    for (var k in (extra || {})) a[k] = extra[k];
    return el('polygon', a);
  }

  /* ---------- floor grid: a node every (14, 7); U runs down-right, V runs up-right ---------- */
  var U = [14, 7], V = [14, -7];
  function node(ox, oy, u, v) { return [ox + U[0] * u + V[0] * v, oy + U[1] * u + V[1] * v]; }
  // Transform that lays flat artwork (drawn in u,v units) onto a top face.
  function onTop(cx, cy) { return 'matrix(14 7 14 -7 ' + cx + ' ' + cy + ')'; }

  function floor(w, h, ox, oy) {
    var id = 'og' + Math.random().toString(36).slice(2, 8);
    var pat = el('pattern', { id: id, width: 28, height: 14, patternUnits: 'userSpaceOnUse', x: ox, y: oy }, [
      el('path', { d: 'M0 0 L28 14 M0 14 L28 0', stroke: 'var(--d-grid)', 'stroke-width': 0.75, fill: 'none' })
    ]);
    var fade = el('radialGradient', { id: id + 'f', cx: '50%', cy: '52%', r: '62%' }, [
      el('stop', { offset: '0.45', 'stop-color': '#fff', 'stop-opacity': 1 }),
      el('stop', { offset: '1', 'stop-color': '#fff', 'stop-opacity': 0 })
    ]);
    var mask = el('mask', { id: id + 'm' }, [el('rect', { width: w, height: h, fill: 'url(#' + id + 'f)' })]);
    return g({}, [el('defs', {}, [pat, fade, mask]), el('rect', { width: w, height: h, fill: 'url(#' + id + ')', mask: 'url(#' + id + 'm)' })]);
  }

  /* ---------- axon (isometric) objects. (cx, cy) is the centre of the footprint on the floor ---------- */
  function contact(cx, cy, rx) { return el('ellipse', { cx: cx, cy: cy + 1.5, rx: rx, ry: rx / 2, fill: 'var(--d-contact)' }); }

  function box(cx, cy, a, h, m, glyph) {
    var w = 14 * a, d = 7 * a;
    var L = [cx - w, cy], R = [cx + w, cy], F = [cx, cy + d], B = [cx, cy - d];
    function up(p) { return [p[0], p[1] - h]; }
    var kids = [
      contact(cx, cy + 2, w * 0.98),
      poly([up(L), up(F), F, L], mat(m, 2)),
      poly([up(F), up(R), R, F], mat(m, 3)),
      poly([up(L), up(B), up(R), up(F)], mat(m, 1))
    ];
    if (glyph) {
      var k = Math.min(w, h) * 0.34;
      kids.push(g({ transform: 'matrix(1 0.5 0 1 ' + (cx - w / 2) + ' ' + (cy + d / 2 - h / 2) + ') scale(' + k + ')', fill: 'none', stroke: INK, 'stroke-width': 1.7 / k, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, glyph(a)));
    }
    return g({ class: 'o-obj' }, kids);
  }
  function cyl(cx, cy, r, h, m) {
    var ry = r / 2;
    return g({ class: 'o-obj' }, [
      contact(cx, cy + 2, r * 1.08),
      el('path', { d: 'M' + (cx - r) + ' ' + (cy - h) + ' V' + cy + ' A' + r + ' ' + ry + ' 0 0 0 ' + (cx + r) + ' ' + cy + ' V' + (cy - h) + ' Z', fill: mat(m, 2), stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' }),
      el('path', { d: 'M' + cx + ' ' + (cy + ry) + ' A' + r + ' ' + ry + ' 0 0 0 ' + (cx + r) + ' ' + cy + ' V' + (cy - h) + ' A' + r + ' ' + ry + ' 0 0 1 ' + cx + ' ' + (cy - h + ry) + ' Z', fill: mat(m, 3), opacity: 0.55 }),
      el('path', { d: 'M' + (cx - r) + ' ' + (cy - h * 0.5) + ' A' + r + ' ' + ry + ' 0 0 0 ' + (cx + r) + ' ' + (cy - h * 0.5), fill: 'none', stroke: INK, 'stroke-width': 1, opacity: 0.55 }),
      el('ellipse', { cx: cx, cy: cy - h, rx: r, ry: ry, fill: mat(m, 1), stroke: INK, 'stroke-width': SW })
    ]);
  }
  // A person: one bell-shaped body, one round head, on a small disc.
  function bodyPath(cx, by, s) {
    return 'M' + (cx - 9 * s) + ' ' + by + ' C' + (cx - 9 * s) + ' ' + (by - 15 * s) + ' ' + (cx - 7.5 * s) + ' ' + (by - 24 * s) + ' ' + cx + ' ' + (by - 24 * s) +
      ' C' + (cx + 7.5 * s) + ' ' + (by - 24 * s) + ' ' + (cx + 9 * s) + ' ' + (by - 15 * s) + ' ' + (cx + 9 * s) + ' ' + by +
      ' A' + 9 * s + ' ' + 4.5 * s + ' 0 0 1 ' + (cx - 9 * s) + ' ' + by + ' Z';
  }
  function person(cx, cy, m, s) {
    s = s || 1;
    var r = 16 * s, t = 4 * s, by = cy - t - 1;
    return g({ class: 'o-obj' }, [
      contact(cx, cy + 3, r * 1.18),
      el('path', { d: 'M' + (cx - r) + ' ' + (cy - t) + ' V' + cy + ' A' + r + ' ' + r / 2 + ' 0 0 0 ' + (cx + r) + ' ' + cy + ' V' + (cy - t) + ' Z', fill: mat('stone', 3), stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' }),
      el('ellipse', { cx: cx, cy: cy - t, rx: r, ry: r / 2, fill: mat('stone', 1), stroke: INK, 'stroke-width': SW }),
      el('path', { d: bodyPath(cx, by, s), fill: mat(m, 2), stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' }),
      el('path', { d: 'M' + (cx + 2 * s) + ' ' + (by - 23.6 * s) + ' C' + (cx + 7.6 * s) + ' ' + (by - 22 * s) + ' ' + (cx + 9 * s) + ' ' + (by - 14 * s) + ' ' + (cx + 9 * s) + ' ' + by + ' A' + 9 * s + ' ' + 4.5 * s + ' 0 0 1 ' + (cx + 2 * s) + ' ' + (by + 4.3 * s) + ' Z', fill: mat(m, 3), opacity: 0.6 }),
      el('circle', { cx: cx, cy: by - 31.5 * s, r: 7.5 * s, fill: 'var(--d-face)', stroke: INK, 'stroke-width': SW })
    ]);
  }
  // A document lying on the floor: a thin sheet stack with ruled lines.
  function doc(cx, cy, m, sheets, a) {
    a = a || 1.9;
    var kids = [contact(cx, cy + 2, 14.2 * a)], n = sheets || 3;
    for (var i = 0; i < n; i++) {
      var y = cy - i * 3.2, w = 14 * a, d = 7 * a, top = (i === n - 1);
      kids.push(poly([[cx - w, y - 2], [cx, y - d - 2], [cx + w, y - 2], [cx + w, y], [cx, y + d], [cx - w, y]], mat(m, 3)));
      kids.push(poly([[cx - w, y - 2], [cx, y - d - 2], [cx + w, y - 2], [cx, y + d - 2]], top ? 'var(--d-face)' : mat(m, 1)));
      if (top) kids.push(g({ transform: onTop(cx, y - 2) + ' scale(' + a / 1.9 + ')', stroke: INK, 'stroke-width': 0.085, 'stroke-linecap': 'round', opacity: 0.75 }, [
        el('path', { d: 'M-0.55 0.55 L-0.55 -0.75', stroke: 'var(--accent)', 'stroke-width': 0.2, opacity: 1 }),
        el('path', { d: 'M-0.15 0.55 L-0.15 -0.75 M0.25 0.55 L0.25 -0.75 M0.65 0.55 L0.65 -0.1' })
      ]));
    }
    return g({ class: 'o-obj' }, kids);
  }
  // The model: a low dark tile with a lit top and a grid of contacts.
  function chip(cx, cy, a) {
    a = a || 2.5;
    var h = 3.6 * a, w = 14 * a, d = 7 * a, dots = [];
    for (var i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) dots.push(el('circle', { cx: i * 0.52, cy: j * 0.52, r: 0.13, fill: (i === 0 && j === 0) ? 'var(--accent)' : 'var(--d-chip-dot)' }));
    function up(p) { return [p[0], p[1] - h]; }
    var L = [cx - w, cy], R = [cx + w, cy], F = [cx, cy + d], B = [cx, cy - d];
    return g({ class: 'o-obj' }, [
      contact(cx, cy + 2, w),
      poly([up(L), up(F), F, L], 'var(--d-chip-2)'),
      poly([up(F), up(R), R, F], 'var(--d-chip-3)'),
      poly([up(L), up(B), up(R), up(F)], 'var(--d-chip-1)'),
      g({ transform: onTop(cx, cy - h) + ' scale(' + a / 2.5 + ')' }, [el('rect', { x: -0.92, y: -0.92, width: 1.84, height: 1.84, rx: 0.16, fill: 'none', stroke: 'var(--d-chip-dot)', 'stroke-width': 0.07, opacity: 0.7 })].concat(dots))
    ]);
  }

  /* ---------- plan (flat) objects. (cx, cy) is the centre ---------- */
  function fBox(cx, cy, w, h, m, glyph) {
    var kids = [el('rect', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 7, fill: mat(m, 1), stroke: INK, 'stroke-width': SW })];
    if (glyph) kids.push(g({ transform: 'translate(' + cx + ' ' + cy + ') scale(11)', fill: 'none', stroke: INK, 'stroke-width': SW / 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, glyph(1)));
    return g({ class: 'o-obj' }, kids);
  }
  function fCyl(cx, cy, w, h, m) {
    var r = w / 2, ry = 6;
    return g({ class: 'o-obj' }, [
      el('path', { d: 'M' + (cx - r) + ' ' + (cy - h / 2 + ry) + ' V' + (cy + h / 2 - ry) + ' A' + r + ' ' + ry + ' 0 0 0 ' + (cx + r) + ' ' + (cy + h / 2 - ry) + ' V' + (cy - h / 2 + ry), fill: mat(m, 1), stroke: INK, 'stroke-width': SW }),
      el('ellipse', { cx: cx, cy: cy - h / 2 + ry, rx: r, ry: ry, fill: mat(m, 1), stroke: INK, 'stroke-width': SW }),
      el('path', { d: 'M' + (cx - r) + ' ' + (cy) + ' A' + r + ' ' + ry + ' 0 0 0 ' + (cx + r) + ' ' + cy, fill: 'none', stroke: INK, 'stroke-width': 1, opacity: 0.55 })
    ]);
  }
  function fPerson(cx, cy, m) {
    return g({ class: 'o-obj' }, [
      el('path', { d: bodyPath(cx, cy + 16, 1).replace(/ A[^Z]*Z/, ' Z'), fill: mat(m, 1), stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' }),
      el('circle', { cx: cx, cy: cy - 15.5, r: 7.5, fill: 'var(--d-face)', stroke: INK, 'stroke-width': SW })
    ]);
  }
  function fDoc(cx, cy, m) {
    var w = 30, h = 38, x = cx - w / 2, y = cy - h / 2;
    return g({ class: 'o-obj' }, [
      el('rect', { x: x + 4, y: y - 3, width: w, height: h, rx: 3, fill: mat(m, 2), stroke: INK, 'stroke-width': SW }),
      el('rect', { x: x, y: y + 1, width: w, height: h, rx: 3, fill: 'var(--d-face)', stroke: INK, 'stroke-width': SW }),
      el('path', { d: 'M' + (x + 6) + ' ' + (y + 10) + ' H' + (x + 24), stroke: 'var(--accent)', 'stroke-width': 2.6, 'stroke-linecap': 'round' }),
      el('path', { d: 'M' + (x + 6) + ' ' + (y + 17) + ' H' + (x + 24) + ' M' + (x + 6) + ' ' + (y + 23.5) + ' H' + (x + 24) + ' M' + (x + 6) + ' ' + (y + 30) + ' H' + (x + 17), stroke: INK, 'stroke-width': 1.2, 'stroke-linecap': 'round', opacity: 0.7 })
    ]);
  }
  function fChip(cx, cy) {
    var s = 40, x = cx - s / 2, y = cy - s / 2, kids = [], i, j;
    for (i = 0; i < 3; i++) {
      var o = 10 + i * 10;
      kids.push(el('path', { d: 'M' + (x + o) + ' ' + (y - 5) + ' v5 M' + (x + o) + ' ' + (y + s) + ' v5 M' + (x - 5) + ' ' + (y + o) + ' h5 M' + (x + s) + ' ' + (y + o) + ' h5', stroke: INK, 'stroke-width': SW, 'stroke-linecap': 'round' }));
    }
    kids.push(el('rect', { x: x, y: y, width: s, height: s, rx: 6, fill: 'var(--d-chip-1)', stroke: INK, 'stroke-width': SW }));
    for (i = -1; i <= 1; i++) for (j = -1; j <= 1; j++) kids.push(el('circle', { cx: cx + i * 8.5, cy: cy + j * 8.5, r: 2.1, fill: (i === 0 && j === 0) ? 'var(--accent)' : 'var(--d-chip-dot)' }));
    return g({ class: 'o-obj' }, kids);
  }

  /* ---------- characters: the detailed people of the lesson library, re-inked for Origin ----------
     Needs the site's bundle.js and library.js (IsoDiagram.Person). Without them it falls back to the simple figure.
     role: customer | engineer | agent | student | librarian | teacher | bot | person. (cx, cy) is the floor point under the feet.
     opts.flat = plan view: the same character without the floor disc. */
  var TINT = { blue: 'sky', orange: 'peach', purple: 'lilac', green: 'mint', yellow: 'butter', slab: 'stone' };
  function character(cx, cy, role, k, opts) {
    var D = root.IsoDiagram; opts = opts || {}; k = k || 1;
    if (!D || !D.Person) return opts.flat ? fPerson(cx, cy - 16, 'peach') : person(cx, cy, 'peach', k);
    var s = D.Person({ x: cx, y: cy - 40, role: role, face: opts.face });
    s = s.replace(/<ellipse[^>]*filter="url\(#ido-blur-md\)"[^>]*\/>/, '');                 // the blurred shadow goes
    if (opts.flat) s = s.replace(D.cyl(cx, cy - 4, 16, 4, 'slab', { sw: 1.3 }), '');          // plan view: no floor disc
    s = s.replace(/url\(#ido-([a-z]+)-(top|side|round)\)/g, function (_, m, f) {             // gradients become flat tones
      return 'var(--m-' + (TINT[m] || 'stone') + '-' + (f === 'top' ? 1 : f === 'round' ? 2 : 3) + ')';
    });
    s = s.replace(/url\(#ido-skin-(light|mid|deep)\)/g, function (_, t) {                    // skin: three flat tones, same in both themes
      return { light: '#FBE5D3', mid: '#EBC29E', deep: '#B07E58' }[t];
    });
    s = s.replace(/#211e1b/gi, 'var(--d-ink)');                                               // one ink
    var inner = g({});
    inner.innerHTML = s;
    inner.querySelectorAll('[stroke-width]').forEach(function (n) { n.setAttribute('stroke-width', parseFloat(n.getAttribute('stroke-width')) / k); });   // line weight does not scale
    inner.setAttribute('transform', 'translate(' + cx + ' ' + cy + ') scale(' + k + ') translate(' + (-cx) + ' ' + (-cy) + ')');
    return g({ class: 'o-obj' }, [opts.flat ? null : contact(cx, cy + 3, 19 * k), inner]);
  }

  /* ---------- glyphs: drawn once, used on a top face (axon) or a front face (plan) ---------- */
  var glyphs = {
    code: function () { return [el('path', { d: 'M-0.32 -0.34 L-0.7 0 L-0.32 0.34 M0.32 -0.34 L0.7 0 L0.32 0.34 M0.12 -0.5 L-0.12 0.5' })]; },
    gear: function () { return [el('circle', { r: 0.3 }), el('path', { d: 'M0 -0.62 V-0.42 M0 0.42 V0.62 M-0.62 0 H-0.42 M0.42 0 H0.62 M-0.44 -0.44 L-0.3 -0.3 M0.3 0.3 L0.44 0.44 M-0.44 0.44 L-0.3 0.3 M0.3 -0.3 L0.44 -0.44' })]; },
    queue: function () { return [el('path', { d: 'M-0.6 -0.38 H0.6 M-0.6 0 H0.6 M-0.6 0.38 H0.6' })]; }
  };

  /* ---------- labels, links, step marks ---------- */
  var ctx = null;
  function textW(s, font) { if (!ctx) ctx = document.createElement('canvas').getContext('2d'); ctx.font = font; return ctx.measureText(s).width; }
  var LABEL = '600 12.5px "Atkinson Hyperlegible Next", system-ui, sans-serif';

  // A name tag: paper fill, ink hairline, square-ish corners. tone: plain | accent | quiet | bad | good
  function tag(x, y, s, opts) {
    opts = opts || {};
    var tone = opts.tone || 'plain', mono = opts.mono, f = mono ? '500 12px "JetBrains Mono", ui-monospace, monospace' : LABEL;
    var w = Math.ceil(textW(s, f)) + 16, h = 22, ax = opts.anchor === 'start' ? x : opts.anchor === 'end' ? x - w : x - w / 2;
    return g({ class: 'o-tag o-tag--' + tone }, [
      el('rect', { x: ax, y: y - h / 2, width: w, height: h, rx: 5 }),
      el('text', { x: ax + w / 2, y: y + 4.3, 'text-anchor': 'middle', style: 'font:' + f }, [s])
    ]);
  }
  // Plain text on the sheet: for notes that do not name an object.
  function note(x, y, s, opts) {
    opts = opts || {};
    return el('text', { x: x, y: y, 'text-anchor': opts.anchor || 'start', class: 'o-note' + (opts.strong ? ' o-note--strong' : '') + (opts.mono ? ' o-note--mono' : '') }, [s]);
  }
  // A step mark: the one saturated colour on the sheet.
  function step(x, y, n) {
    return g({ class: 'o-step' }, [el('circle', { cx: x, cy: y, r: 10 }), el('text', { x: x, y: y + 4.3, 'text-anchor': 'middle' }, [String(n)])]);
  }
  function arrowDefs() {
    return el('defs', {}, [
      el('marker', { id: 'o-head', viewBox: '0 0 10 10', refX: 8.4, refY: 5, markerWidth: 7.5, markerHeight: 7.5, orient: 'auto-start-reverse' }, [el('path', { d: 'M1 1.2 L9 5 L1 8.8 Z', fill: INK, stroke: INK, 'stroke-width': 1, 'stroke-linejoin': 'round' })]),
      el('marker', { id: 'o-head-q', viewBox: '0 0 10 10', refX: 8.4, refY: 5, markerWidth: 7.5, markerHeight: 7.5, orient: 'auto-start-reverse' }, [el('path', { d: 'M1 1.2 L9 5 L1 8.8 Z', fill: 'var(--d-quiet)', stroke: 'var(--d-quiet)', 'stroke-width': 1, 'stroke-linejoin': 'round' })])
    ]);
  }
  // kind: call (solid) | reply (dashed) | ref (dotted, no head). quiet = not part of the current step.
  function link(pts, kind, quiet) {
    var c = quiet ? 'var(--d-quiet)' : INK;
    var a = { d: 'M' + pts.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L'), fill: 'none', stroke: c, 'stroke-width': SW, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'marker-end': 'url(#o-head' + (quiet ? '-q' : '') + ')' };
    if (kind === 'reply') a['stroke-dasharray'] = '5 4.5';
    if (kind === 'ref') { a['stroke-dasharray'] = '1 4.5'; delete a['marker-end']; }
    return el('path', a);
  }
  // Shorten a segment at both ends, so arrows stop short of the objects.
  function trim(p, q, a, b) {
    var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy);
    return [[p[0] + dx / L * a, p[1] + dy / L * a], [q[0] - dx / L * b, q[1] - dy / L * b]];
  }
  function shift(seg, d) { // move a segment sideways by d px
    var dx = seg[1][0] - seg[0][0], dy = seg[1][1] - seg[0][1], L = Math.sqrt(dx * dx + dy * dy), nx = -dy / L * d, ny = dx / L * d;
    return [[seg[0][0] + nx, seg[0][1] + ny], [seg[1][0] + nx, seg[1][1] + ny]];
  }
  function mid(seg, f) { f = f == null ? 0.5 : f; return [seg[0][0] + (seg[1][0] - seg[0][0]) * f, seg[0][1] + (seg[1][1] - seg[0][1]) * f]; }

  function svg(w, h, title, kids) {
    return el('svg', { viewBox: '0 0 ' + w + ' ' + h, role: 'img', 'aria-label': title, class: 'o-svg' }, [el('title', {}, [title]), arrowDefs()].concat(kids));
  }

  root.Origin = { el: el, g: g, svg: svg, node: node, floor: floor, box: box, cyl: cyl, person: person, doc: doc, chip: chip,
    character: character, fBox: fBox, fCyl: fCyl, fPerson: fPerson, fDoc: fDoc, fChip: fChip, glyphs: glyphs, tag: tag, note: note, step: step, link: link, trim: trim, shift: shift, mid: mid, textW: textW, mat: mat, INK: INK, SW: SW };
})(window);
