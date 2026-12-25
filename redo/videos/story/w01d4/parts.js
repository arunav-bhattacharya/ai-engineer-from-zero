/* A law office in the style of pro.js: the room, the desk of the lawyer, a side table, a pile of papers, an expanding folder with tabs.
   Then the places that most steps share (KIT.law), and a flat page with its tab. */
(function () {
  'use strict';
  var P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, onU = P.onU, r = P.r, n = P.n, HL = P.HL, shadow = P.shadow;
  var WOOD = { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }, SHEET = { t: '#FFFFFF', l: '#EFECE6', r: '#D8D3CA' };
  // a sheet that lies flat at height z, with some lines of text; c = the colour of its tab
  function flat(x, y, u, v, z, c) {
    var q = function (a, b) { return Q(x, y, u + a, v + b, z); }, s = face([q(-7, -9), q(7, -9), q(7, 9), q(-7, 9)], '#fff', { w: .8 }), i, a, b;
    if (c) s += face([q(-6, 9), q(0, 9), q(0, 12), q(-6, 12)], c, { w: .7 });
    for (i = 0; i < 4; i++) { a = q(-5, 5.5 - i * 3.6); b = q(i === 3 ? 0 : 5, 5.5 - i * 3.6); s += '<path d="M' + n(a[0]) + ',' + n(a[1]) + ' L' + n(b[0]) + ',' + n(b[1]) + '" stroke="#A7B0C2" stroke-width="1"/>'; }
    return s;
  }
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: '.part .ftab{transition:fill .5s ease}.part.now .ftab{fill:#2C4273}.part.now .ftab~text,.part.now .ftab~.ftxt text{fill:#fff!important}' }));

  // ---- the places
  var k = KIT, part = k.part, draw = k.draw, halo = k.halo, label = k.label, text = k.text, F = 1.5, RX = 385, RY = 440;
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; };
  var LAW = { top: '#36425C', topD: '#2A3550', hair: '#8C9099', skin: '#A97C5F', skinD: '#946A50' }, AIDE = { top: '#7E9C7C', topD: '#667F64', hair: '#2B2523', pants: '#4A5570', pantsD: '#3B4560' };
  var desk = at(-20, 8), kate = at(-54, -30), side = at(78, 38), aide = at(74, 4);
  k.law = {
    at: at, LAW: LAW, AIDE: AIDE, F: F, desk: desk, side: side, aidePos: aide, NAMES: ['Rent', 'Letters', 'Deposit', 'Report', 'Receipts'],
    room: function (o) { return part(draw('LawOffice', RX, RY, F), Object.assign({ cls: 'keep' }, o)); },
    man: function (o, f) { return k.solid(draw('LawDesk', desk[0], desk[1], F, Object.assign({ who: LAW }, f)), o, halo(desk[0], desk[1] + 4, 92, 46)); },
    kate: function (o, f) { return k.solid(draw('Figure', kate[0], kate[1], F, Object.assign({ pose: 'stand' }, k.CAST.Kate, f)), o, halo(kate[0], kate[1], 34, 16)); },
    aide: function (o, f, p) { p = p || aide; return k.solid(draw('Figure', p[0], p[1], F, Object.assign({ pose: 'stand' }, AIDE, f)), o, halo(p[0], p[1], 34, 16)); },
    table: function (o) { return part(draw('SideTable', side[0], side[1], F), Object.assign({ cls: 'keep' }, o)); },
    pile: function (o, m) { return k.solid(draw('PaperPile', side[0], side[1] - 24.4 * F, F, { n: m || 9 }), o); },
    folder: function (o, f) { return k.solid(draw('CaseFolder', side[0], side[1] - 24.4 * F, .62, f), o); },
    nKate: function (o, t) { return part(label(0, 552, t || 'Kate', [kate[0], kate[1] + 6], { left: 150, from: [186, 532] }), o); },
    nMan: function (o, t, ic) { return part(label(0, 176, t || 'Lawyer', [desk[0] + 32, desk[1] - 146], { left: 430, from: [470, 196], icon: ic }), o); },
    nAide: function (o, t, ic) { return part(label(0, 596, t || 'Assistant', [aide[0], aide[1] + 6], { left: 540, from: [560, 576], icon: ic }), o); },
    says: function (t, o) { return part(label(0, 126, t, [kate[0], kate[1] - 122], { left: 96, from: [kate[0], 146] }), o); },
    // the large folder at the right. o: when it is there; pages: { index: options of that page }; id: each page gets the id "id + index"
    big: function (o, pages, id) {
      var m = 3.1, at = '<g transform="translate(945 492) scale(' + m + ')">', q; k.draw('Chair', 0, 0, m);
      q = P.folderBits(0, 0, { names: k.law.NAMES }); pages = pages || {};
      return part(halo(945, 500, 230, 104), o) + q.map(function (b) { return b[0] === 'page' ? '<g' + (id ? ' id="' + id + b[2] + '"' : '') + '>' + part(at + b[1] + '</g>', Object.assign({ cls: 'keep' }, o, { now: [] }, pages[b[2]])) + '</g>' : part(at + b[1] + '</g>', Object.assign({ cls: 'keep' }, o, { now: [] })); }).join('');
    },
    model: function (x, y, z, id, o, t) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (t === 0 ? '' : label(x, y + 92 * z + 14, t || 'Model')), o); }
  };
  // a flat page with its tab at the top. lines: its text, or a number of grey lines
  k.tab = function (x, y, t, c) { var w = k.tw(t) + 28; return '<path class="ftab" d="M' + x + ',' + y + ' l5,-34 h' + (w - 10) + ' l5,34 Z" fill="' + c.t + '" stroke="' + c.d + '" stroke-width="1.4" stroke-linejoin="round"/>' + text(x + w / 2, y - 9, t, { a: 'middle' }); };
  k.sheet = function (x, y, w, h, m) { var s = '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/>', i, d = ''; for (i = 0; i < (m || 0); i++) d += 'M' + (x + 18) + ',' + (y + 28 + i * 22) + ' h' + (w - 36) * [1, .86, .94, .6][i % 4] + ' '; return s + (d ? '<path d="' + d + '" stroke="#D3D8E3" stroke-width="4" stroke-linecap="round"/>' : ''); };
  // a sheet with a name and one line under it, and a number in a circle
  var KP = k.keep = k.keep || function (o) { return Object.assign({ cls: 'keep' }, o); }, NAVY = k.NAVY;
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, { s: 'font-weight:650' }), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // 3D diagrams. things = [[id, [stage, ...]], ...], a stage = [sentence, pose, way, at ms, length ms, from]. A pose of 0: not there. Ways: drop, slide, fall, go, hop, cut (gone at once), in (there at once)
  k.d3 = function (beats, things, more) {
    var v = k.studio, go = {}, NO = { x: 0, y: 0, o: 0 }, n, copy = function (p, m) { return Object.assign({}, p, m); };
    var pose = function (st, n, same) { var p = 0; st.forEach(function (q, i) { if (q[0] < n || q[0] === n && (same === undefined || i < same)) p = q[1]; }); return p; };
    var way = function (q, p) {
      var P = q[1], at = Math.max(0, q[3] || 0), ms = q[4] || 640, a = q[5] || p || P, hid = copy(a, { s: .001 }), up;   // a thing comes by size: opacity makes it flat
      if (q[2] === 'drop') { up = copy(P, { y: P.y - (q[6] || 90) * .35, z: (P.z || 0) + 150 }); return [[0, copy(up, { s: .001 })], [at, copy(up, { s: .001 }), v.OUT], [at + 140, up, v.IN], [at + ms, P]]; }
      if (q[2] === 'slide') return [[0, copy(P, { s: .001 })], [at, copy(P, { s: .001 }), v.OUT], [at + ms, P]];
      if (q[2] === 'hop') return [[0, P], [at, P, v.IO], [at + 260, copy(P, { y: P.y - 12, z: (P.z || 0) + 46 }), v.IO], [at + 800, P]];
      if (q[2] === 'in') return [[0, hid], [at, hid], [at + 60, P]];
      var w = q[2] === 'fall' ? v.fall(a, P, at, ms) : [[0, a], [at, a, v.IO], [at + ms, P]];
      return p ? w : [[0, hid], [Math.max(1, at - 200), hid], [Math.max(2, at - 20), a]].concat(w.slice(1));
    };
    for (n = 0; n <= beats; n++) go[n] = (function (n) { return function (mv) {
      things.forEach(function (q) {
        v.move(q[0], false, [[0, pose(q[1], n) || NO]]);
        if (mv) q[1].forEach(function (z, i) { if (z[0] !== n || !z[2]) return; var p = pose(q[1], n, i);
          if (z[2] === 'cut') { if (!q[1].some(function (y, j) { return j < i && y[0] === n; })) v.move(q[0], false, [[0, p]]); k.el(q[0]).animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { duration: 1, delay: z[3] * k.RATE, fill: 'forwards' }); }
          else v.move(q[0], true, way(z, p)); });
      });
      if (more && more[n]) more[n](mv);
    }; })(n);
    return go;
  };
  k.cam3 = [2600, '40% 30%'];
})();
