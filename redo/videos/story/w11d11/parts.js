/* The helpers and the objects of this video: a hospital room with a bed and a clipboard, the room of the ward doctor with the full file, Nina on crutches, stairs to practise,
   flat pages, the clipboard from the front, the grid of twelve tokens.
   PRO.K: WardRoom, WardBed {who, clip: how many pages, cast}, WardOffice, WardDesk {who, file: open page 0/1}, OnCrutches {who, flip}, StairStep. The house is HomeHouse of objects-post.js. */
(function () {
  'use strict';
  var P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, onU = P.onU, onV = P.onV, r = P.r, n = P.n, HL = P.HL, shadow = P.shadow, lw = P.lw;
  var line = function (d, c, w, o) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (o ? ' opacity="' + o + '"' : '') + '/>'; };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; };
  var STEEL = { t: '#D5DAE4', l: '#A9B2C4', r: '#8792A8' }, WHITE = { t: '#FFFFFF', l: '#F1F2F6', r: '#DDE1E9' };
  // a clipboard on a wall or a board, 24 wide and 32 high, its top at 0,0
  var clip = function (x, y, pages) { return r(x - 12, y, 24, 32, '#C9B08F', { s: 1, rx: 1.6 }) + (pages ? r(x - 9.6, y + 4, 19.2, 25.6, '#fff', { s: 1, w: .7, rx: .6 }) + line('M' + (x - 6.6) + ',' + (y + 11) + ' h13 m-13,5 h13 m-13,5 h8', '#8DA3C4', 1.4) : '') + r(x - 5, y - 1.6, 10, 5, '#5A6884', { rx: 1.4 }); };

  P.clipFace = clip;
})();

(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', BRICK = '#A06353', BLUE = '#8DA3C4', TEAL = '#5E9698', GREY = '#8793AC', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var N = k.CAST.Nina, NURSE = { who: 'work', nr: 3, top: '#5F9A93', topD: '#477A74', pants: '#4F8780', pantsD: '#3F716B', hair: '#2B2523', badge: 1, long: 1 }, DOC = { who: 'cu13', coat: 1, steth: 1, top: '#fff', topD: '#C9D1DF', hair: '#5A4A42' };
  var ln = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, BRICK: BRICK, BLUE: BLUE, TEAL: TEAL, GREY: GREY, N: N, NURSE: NURSE, DOC: DOC, ln: ln,
    R: { x: 336, y: 396, f: 1.45 },
    // ---- the hospital
    room: function (o, name) { var g = t.R; return part(draw(name || 'WardRoom', g.x, g.y, g.f), KP(o)); },
    // the patient sits in the bed: the drawing is a standing person, so it goes 15 down, and all below the hip is cut
    bed: function (o, f) { var q = at(t.R, -34, 28), K = PRO.K, F = K.Figure, s; K.Figure = function (x, y, w) { var id = PRO.newId(); return '<defs><clipPath id="' + id + '"><rect x="-60" y="-160" width="120" height="126"/></clipPath></defs><g clip-path="url(#' + id + ')">' + F(x, y + 15, w) + '</g>'; }; try { s = draw('WardBed', q[0], q[1], t.R.f, f || {}); } finally { K.Figure = F; } return part(halo(q[0], q[1], 100, 52) + s, KP(o)); },
    nurse: function (o, f, u, v) { var q = at(t.R, u === undefined ? 46 : u, v === undefined ? 2 : v); return part(halo(q[0], q[1], 36, 17) + draw('Figure', q[0], q[1], t.R.f, Object.assign({ pose: 'type', flip: 1 }, NURSE, f)), KP(o)); },
    pic: function (name, x, y, z, o, f, hw) { return part((hw === 0 ? '' : halo(x, y, hw || 24 * z, (hw || 24 * z) * .46)) + draw(name, x, y, z, f || {}), KP(o)); },
    // ---- flat
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    line: function (x, y, s, o, st, a) { return part(text(x, y, s, { s: st || '', a: a || '' }), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    card: function (x, y, w, h, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>', KP(o)); },
    row: function (x, y, w, a, b, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x + 12) + '" y="' + (y - 28) + '" width="' + (w - 24) + '" height="42" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    badge: function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + ({ bad: '#F6E9E4', ok: '#EAF1E8' }[c]) + '" stroke="' + ({ bad: RED, ok: GREEN }[c]) + '" stroke-width="1.8"/>' + (c === 'ok' ? k.tick(x, y) : ln('M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10', RED, 2.6)); },
    model: function (x, y, z, id, o) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>', KP(o)); },
    // a page from the front: number, short lines; c: colour of its top edge
    pg: function (x, y, w, h, num, c, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (fill || '#fff') + '" stroke="#AEB8CB" stroke-width="1.4"/><path d="M' + x + ',' + (y + 9) + ' v-4 a5,5 0 0 1 5,-5 h' + (w - 10) + ' a5,5 0 0 1 5,5 v4 Z" fill="' + (c || BLUE) + '"/>' + (num ? '<text x="' + (x + w / 2) + '" y="' + (y + h * (h > 70 ? .42 : .5) + 11) + '" text-anchor="middle" style="' + bold + '">' + num + '</text>' : '') + (h > 70 ? ln('M' + (x + w * .2) + ',' + (y + h * .68) + ' h' + w * .6 + ' M' + (x + w * .2) + ',' + (y + h * .82) + ' h' + w * .4, '#C3CAD8', 3.4) : ''); },
    // the clipboard from the front, w by h
    board: function (x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#E3D3BB" stroke="#A38D70" stroke-width="1.6"/><rect x="' + (x + w / 2 - 46) + '" y="' + (y - 12) + '" width="92" height="24" rx="7" fill="#5A6884"/>'; },
    // columns of small pages, one column for each nurse (a to b), page 1 at the bottom. W: only the last W pages; ghost: the pages that nobody reads
    CX: 22.5, CY: 14,
    cols: function (x, y, a, b, W, ghost) { var s = '', i, j; for (i = a; i <= b; i++) for (j = 0; j < i; j++) { var on = j >= i - W; if (ghost ? on : !on) continue; s += '<rect' + (ghost ? ' fill="#fff" stroke="#DADDE5" stroke-width="1"' : ' class="bar"') + ' x="' + (x + (i - 1) * t.CX) + '" y="' + (y - (j + 1) * t.CY) + '" width="' + (t.CX - 3) + '" height="' + (t.CY - 3) + '" rx="2"/>'; } return s; },
    // ---- the twelve tokens and the grid under them
    TX: 330, TW: 64, TY: 226, GY: 276, GH: 26,
    tok: function (i, f, col) { var x = t.TX + i * t.TW; return '<rect class="card" x="' + (x + 4) + '" y="' + (t.TY - 21) + '" width="56" height="42" rx="8"' + (f ? ' style="fill:' + f + ';stroke:' + col + '"' : '') + '/><text x="' + (x + 32) + '" y="' + (t.TY + 8.2) + '" text-anchor="middle"' + (f ? ' style="fill:#1F2A44"' : '') + '>' + (i + 1) + '</text>'; },
    cell: function (i, j, c, ghost) { return '<rect' + (ghost || c ? '' : ' class="bar"') + ' x="' + (t.TX + j * t.TW + 6) + '" y="' + (t.GY + i * t.GH + 3) + '" width="52" height="20" rx="4"' + (ghost ? ' fill="#fff" stroke="#D3D8E3" stroke-width="1.2" stroke-dasharray="4 4"' : c ? ' fill="' + c + '"' : '') + '/>'; },
    // one row of the grid: the columns of a list
    gr: function (i, list, c, ghost) { return list.map(function (j) { return t.cell(i, j, c, ghost); }).join(''); },
    rowName: function (i) { return t.small(t.TX - 10, t.GY + i * t.GH + 20, 'Token ' + (i + 1), 'end'); },
    // a square grid of N tokens, z units for one token
    sqg: function (x, y, N, z, W) { var s = '', i, j; for (i = 0; i < N; i++) for (j = 0; j <= i; j++) if (i - j < (W || 99)) s += '<rect class="bar" x="' + (x + j * z + 1) + '" y="' + (y + i * z + 1) + '" width="' + (z - 2) + '" height="' + (z - 2) + '" rx="2.4"/>'; return '<rect x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (N * z + 12) + '" height="' + (N * z + 12) + '" rx="8" fill="#fff" stroke="#D5D9E2" stroke-width="1.4"/>' + s; },
    // a flat stack of layers, seen from the front
    stack: function (x, y, w, list) { return list.map(function (q, i) { return '<rect x="' + x + '" y="' + (y + i * 40) + '" width="' + w + '" height="32" rx="7" fill="' + (q[1] || '#DCE5F4') + '" stroke="' + (q[2] || BLUE) + '" stroke-width="1.5"/>' + text(x + w / 2, y + i * 40 + 23.6, q[0], { a: 'middle' }); }).join(''); }
  };
  k.n1 = t;
})();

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


/* The object of this video: twelve pages (or tokens) in a row on a track. A short glass covers the last four, a long glass covers all */
(function () {
  var k = KIT, v = k.studio, ST = 51, X = function (i) { return -280 + i * ST; };   // i: 0 to 11
  k.row12 = {
    X: X,
    // names: 12 texts; hot: the index of the page with the rule
    html: function (id, names, hot) {
      return v.shade(id + 'f', 720, 120, .16) + '<div class="a d3" id="' + id + 'g" style="left:0;top:0;width:0;height:0">' + v.solid(id + 'base', '', 660, 22, 'slate', { d: 170, r: 10 }) + names.map(function (n, i) { return v.solid(id + 't' + i, n, 43, 104, i === hot ? 'blue' : 'sand', { d: 58, fs: 27, r: 9 }) + (i === hot ? v.solid(id + 'bad', n, 43, 104, 'clay', { d: 58, fs: 27, r: 9 }) : ''); }).join('')
        + v.glass(id + 'w', 222, 146, '', { d: 104, r: 20, e: 7 }) + v.glass(id + 'a', 640, 176, '', { d: 124, r: 24, e: 7 }) + v.glass(id + 's', 116, 146, '', { d: 104, r: 20, e: 7 }) + '</div>'; },
    gone: { x: 0, y: 0, o: 0, s: .001 }, base: { x: 0, y: 111, z: 60 },
    t: function (i, dy) { return { x: X(i), y: 48 - (dy || 0), z: 4 }; }, w: { x: X(9.5), y: 27, z: 28 }, a: { x: 0, y: 12, z: 38 }, s: { x: X(.5), y: 27, z: 28 },
    // q: n = how many pages stand, w, a, s = the glasses, bad = the rule is clay
    set: function (id, q, hot) { var g = k.row12, n = q.n == null ? 12 : q.n; v.move(id + 'base', false, [[0, g.base]]); for (var i = 0; i < 12; i++) v.move(id + 't' + i, false, [[0, i < n && !(q.bad && i === hot) ? g.t(i) : g.gone]]); v.move(id + 'bad', false, [[0, q.bad ? g.t(hot) : g.gone]]); ['w', 'a', 's'].forEach(function (c) { v.move(id + c, false, [[0, q[c] ? g[c] : g.gone]]); }); },
    pose: function (id, P) { var s = P.s || 1; v.move(id + 'g', false, [[0, P]]); v.move(id + 'f', false, [[0, { x: P.x, y: P.y + 118 * s, z: P.z - 100, s: s }]]); }
  };
})();
