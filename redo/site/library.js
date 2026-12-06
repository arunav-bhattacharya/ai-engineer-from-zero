/* ---- Isometric Lesson Diagrams · object library ----
   Real things drawn on the same floor grid, so a picture reads at a glance and stays in memory:
   a person looks like a person, a stack of pages like documents, a model like a chip.
   Load after the core bundle. Every object takes {x, y} = the top-face centre of its outline (a grid node),
   exactly like Block, so geo.<name>(x, y) gives the outline for Connect and geo.under.
   Look here before you draw a new thing; add what is missing, with an outline and a catalog entry. */
(function () {
  'use strict';
  var D = window.IsoDiagram, G = D.geo, MATS = D.materialStops;
  var INK = '#211e1b', SHADOW = '#6b5236';
  var n = function (v) { return Math.round(v * 100) / 100; };
  var P = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var poly = function (a) { return 'M' + a.map(P).join(' L') + ' Z'; };
  // (x, y) moved u px along U (down-right), v px along V (up-right), z px up. u and v are horizontal projections.
  var Q = function (x, y, u, v, z) { return [x + u + v, y + u / 2 - v / 2 - (z || 0)]; };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var PAPER = { top: '#fdfaf5', side: '#e7ddd0' };
  var WOOD = { top: '#ecd2a6', side: '#d6ab72' };
  var DARK = { top: '#3d3947', side: '#2b2833' };

  function fills(mat) {
    if (mat && typeof mat === 'object') return { top: mat.top, side: mat.side || mat.top, round: mat.round || mat.side || mat.top };
    if (MATS[mat]) return { top: 'url(#ido-' + mat + '-top)', side: 'url(#ido-' + mat + '-side)', round: 'url(#ido-' + mat + '-round)' };
    return { top: mat, side: mat, round: mat };
  }
  // Face transforms: draw flat things in local coordinates, the system maps them onto the face.
  //   top face of a prism at (x, y):  local (a, b) = a along U, b along V
  //   left face (front, along U):     local (a, z) = a along U, z down from the top edge
  //   right face (along V):           local (b, z)
  var onTop = function (x, y) { return 'matrix(1 .5 1 -.5 ' + n(x) + ' ' + n(y) + ')'; };
  var onLeft = function (x, y, hv) { return 'matrix(1 .5 0 1 ' + n(x - hv) + ' ' + n(y + hv / 2) + ')'; };
  var onRight = function (x, y, hu) { return 'matrix(1 -.5 0 1 ' + n(x + hu) + ' ' + n(y + hu / 2) + ')'; };
  var NS = ' vector-effect="non-scaling-stroke"';

  // A sharp prism: top-face centre (x, y), half extents hu along U and hv along V, height h.
  function prism(x, y, hu, hv, h, mat, o) {
    o = o || {}; var f = fills(mat);
    var L = Q(x, y, -hu, -hv), B = Q(x, y, -hu, hv), R = Q(x, y, hu, hv), F = Q(x, y, hu, -hv);
    var d = function (p) { return [p[0], p[1] + h]; };
    var s = '';
    if (o.shadow !== false) s += '<path d="' + poly([d(L), d(B), d(R), d(F)]) + '" transform="translate(0 ' + (o.sdy || 4) + ')" fill="' + SHADOW + '" opacity="' + (o.sop || 0.2) + '" filter="url(#ido-blur-md)"/>';
    s += '<path d="' + poly([L, F, d(F), d(L)]) + '" fill="' + f.side + '"/>' +
      '<path d="' + poly([F, R, d(R), d(F)]) + '" fill="' + f.side + '"/><path d="' + poly([F, R, d(R), d(F)]) + '" fill="#3a2a14" opacity=".09"/>' +
      '<path d="' + poly([L, B, R, F]) + '" fill="' + f.top + '"/>';
    if (h > 3) s += '<path d="M' + P([L[0] + 2, L[1] + 1.6]) + ' L' + P([F[0], F[1] + 1.4]) + ' L' + P([R[0] - 2, R[1] + 1.6]) + '" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round"/>';
    var sw = o.sw || 1.5;
    s += '<path d="' + poly([L, B, R, d(R), d(F), d(L)]) + '" fill="none" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>' +
      '<path d="M' + P(L) + ' L' + P(F) + ' L' + P(R) + (h > 1 ? ' M' + P(F) + ' L' + P(d(F)) : '') + '" fill="none" stroke="' + INK + '" stroke-opacity=".42" stroke-width="' + n(sw * 0.7) + '" stroke-linejoin="round"/>';
    return s;
  }
  // An upright cylinder: top ellipse centre (x, y), radius rx, height h.
  function cyl(x, y, rx, h, mat, o) {
    o = o || {}; var ry = rx / 2, f = fills(mat), sw = o.sw || 1.5;
    var body = 'M' + P([x - rx, y]) + ' V' + n(y + h) + ' A' + n(rx) + ',' + n(ry) + ' 0 0 0 ' + P([x + rx, y + h]) + ' V' + n(y) + ' Z';
    var s = '';
    if (o.shadow) s += '<ellipse cx="' + n(x) + '" cy="' + n(y + h + 3) + '" rx="' + n(rx + 4) + '" ry="' + n(ry + 2) + '" fill="' + SHADOW + '" opacity=".22" filter="url(#ido-blur-md)"/>';
    s += '<path d="' + body + '" fill="' + f.round + '"/>' +
      '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + f.top + '"/>' +
      '<path d="' + body + '" fill="none" stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"/>' +
      '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="none" stroke="' + INK + '" stroke-width="' + sw + '"/>';
    return s;
  }
  // The green floor ring that marks an active object (same look as Block's highlight).
  function ring(x, fy, hu, hv) {
    return '<path d="' + poly([Q(x, fy, -hu, -hv), Q(x, fy, -hu, hv), Q(x, fy, hu, hv), Q(x, fy, hu, -hv)]) + '" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o && o.enter ? ' ido-enter' : '') + '"' + (o && o.id ? ' id="' + o.id + '"' : '') + (o && o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }

  /* ---------- People ---------- */
  var ROLES = {
    person: { shirt: 'blue', legs: '#585e72', hair: '#3b2a20', skin: 'mid' },
    customer: { shirt: 'orange', legs: '#585e72', hair: '#3b2a20', skin: 'mid', hold: 'phone' },
    student: { shirt: 'blue', legs: '#474d66', hair: '#2a211b', skin: 'light', hat: 'grad', hold: 'book' },
    librarian: { shirt: 'green', legs: '#6b5a4a', hair: '#9aa0aa', skin: 'deep', glasses: true, bun: true, hold: 'books' },
    engineer: { shirt: 'purple', legs: '#3f4456', hair: '#1f1a17', skin: 'mid', hold: 'laptop' },
    agent: { shirt: 'yellow', legs: '#4f5568', hair: '#5a3a24', skin: 'light', headset: true },
    teacher: { shirt: 'purple', legs: '#4a4f62', hair: '#6a4a33', skin: 'deep', glasses: true, hold: 'book' }
  };
  // Person: a small standing figure on a round base. Outline {x, y, a: 20, t: 40}; feet at y + 40.
  // o: role (customer | student | librarian | engineer | agent | teacher | person), face 'left' | 'right',
  //    shirt (a material), hold (phone | book | books | laptop | none), highlight, enter, dim.
  function Person(o) {
    o = o || {}; var r = Object.assign({}, ROLES[o.role] || ROLES.person); Object.keys(o).forEach(function (k) { if (o[k] != null) r[k] = o[k]; });
    var x = o.x, fy = o.y + 40, f = r.face === 'left' ? -1 : 1, s = '';
    if (r.highlight) s += ring(x, fy, 22, 22);
    s += '<ellipse cx="' + n(x) + '" cy="' + n(fy + 1.5) + '" rx="20" ry="9" fill="' + SHADOW + '" opacity=".22" filter="url(#ido-blur-md)"/>';
    s += cyl(x, fy - 4, 16, 4, 'slab', { sw: 1.3 });
    // legs and shoes
    var lt = fy - 24, sh = fills(r.shirt);
    [-1, 1].forEach(function (k) {
      var lx = x + k * 4.2;
      s += '<path d="M' + P([lx - 3.4, lt]) + ' V' + n(fy - 7) + ' A3.4,1.7 0 0 0 ' + P([lx + 3.4, fy - 7]) + ' V' + n(lt) + ' Z" fill="' + r.legs + '" stroke="' + INK + '" stroke-width="1.3"/>';
      s += '<ellipse cx="' + n(lx + f * 1.2) + '" cy="' + n(fy - 6.2) + '" rx="4.2" ry="2.2" fill="' + INK + '"/>';
    });
    // torso with round shoulders
    var tt = fy - 45, tb = fy - 21, rx = 10.5;
    var torso = 'M' + P([x - rx, tb]) + ' L' + P([x - rx, tt + 6]) + ' C' + P([x - rx, tt - 2.5]) + ' ' + P([x + rx, tt - 2.5]) + ' ' + P([x + rx, tt + 6]) + ' L' + P([x + rx, tb]) + ' A' + rx + ',4.6 0 0 1 ' + P([x - rx, tb]) + ' Z';
    s += '<path d="' + torso + '" fill="' + sh.round + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
    s += '<path d="M' + P([x - 4, tt + 0.6]) + ' Q' + P([x, tt + 4.4]) + ' ' + P([x + 4, tt + 0.6]) + '" fill="none" stroke="' + INK + '" stroke-opacity=".55" stroke-width="1.1"/>';
    // arms: down at the sides, or bent to hold something in front
    var hold = r.hold && r.hold !== 'none', hy = tt + 15;
    var arm = function (sx, ex, ey, cx2, cy2) {
      var d = 'M' + P([sx, tt + 4]) + ' Q' + P([cx2, cy2]) + ' ' + P([ex, ey]);
      return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="6.6" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + sh.round + '" stroke-width="4.2" stroke-linecap="round"/>';
    };
    var hand = function (hx, hy2) { return '<circle cx="' + n(hx) + '" cy="' + n(hy2) + '" r="2.5" fill="url(#ido-skin-' + r.skin + ')" stroke="' + INK + '" stroke-width="1.1"/>'; };
    if (!hold) {
      s += arm(x - rx + 1.2, x - rx - 1.6, tb - 2, x - rx - 2.6, tt + 10) + arm(x + rx - 1.2, x + rx + 1.6, tb - 2, x + rx + 2.6, tt + 10);
      s += hand(x - rx - 1.6, tb - 1) + hand(x + rx + 1.6, tb - 1);
    }
    // head, hair and face
    var hx = x + f * 0.6, hcy = tt - 9.5, hr = 8.8;
    if (r.bun) s += '<circle cx="' + n(hx - f * 3) + '" cy="' + n(hcy - 9.2) + '" r="3.8" fill="' + r.hair + '" stroke="' + INK + '" stroke-width="1.2"/>';
    s += '<circle cx="' + n(hx) + '" cy="' + n(hcy) + '" r="' + hr + '" fill="url(#ido-skin-' + r.skin + ')" stroke="' + INK + '" stroke-width="1.5"/>';
    s += '<path d="M' + P([hx - hr - 0.2, hcy + 0.8]) + ' A' + hr + ',' + hr + ' 0 0 1 ' + P([hx + hr + 0.2, hcy + 0.8]) + ' Q' + P([hx + f * 4, hcy - 4.2]) + ' ' + P([hx - f * 1.5, hcy - 3]) + ' Q' + P([hx - f * 6, hcy - 2]) + ' ' + P([hx - hr - 0.2, hcy + 0.8]) + ' Z" fill="' + r.hair + '" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
    var ex = hx + f * 2.2;
    s += '<circle cx="' + n(ex - 2.8) + '" cy="' + n(hcy + 2) + '" r="1.05" fill="' + INK + '"/><circle cx="' + n(ex + 2.8) + '" cy="' + n(hcy + 2) + '" r="1.05" fill="' + INK + '"/>';
    s += '<path d="M' + P([ex - 1.6, hcy + 5]) + ' Q' + P([ex, hcy + 6.2]) + ' ' + P([ex + 1.6, hcy + 5]) + '" fill="none" stroke="' + INK + '" stroke-width="1" stroke-linecap="round"/>';
    if (r.glasses) s += '<g fill="none" stroke="' + INK + '" stroke-width="1"><circle cx="' + n(ex - 2.8) + '" cy="' + n(hcy + 2) + '" r="2.5"/><circle cx="' + n(ex + 2.8) + '" cy="' + n(hcy + 2) + '" r="2.5"/><path d="M' + P([ex - 0.3, hcy + 1.6]) + ' L' + P([ex + 0.3, hcy + 1.6]) + '"/></g>';
    if (r.hat === 'grad') {
      s += cyl(hx, hcy - 7.4, 5.6, 3.2, DARK, { sw: 1.1 });
      s += prism(hx, hcy - 9.6, 7.2, 7.2, 1.4, DARK, { shadow: false, sw: 1.1 });
      s += '<path d="M' + P([hx, hcy - 9.6]) + ' L' + P([hx + f * 8.5, hcy - 6.4]) + ' L' + P([hx + f * 8.5, hcy - 1.5]) + '" fill="none" stroke="#efb041" stroke-width="1.3" stroke-linecap="round"/><circle cx="' + n(hx + f * 8.5) + '" cy="' + n(hcy - 0.8) + '" r="1.5" fill="#efb041" stroke="' + INK + '" stroke-width=".8"/>';
    }
    if (r.headset) s += '<path d="M' + P([hx - hr - 0.6, hcy + 1]) + ' A' + (hr + 0.8) + ',' + (hr + 0.8) + ' 0 0 1 ' + P([hx + hr + 0.6, hcy + 1]) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="' + n(hx - hr - 2.6) + '" y="' + n(hcy - 1) + '" width="4" height="6" rx="1.6" fill="' + INK + '"/><rect x="' + n(hx + hr - 1.4) + '" y="' + n(hcy - 1) + '" width="4" height="6" rx="1.6" fill="' + INK + '"/>' +
      '<path d="M' + P([hx + f * (hr + 0.6), hcy + 5]) + ' Q' + P([hx + f * (hr - 1), hcy + 9]) + ' ' + P([hx + f * 3, hcy + 7.4]) + '" fill="none" stroke="' + INK + '" stroke-width="1.3" stroke-linecap="round"/>';
    // something held in front of the chest
    if (hold) {
      var ix = x + f * 2.5, iy = hy;
      s += arm(x - rx + 1.2, ix - 5.5, iy + 2.5, x - rx - 3, tt + 12) + arm(x + rx - 1.2, ix + 5.5, iy + 2.5, x + rx + 3, tt + 12);
      if (r.hold === 'phone') s += '<g transform="translate(' + n(ix - 2) + ' ' + n(iy - 8) + ') rotate(' + (f * -8) + ')"><rect x="-3.6" y="-5.6" width="7.2" height="11.2" rx="1.6" fill="' + INK + '"/><rect x="-2.5" y="-4.3" width="5" height="8" rx=".8" fill="#cfe8f7"/></g>';
      if (r.hold === 'book') s += prism(ix, iy - 2, 6, 3.6, 2.6, 'purple', { shadow: false, sw: 1.1 }) + '<path d="M' + P(Q(ix, iy - 2, -4, 0)) + ' L' + P(Q(ix, iy - 2, 4, 0)) + '" stroke="' + INK + '" stroke-opacity=".5" stroke-width=".9"/>';
      if (r.hold === 'books') s += prism(ix, iy - 0.4, 6, 3.6, 2.4, 'orange', { shadow: false, sw: 1 }) + prism(ix + 0.6, iy - 3.2, 5.6, 3.4, 2.4, 'blue', { shadow: false, sw: 1 }) + prism(ix - 0.4, iy - 6, 5.2, 3.2, 2.4, 'purple', { shadow: false, sw: 1 });
      if (r.hold === 'laptop') s += prism(ix, iy - 1, 7, 4.6, 1.6, { top: '#efeae4', side: '#cfc8c0' }, { shadow: false, sw: 1 }) + '<path d="' + poly([Q(ix, iy - 1, -7, 4.6), Q(ix, iy - 1, 7, 4.6), Q(ix, iy - 1, 7, 4.6, 9), Q(ix, iy - 1, -7, 4.6, 9)]) + '" fill="#3b3631" stroke="' + INK + '" stroke-width="1"/>';
      s += hand(ix - 5.5, iy + 2.5) + hand(ix + 5.5, iy + 2.5);
    }
    return wrapG('ido-person', s, o);
  }

  /* ---------- Things ---------- */
  // Docs: a stack of pages on a folder. Outline {a: 30, t: 16}. o.count adds a small "× n" tab.
  function Docs(o) {
    o = o || {}; var x = o.x, y = o.y, s = '';
    if (o.highlight) s += ring(x, y + 16, 22, 22);
    s += prism(x, y + 9, 15, 12, 6, 'purple', { sw: 1.4 });
    for (var i = 0; i < 3; i++) s += prism(x - 2 + i * 1.6, y + 6.6 - i * 2.4, 12.6, 9.6, 2.2, PAPER, { shadow: false, sw: 1.1 });
    var tx = x + 1.2, ty = y + 1.8;
    s += '<g transform="' + onTop(tx, ty) + '">' +
      '<rect x="-9" y="5" width="9" height="1.8" rx=".9" fill="#b79ce6"/>' +
      [1.6, -1.8, -5.2].map(function (b, k) { return '<rect x="-9" y="' + n(b) + '" width="' + [16, 13, 15][k] + '" height="1.5" rx=".75" fill="#cfc5b8"/>'; }).join('') + '</g>';
    s += '<path d="' + poly([Q(tx, ty, 8.6, 9.6), Q(tx, ty, 12.6, 9.6), Q(tx, ty, 12.6, 5.6)]) + '" fill="#e7ddd0" stroke="' + INK + '" stroke-width=".9" stroke-linejoin="round"/>';
    if (o.count) { var c = Q(x, y + 9, 15, 0, -3); s += '<g transform="translate(' + n(c[0] + 3) + ' ' + n(c[1]) + ')"><rect x="-1" y="-7" width="' + n(9 + String(o.count).length * 6) + '" height="13" rx="6.5" fill="' + INK + '"/><text x="' + n(3.5 + String(o.count).length * 3) + '" y="3" class="ido-t-count" text-anchor="middle" font-size="9" font-weight="700" fill="#fbf6ef">×' + esc(o.count) + '</text></g>'; }
    return wrapG('ido-docs', s, o);
  }
  // Shelf: a bookcase full of books (a handbook, a library, a knowledge base). Outline {a: 34, t: 50}.
  function Shelf(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 17, hv = 8, h = 50, s = '';
    if (o.highlight) s += ring(x, y + h, 26, 18);
    s += prism(x, y, hu, hv, h, WOOD, { sw: 1.5 });
    var COL = ['#a9c5e8', '#f3b47f', '#cbbae6', '#b3d79f', '#f6cd82', '#e8a39a', '#9fc4c9'];
    var books = '', k = 0;
    [[4, 20], [26, 42]].forEach(function (row) {
      books += '<rect x="' + n(-hu + 2) + '" y="' + row[0] + '" width="' + n(2 * hu - 4) + '" height="' + n(row[1] - row[0]) + '" fill="#6b4a2e" opacity=".45"/>';
      var a = -hu + 3;
      while (a < hu - 5) { var w = 2.6 + (k * 7 % 5) * 0.45, ht = row[1] - row[0] - 2 - (k * 3 % 4) * 1.2; books += '<rect x="' + n(a) + '" y="' + n(row[1] - ht) + '" width="' + n(w) + '" height="' + n(ht) + '" fill="' + COL[k % COL.length] + '" stroke="' + INK + '" stroke-width=".7"' + NS + '/>'; a += w + 0.5; k++; }
      books += '<rect x="' + n(-hu + 1) + '" y="' + row[1] + '" width="' + n(2 * hu - 2) + '" height="2.4" fill="#c99a5e" stroke="' + INK + '" stroke-width=".7"' + NS + '/>';
    });
    s += '<g transform="' + onLeft(x, y, hv) + '">' + books + '</g>';
    return wrapG('ido-shelf', s, o);
  }
  // Model: an AI model as a chip with a small neural network printed on top. Outline {a: 38, t: 14}.
  // o.mat colours the printed plate (blue = normal, orange = guessing); o.label prints a word on the plate.
  function Model(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 19, h = 9, s = '';
    if (o.highlight) s += ring(x, y + h + 5, 28, 28);
    var pins = function (face) {
      var t = '', i;
      for (i = -15; i <= 15; i += 6) t += '<rect x="' + n(i - 1.3) + '" y="' + n(h - 1) + '" width="2.6" height="5" rx=".6" fill="#d8d2c8" stroke="' + INK + '" stroke-width=".8"' + NS + '/>';
      return t;
    };
    s += '<ellipse cx="' + n(x) + '" cy="' + n(y + h + 6) + '" rx="40" ry="16" fill="' + SHADOW + '" opacity=".2" filter="url(#ido-blur-md)"/>';
    s += '<g transform="' + onLeft(x, y, hu) + '">' + pins() + '</g><g transform="' + onRight(x, y, hu) + '">' + pins() + '</g>';
    s += prism(x, y, hu, hu, h, DARK, { shadow: false, sw: 1.6 });
    var plate = fills(o.mat || 'blue');
    s += '<path d="' + poly([Q(x, y, -14, -14), Q(x, y, -14, 14), Q(x, y, 14, 14), Q(x, y, 14, -14)]) + '" fill="' + plate.top + '" stroke="' + INK + '" stroke-width="1.1"/>';
    var Lr = [[-8.5, [-6, 0, 6]], [0, [-8, -2.7, 2.7, 8]], [8.5, [-6, 0, 6]]], net = '';
    for (var i = 0; i < 2; i++) Lr[i][1].forEach(function (b1) { Lr[i + 1][1].forEach(function (b2) { net += '<path d="M' + Lr[i][0] + ',' + b1 + ' L' + Lr[i + 1][0] + ',' + b2 + '" stroke="' + INK + '" stroke-opacity=".38" stroke-width=".8"' + NS + '/>'; }); });
    Lr.forEach(function (L) { L[1].forEach(function (b) { net += '<circle cx="' + L[0] + '" cy="' + b + '" r="1.9" fill="#fbf8f4" stroke="' + INK + '" stroke-width=".9"' + NS + '/>'; }); });
    s += '<g transform="' + onTop(x, y) + '">' + net + '</g>';
    if (o.glow) s += '<path d="' + poly([Q(x, y, -14, -14), Q(x, y, -14, 14), Q(x, y, 14, 14), Q(x, y, 14, -14)]) + '" fill="#fff" opacity=".25" filter="url(#ido-blur-sm)"/>';
    return wrapG('ido-model', s, o);
  }
  // App: your code, a service block with </> on top. Outline {a: 40, t: 30}.
  function App(o) {
    o = o || {}; var a = o.a || 40, t = o.t || 30;
    var s = D.Block({ x: o.x, y: o.y, a: a, t: t, mat: o.mat || 'blue', icon: false, label: '', highlight: o.highlight });
    s += '<g transform="' + onLeft(o.x, o.y, a / 2) + '" fill="none" stroke="' + INK + '" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M-6,' + n(t / 2 - 6) + ' L-12,' + n(t / 2) + ' L-6,' + n(t / 2 + 6) + '"' + NS + '/><path d="M6,' + n(t / 2 - 6) + ' L12,' + n(t / 2) + ' L6,' + n(t / 2 + 6) + '"' + NS + '/><path d="M3,' + n(t / 2 - 8) + ' L-3,' + n(t / 2 + 8) + '"' + NS + '/></g>';
    return wrapG('ido-app', s, o);
  }
  // Chunker: a cutting machine; the page on top is already split into pieces. Outline {a: 36, t: 26}.
  function Chunker(o) {
    o = o || {}; var x = o.x, y = o.y;
    var s = D.Block({ x: x, y: y, a: 36, t: 26, mat: o.mat || 'green', icon: false, label: '', highlight: o.highlight });
    // three cut pieces of one page, lying apart on top
    [-10, 0, 10].forEach(function (u) { var c = Q(x, y - 2, u, 0); s += prism(c[0], c[1], 3.8, 11, 1.8, PAPER, { shadow: false, sw: 1 }) + '<g transform="' + onTop(c[0], c[1]) + '"><rect x="-2" y="-7" width="1.2" height="12" fill="#cfc5b8"/><rect x=".6" y="-7" width="1.2" height="9" fill="#cfc5b8"/></g>'; });
    // scissors on the front face
    s += '<g transform="' + onLeft(x, y, 18) + '" fill="none" stroke="' + INK + '" stroke-width="1.7" stroke-linecap="round"' + '>' +
      '<circle cx="-7" cy="17" r="3"' + NS + '/><circle cx="-7" cy="8" r="3"' + NS + '/><path d="M-4.4,15.6 L8,9 M-4.4,9.4 L8,16"' + NS + '/></g>';
    return wrapG('ido-chunker', s, o);
  }
  // Embedder: text goes in, numbers come out; a block with a small bar chart of the vector on top. Outline {a: 38, t: 28}.
  function Embedder(o) {
    o = o || {}; var x = o.x, y = o.y;
    var s = D.Block({ x: x, y: y, a: 38, t: 28, mat: o.mat || 'green', icon: false, label: '', highlight: o.highlight });
    var H = o.values || [7, 14, 5, 11, 16, 9], COL = ['#cbbae6', '#b79ce6', '#cbbae6', '#b79ce6', '#9c7fd6', '#cbbae6'];
    H.forEach(function (h, i) { var u = -11 + i * 4.4, c = Q(x, y, u, -u * 0.18); s += prism(c[0], c[1] - h, 1.7, 1.7, h, { top: COL[i % 6], side: '#a98bd8' }, { shadow: false, sw: 0.9 }); });
    return wrapG('ido-embedder', s, o);
  }
  // VectorDB: a store whose top shows chunks as points; close points are close in meaning. Outline geo.dot(x, y, 34).
  function VectorDB(o) {
    o = o || {}; var x = o.x, y = o.y, s = '';
    if (o.highlight) s += '<ellipse cx="' + n(x) + '" cy="' + n(y + 46) + '" rx="56" ry="26" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6"/>';
    s += D.Cylinder({ x: x, y: y, mat: 'store', icon: false });
    var dots = [[-12, -4, '#f3b47f'], [-9, -8, '#f3b47f'], [-14, -9, '#f3b47f'], [6, 9, '#9fd28f'], [10, 6, '#9fd28f'], [9, 11, '#9fd28f'], [12, -7, '#a9c5e8'], [8, -11, '#a9c5e8'], [-2, 13, '#cbbae6'], [2, -2, '#cbbae6']];
    s += '<g transform="' + onTop(x, y) + '">' + dots.map(function (d) { var on = o.hit && o.hit.indexOf(d[2]) >= 0; return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + (on ? 2.8 : 2.2) + '" fill="' + d[2] + '" stroke="' + INK + '" stroke-width="' + (on ? 1.2 : .8) + '"' + NS + '/>'; }).join('') + '</g>';
    return wrapG('ido-vdb', s, o);
  }
  // Globe: the public web, everything a model read in training. Outline geo.dot(x, y, 24).
  function Globe(o) {
    o = o || {}; var x = o.x, y = o.y + 6, r = 22, s = '';
    if (o.highlight) s += '<ellipse cx="' + n(x) + '" cy="' + n(y + 34) + '" rx="34" ry="16" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6"/>';
    s += cyl(x, y + 26, 12, 4, WOOD, { shadow: true, sw: 1.3 });
    s += '<path d="M' + P([x, y + 26]) + ' V' + n(y + r - 2) + '" stroke="' + INK + '" stroke-width="2.4"/>';
    s += '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="url(#ido-globe)" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<g fill="none" stroke="' + INK + '" stroke-opacity=".45" stroke-width="1"><ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + r + '" ry="7"/><ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="9" ry="' + r + '"/><path d="M' + P([x, y - r]) + ' V' + n(y + r) + '"/></g>' +
      '<path d="M' + P([x - 12, y - 10]) + ' q6,-5 11,-1 q3,5 -3,8 q-6,1 -8,-7 z M' + P([x + 4, y + 4]) + ' q7,-2 9,3 q-2,6 -7,5 q-4,-3 -2,-8 z" fill="#b3d79f" stroke="' + INK + '" stroke-width=".9" stroke-opacity=".7"/>';
    return wrapG('ido-globe', s, o);
  }
  // Hourglass: something that takes a long time (training, a batch job). Outline {a: 16, t: 40}.
  function Hourglass(o) {
    o = o || {}; var x = o.x, y = o.y, s = '', top = y - 4, bot = y + 34;
    if (o.highlight) s += ring(x, bot + 4, 20, 20);
    s += cyl(x, bot, 14, 4, WOOD, { shadow: true, sw: 1.3 });
    var g = 'M' + P([x - 11, top + 4]) + ' L' + P([x + 11, top + 4]) + ' L' + P([x + 1.6, (top + bot) / 2]) + ' L' + P([x + 11, bot]) + ' L' + P([x - 11, bot]) + ' L' + P([x - 1.6, (top + bot) / 2]) + ' Z';
    s += '<path d="' + g + '" fill="#eef7fb" fill-opacity=".85"/>';
    var f = o.fill == null ? 0.6 : o.fill, mid = (top + bot) / 2;
    s += '<path d="M' + P([x - 11 * (1 - f) - 1.6 * f, top + 4 + (mid - top - 4) * f]) + ' L' + P([x + 11 * (1 - f) + 1.6 * f, top + 4 + (mid - top - 4) * f]) + ' L' + P([x + 1.6, mid]) + ' L' + P([x - 1.6, mid]) + ' Z" fill="#f6cd82"/>';
    s += '<path d="M' + P([x, mid]) + ' V' + n(bot) + '" stroke="#efb041" stroke-width="1"/><path d="M' + P([x - 11 * f, bot]) + ' Q' + P([x, bot - 12 * f]) + ' ' + P([x + 11 * f, bot]) + ' Z" fill="#f6cd82"/>';
    s += '<path d="' + g + '" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
    s += '<path d="M' + P([x - 13, top + 4]) + ' V' + n(bot) + ' M' + P([x + 13, top + 4]) + ' V' + n(bot) + '" stroke="#b98a52" stroke-width="2.6"/>';
    s += cyl(x, top, 14, 4, WOOD, { sw: 1.3 });
    return wrapG('ido-hourglass', s, o);
  }

  /* ---------- Tools and checks ---------- */
  // Tool: a function your code runs when the model asks for it; a small toolbox with a handle, a wrench on the
  // front face and a name tag on the side. Outline {a: 30, t: 18}. o: mat (default green: a worker), highlight, dim, enter.
  function Tool(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 15, h = 18, s = '';
    if (o.highlight) s += ring(x, y + h + 5, hu + 9, hu + 9);
    s += prism(x, y, hu, hu, h, o.mat || 'green', { sdy: 5 });
    // the lid seam, 6 px under the top edge, round the two visible faces
    s += '<path d="M' + P(Q(x, y + 6, -hu, -hu)) + ' L' + P(Q(x, y + 6, hu, -hu)) + ' L' + P(Q(x, y + 6, hu, hu)) + '" fill="none" stroke="' + INK + '" stroke-opacity=".55" stroke-width="1.1"/>';
    // the handle: two posts on the V axis of the lid and a bar between them
    var a1 = Q(x, y, 0, -7), a2 = Q(x, y, 0, 7), up = 7;
    s += '<path d="M' + P(a1) + ' V' + n(a1[1] - up) + ' L' + P([a2[0], a2[1] - up]) + ' V' + n(a2[1]) + '" fill="none" stroke="' + INK + '" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="M' + P(a1) + ' V' + n(a1[1] - up) + ' L' + P([a2[0], a2[1] - up]) + ' V' + n(a2[1]) + '" fill="none" stroke="#efb041" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>';
    // a wrench on the front face (local: a along U, z down from the top edge)
    s += '<g transform="' + onLeft(x, y, hu) + '" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round">' +
      '<path d="M-9,15 L3.2,9"' + NS + '/><path d="M3.6,4.6 A4.4,4.4 0 1 0 10.4,10"' + NS + '/></g>';
    // a paper name tag on the side face (local: b along V, z down)
    s += '<g transform="' + onRight(x, y, hu) + '"><rect x="-7" y="9" width="14" height="6.5" rx="1.2" fill="' + PAPER.top + '" stroke="' + INK + '" stroke-width=".9"' + NS + '/>' +
      '<path d="M-4.5,12.2 H4.5" stroke="#b9b1a7" stroke-width="1"' + NS + '/></g>';
    return wrapG('ido-tool', s, o);
  }
  // Gate: a check in your code that runs before a tool does (a permission check, an input check, a human sign-off).
  // A post with a light on a small base, and a striped barrier arm along U. Outline {a: 24, t: 30}.
  // o: state 'closed' (default: the arm is down, the light red) | 'open' (the arm is up, the light green), highlight, dim, enter.
  function Gate(o) {
    o = o || {}; var x = o.x, y = o.y, open = o.state === 'open', s = '';
    if (o.highlight) s += ring(x, y + 34, 22, 22);
    s += prism(x, y + 26, 12, 12, 4, 'slab', { sdy: 3 });                     // the base, on the floor
    s += prism(x, y, 5, 5, 26, o.mat || 'blue', { shadow: false, sw: 1.4 });  // the post
    var p0 = Q(x, y + 7, 6, 0), p1 = open ? [p0[0] + 9, p0[1] - 36] : Q(x, y + 7, 46, 0);
    var arm = 'M' + P(p0) + ' L' + P(p1);
    s += '<path d="' + arm + '" stroke="' + INK + '" stroke-width="6.4" stroke-linecap="round"/><path d="' + arm + '" stroke="#fffdf8" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="' + arm + '" stroke="#e5534b" stroke-width="4" stroke-dasharray="5 5" stroke-dashoffset="2"/>';
    s += '<circle cx="' + n(x) + '" cy="' + n(y - 4) + '" r="3.6" fill="' + (open ? '#7fc278' : '#e5534b') + '" stroke="' + INK + '" stroke-width="1.2"/>' +
      '<circle cx="' + n(x - 1) + '" cy="' + n(y - 5.2) + '" r="1" fill="#fff" opacity=".8"/>';
    return wrapG('ido-gate' + (open ? ' ido-gate--open' : ''), s, o);
  }

  /* ---------- Chat bubble ---------- */
  // Say: a chat message, for anything a person or a bot says or types. Centre (x, y).
  // Conversation must read apart from notes and name pills, so a bubble is a bright, speaker-coloured
  // sticker: tangerine for a person, sky blue for the bot, an orange and blue pair as in a chat app, neither used on the floor,
  // with an avatar badge on its top-left corner and, for a bot answer that is right or wrong, a tick or a cross.
  // o: text, from 'person' | 'bot' | 'none', verdict 'right' | 'wrong', tail 'bl' | 'br' | 'tl' | 'tr' | 'none'
  //    (the corner nearest the speaker), max (wrap width, px), who (a small name above), enter.
  //    Older calls pass tone: ask = a person; bot = the bot; good = the bot, right; bad = the bot, wrong; note = a pastel aside.
  var SAY = { person: { fill: '#ffad61', text: INK }, bot: { fill: '#86cbf7', text: INK }, none: { fill: '#f6e6c9', text: INK } };
  var TONE_SAY = { ask: ['person'], bot: ['bot'], good: ['bot', 'right'], bad: ['bot', 'wrong'], note: ['none'] };
  var SAY_FS = 11.5;
  function width(t) { return (D.measure ? D.measure(t) : t.length * 6.3) * 1.04 * SAY_FS / 10.5; }
  function wrap(text, max) {
    var words = String(text).split(' '), lines = [], cur = '';
    words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (cur && width(t) > max) { lines.push(cur); cur = w; } else cur = t; });
    if (cur) lines.push(cur);
    return lines;
  }
  function avatar(kind, cx, cy) {
    var s = '<circle cx="' + n(cx) + '" cy="' + n(cy + 1.5) + '" r="8.6" fill="' + INK + '"/><circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="8.6" fill="#fffdf8" stroke="' + INK + '" stroke-width="1.3"/>';
    if (kind === 'person') s += '<circle cx="' + n(cx) + '" cy="' + n(cy - 2.4) + '" r="2.6" fill="' + INK + '"/><path d="M' + P([cx - 4.6, cy + 5.2]) + ' C' + P([cx - 4.6, cy + 0.4]) + ' ' + P([cx + 4.6, cy + 0.4]) + ' ' + P([cx + 4.6, cy + 5.2]) + ' Z" fill="' + INK + '"/>';
    else s += '<path d="M' + P([cx, cy - 2.8]) + ' V' + n(cy - 5) + '" stroke="' + INK + '" stroke-width="1.2" stroke-linecap="round"/><circle cx="' + n(cx) + '" cy="' + n(cy - 5.6) + '" r="1.25" fill="' + INK + '"/>' +
      '<rect x="' + n(cx - 5) + '" y="' + n(cy - 2.8) + '" width="10" height="7.4" rx="2.2" fill="' + INK + '"/><circle cx="' + n(cx - 2.1) + '" cy="' + n(cy + 0.9) + '" r="1.15" fill="#9fe3ff"/><circle cx="' + n(cx + 2.1) + '" cy="' + n(cy + 0.9) + '" r="1.15" fill="#9fe3ff"/>';
    return '<g class="ido-say__avatar">' + s + '</g>';
  }
  function verdict(kind, cx, cy) {
    var right = kind === 'right', s = '<circle cx="' + n(cx) + '" cy="' + n(cy + 1.5) + '" r="7.4" fill="' + INK + '"/><circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="7.4" fill="' + (right ? '#3fa456' : '#e5534b') + '" stroke="' + INK + '" stroke-width="1.3"/>';
    s += right ? '<path d="M' + P([cx - 3.2, cy + 0.2]) + ' L' + P([cx - 0.9, cy + 2.6]) + ' L' + P([cx + 3.4, cy - 2.4]) + '" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>'
      : '<path d="M' + P([cx - 2.6, cy - 2.6]) + ' L' + P([cx + 2.6, cy + 2.6]) + ' M' + P([cx + 2.6, cy - 2.6]) + ' L' + P([cx - 2.6, cy + 2.6]) + '" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/>';
    return '<g class="ido-say__verdict">' + s + '</g>';
  }
  function Say(o) {
    o = o || {}; var map = TONE_SAY[o.tone] || [], from = o.from || map[0] || 'person', vd = o.verdict || map[1];
    var tone = SAY[from] || SAY.person, lines = wrap(o.text || '', o.max || 170), lh = 14;
    var w = n(Math.max.apply(null, lines.map(width)) + 26), h = n(lines.length * lh + 13), x0 = n(o.x - w / 2), y0 = n(o.y - h / 2), r = 10;
    var tail = o.tail || 'bl', tl = '';
    if (tail !== 'none') {
      var left = tail[1] === 'l', bottom = tail[0] === 'b', bx = left ? x0 + 16 : x0 + w - 16, by = bottom ? y0 + h : y0, dy = bottom ? 9 : -9, sx = left ? -7 : 7;
      tl = 'M' + P([bx - 6, by - (bottom ? 1 : -1)]) + ' L' + P([bx + sx, by + dy]) + ' L' + P([bx + 6, by - (bottom ? 1 : -1)]);
    }
    var box = 'M' + P([x0 + r, y0]) + ' H' + n(x0 + w - r) + ' Q' + P([x0 + w, y0]) + ' ' + P([x0 + w, y0 + r]) + ' V' + n(y0 + h - r) + ' Q' + P([x0 + w, y0 + h]) + ' ' + P([x0 + w - r, y0 + h]) + ' H' + n(x0 + r) + ' Q' + P([x0, y0 + h]) + ' ' + P([x0, y0 + h - r]) + ' V' + n(y0 + r) + ' Q' + P([x0, y0]) + ' ' + P([x0 + r, y0]) + ' Z';
    // a hard sticker shadow down and to the right, the bubble, its tail, then a soft highlight along the top edge
    var s = '<g transform="translate(1.5 2.5)"><path d="' + box + '" fill="' + INK + '"/>' + (tl ? '<path d="' + tl + ' Z" fill="' + INK + '"/>' : '') + '</g>' +
      '<path d="' + box + '" fill="' + tone.fill + '" stroke="' + INK + '" stroke-width="1.4"/>';
    if (tl) s += '<path d="' + tl + '" fill="' + tone.fill + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/><path d="M' + P([(tail[1] === 'l' ? x0 + 16 : x0 + w - 16) - 5, tail[0] === 'b' ? y0 + h - 0.7 : y0 + 0.7]) + ' h10" stroke="' + tone.fill + '" stroke-width="2.5"/>';
    if (from !== 'none') s += '<path d="M' + P([x0 + r + 2, y0 + 2.4]) + ' H' + n(x0 + w - r - 2) + '" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/>';
    lines.forEach(function (ln, i) { s += '<text x="' + n(o.x) + '" y="' + n(y0 + 10.5 + lh * i + 7.4) + '" class="ido-t-say" text-anchor="middle" font-size="' + SAY_FS + '" font-weight="600" fill="' + tone.text + '">' + esc(ln) + '</text>'; });
    if (from !== 'none' && o.avatar !== false) s += avatar(from, x0 + 1, y0 + 1);
    if (vd === 'right' || vd === 'wrong') s += verdict(vd, x0 + w - 1, y0 + 1);
    if (o.who) s += '<text x="' + n(x0 + 12) + '" y="' + n(y0 - 5) + '" class="ido-t-who" font-size="9" font-weight="700" fill="#6f6658">' + esc(o.who) + '</text>';
    return '<g class="ido-say ido-say--' + from + (o.enter ? ' ido-enter' : '') + '">' + s + '</g>';
  }

  /* ---------- Outlines and catalog ---------- */
  G.person = function (x, y) { return { x: x, y: y, a: 20, t: 40 }; };
  G.docs = function (x, y) { return { x: x, y: y, a: 30, t: 16 }; };
  G.shelf = function (x, y) { return { x: x, y: y, a: 34, t: 50 }; };
  G.model = function (x, y) { return { x: x, y: y, a: 38, t: 14 }; };
  G.app = function (x, y) { return { x: x, y: y, a: 40, t: 30 }; };
  G.chunker = function (x, y) { return { x: x, y: y, a: 36, t: 26 }; };
  G.embedder = function (x, y) { return { x: x, y: y, a: 38, t: 28 }; };
  G.vdb = function (x, y) { return { x: x, y: y, r: 34 }; };
  G.globe = function (x, y) { return { x: x, y: y, r: 24 }; };
  G.hourglass = function (x, y) { return { x: x, y: y, a: 16, t: 40 }; };
  G.tool = function (x, y) { return { x: x, y: y, a: 30, t: 18 }; };
  G.gate = function (x, y) { return { x: x, y: y, a: 24, t: 30 }; };

  var CATALOG = [
    { name: 'Person', geo: 'person', what: 'a user, customer, student, librarian, engineer, support agent, teacher', roles: Object.keys(ROLES) },
    { name: 'Docs', geo: 'docs', what: 'documents, pages, a corpus, a knowledge base input' },
    { name: 'Shelf', geo: 'shelf', what: 'a handbook, a library, stored knowledge' },
    { name: 'Model', geo: 'model', what: 'an LLM or any trained model' },
    { name: 'App', geo: 'app', what: 'your code, a backend, an API you write' },
    { name: 'Chunker', geo: 'chunker', what: 'a step that splits text into pieces' },
    { name: 'Embedder', geo: 'embedder', what: 'an embedding model: text in, numbers out' },
    { name: 'VectorDB', geo: 'vdb', what: 'a vector store; points close together mean close topics' },
    { name: 'Globe', geo: 'globe', what: 'the public web, training data' },
    { name: 'Hourglass', geo: 'hourglass', what: 'something slow: training, a batch job, a wait' },
    { name: 'Tool', geo: 'tool', what: 'a function your code runs when the model asks: a tool, a lookup, an action' },
    { name: 'Gate', geo: 'gate', what: 'a check in your code before an action: permission, input check, human sign-off (state closed | open)' },
    { name: 'Say', geo: null, what: 'a chat message: anything a person or a bot says (bright, with an avatar; from person | bot, verdict right | wrong)' },
    { name: 'Device', geo: 'device', what: 'a laptop on a desk (core)' },
    { name: 'Server', geo: 'server', what: 'a rack of machines (core)' },
    { name: 'Cylinder', geo: 'dot', what: 'a plain database or cache (core)' }
  ];
  Object.assign(D, { Person: Person, Docs: Docs, Shelf: Shelf, Model: Model, App: App, Chunker: Chunker, Embedder: Embedder, VectorDB: VectorDB, Globe: Globe, Hourglass: Hourglass, Tool: Tool, Gate: Gate, Say: Say,
    library: CATALOG, roles: Object.keys(ROLES), prism: prism, cyl: cyl });
})();
