/* The helpers and the objects of this video: the street with the bus stop, the shop and the room of the optician, the chair with Nina, the test frame, the eye, the grids of numbers, the 48 squares.
   PRO.K: EyeRoom, EyeSeat {who, frame, glasses}, Optician {flip, lens}, EyeShop, StopStreet, StopPole. The bus is SchoolBus of objects-trip.js, the armchair is objects-home.js. */
(function () {
  'use strict';
  var P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, onU = P.onU, onV = P.onV, r = P.r, n = P.n, HL = P.HL, shadow = P.shadow, lw = P.lw;
  var line = function (d, c, w, o) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (o ? ' opacity="' + o + '"' : '') + '/>'; };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; };
  var STEEL = { t: '#D5DAE4', l: '#A9B2C4', r: '#8792A8' }, WHITE = { t: '#FFFFFF', l: '#F1F2F6', r: '#DDE1E9' };
  var tiny = function (x, y, c, z) { z = z || 1; return g('translate(' + x + ' ' + y + ') scale(' + z + ')', '<circle cx="-5" cy="0" r="4" fill="#EEF3FA" stroke="' + c + '" stroke-width="1.5"/><circle cx="5" cy="0" r="4" fill="#EEF3FA" stroke="' + c + '" stroke-width="1.5"/>' + line('M-1.4,-1 Q0,-2.4 1.4,-1', c, 1.3)); };


})();

(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, HL = P.HL, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', TEAL = '#5E9698', uid = 0, at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var tr = function (x, y, z, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + s + '</g>'; }, ln = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var SH = ['#C3D0E4', '#DCE5F2', '#A9BBD8', '#E8EDF6', '#B6C5DE', '#CFDAEB'];
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, TEAL: TEAL, tr: tr, ln: ln,
    ROOM: { x: 352, y: 396, f: 1.48 }, STREET: { x: 372, y: 356, f: 1.42 },
    DAD: { top: '#6E7F9E', topD: '#5A6A88', hair: '#A9ADB8', pants: '#5B5348', pantsD: '#4A443B' },
    pic: function (name, x, y, z, o, f, hw) { return part((hw === 0 ? '' : halo(x, y, hw || 24 * z, (hw || 24 * z) * .46)) + draw(name, x, y, z, f || {}), KP(o)); },
    thing: function (name, g, u, v, o, f) { var q = at(g, u, v); return part(draw(name, q[0], q[1], g.f, f || {}), KP(o)); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    card: function (x, y, w, h, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>', KP(o)); },
    line: function (x, y, s, o, st, a) { return part(text(x, y, s, { s: st || '', a: a || '' }), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    tag: function (x, y, s, o, right) { return part(label(0, y, s, null, right ? { right: x } : { left: x }), o); },
    badge: function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + ({ bad: '#F6E9E4', ok: '#EAF1E8' }[c]) + '" stroke="' + ({ bad: RED, ok: GREEN }[c]) + '" stroke-width="1.8"/>' + (c === 'ok' ? k.tick(x, y) : '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>'); },
    mark: function (x, y, c, o) { return part(t.badge(x, y, c), KP(o)); },
    // the model as a network, with a halo
    model: function (x, y, z, id, o) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>', KP(o)); },
    // the small adapter: a teal card with one thin column and one thin row
    chip: function (x, y, z) { return tr(x, y, z || 1, '<rect x="-26" y="-26" width="52" height="52" rx="8" fill="#E4F0EF" stroke="' + TEAL + '" stroke-width="1.8"/><path d="M-13,-13 V15" stroke="' + TEAL + '" stroke-width="5" stroke-linecap="round"/><path d="M-3,-13 H15" stroke="' + TEAL + '" stroke-width="5" stroke-linecap="round"/>'); },
    adapter: function (x, y, z, o) { return part('<ellipse class="halo" cx="' + x + '" cy="' + y + '" rx="' + 44 * z + '" ry="' + 42 * z + '"/>' + t.chip(x, y, z), KP(o)); },
    // a grid of weights: rows, columns, size of a cell; c: the colours; txt: the numbers
    grid: function (x, y, R, C, z, c, txt) { var s = '', i, j; c = c || SH; for (i = 0; i < R; i++) for (j = 0; j < C; j++) { s += '<rect x="' + (x + j * z) + '" y="' + (y + i * z) + '" width="' + z + '" height="' + z + '" fill="' + c[(i * 5 + j * 3 + (i * j) % 4) % c.length] + '" stroke="#fff" stroke-width="1.4"/>' + (txt && txt[i][j] != null ? text(x + j * z + z / 2, y + i * z + z / 2 + (z < 40 ? 7 : 8.2), txt[i][j], { a: 'middle', s: z < 40 ? 'font-size:20px' : '' }) : ''); } return s + '<rect x="' + x + '" y="' + y + '" width="' + C * z + '" height="' + R * z + '" fill="none" stroke="' + HL + '" stroke-opacity=".5" stroke-width="1.4"/>'; },
    TC: ['#BBD6D6', '#D8E8E7', '#9FC4C4', '#CCE0E0'],
    // 48 small squares in 3 rows of 16. bad: a list of 0/1 (1 = wrong). none: all grey
    squares: function (x, y, bad, z) { var s = '', i; z = z || 28; for (i = 0; i < 48; i++) s += '<rect x="' + (x + (i % 16) * z) + '" y="' + (y + Math.floor(i / 16) * z) + '" width="' + (z - 6) + '" height="' + (z - 6) + '" rx="4" fill="' + (bad[i] ? '#F6E9E4' : '#CFE0D2') + '" stroke="' + (bad[i] ? RED : GREEN) + '" stroke-width="1.5"/>'; return s; },
    // the letters as Nina sees them: bx, by = blur across and down
    letters: function (x, y, w, h, bx, by, z) { var id = 'bl' + (++uid); z = z || 1; return '<filter id="' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="' + bx + ' ' + by + '"/></filter><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><g' + (bx || by ? ' filter="url(#' + id + ')"' : '') + '><text x="' + (x + w / 2) + '" y="' + (y + h * .5) + '" text-anchor="middle" style="font-size:' + 92 * z + 'px;font-weight:650">E H</text><text x="' + (x + w / 2) + '" y="' + (y + h * .84) + '" text-anchor="middle" style="font-size:' + 58 * z + 'px;font-weight:650;letter-spacing:' + 9 * z + 'px">T L F N</text></g>'; },
    // the test frame from the front; L: how many lenses are in it (each one has a small handle)
    frame: function (x, y, z, L) {
      var s = '', i, a, e; L = L || 0;
      s += ln('M-106,-8 H-128 M106,-8 H128', '#5A6884', 7) + ln('M-18,-14 Q0,-30 18,-14', '#5A6884', 6);
      [-62, 62].forEach(function (cx) {
        s += '<circle cx="' + cx + '" cy="0" r="46" fill="#fff" fill-opacity=".5" stroke="#5A6884" stroke-width="7"/><circle cx="' + cx + '" cy="0" r="46" fill="none" stroke="#D5DAE4" stroke-width="2"/>';
        for (i = 0; i < 24; i++) { a = i * Math.PI / 12; s += ln('M' + (cx + 52 * Math.cos(a)).toFixed(1) + ',' + (52 * Math.sin(a)).toFixed(1) + ' L' + (cx + (i % 3 ? 55 : 58) * Math.cos(a)).toFixed(1) + ',' + ((i % 3 ? 55 : 58) * Math.sin(a)).toFixed(1), '#8792A8', 1.4); }
        for (e = 0; e < L; e++) { a = (-62 - e * 38) * Math.PI / 180; s += ln('M' + (cx + 40 * Math.cos(a)).toFixed(1) + ',' + (40 * Math.sin(a)).toFixed(1) + ' L' + (cx + 70 * Math.cos(a)).toFixed(1) + ',' + (70 * Math.sin(a)).toFixed(1), ['#3A4F7E', '#A06353', '#72824E'][e], 6) + '<circle cx="' + cx + '" cy="0" r="' + (40 - e * 2.6) + '" fill="#8DB4DC" fill-opacity=".2" stroke="' + ['#3A4F7E', '#A06353', '#72824E'][e] + '" stroke-width="2.4"/>'; }
        if (L) s += ln('M' + (cx - 20) + ',-16 q6,-10 16,-13', '#fff', 4);
      });
      return tr(x, y, z, s);
    },
    // one lens with its handle; c: its colour
    lens: function (x, y, z, c) { return tr(x, y, z, ln('M14,-26 L23,-43', c, 6) + '<circle r="28" fill="#DCE8F5" stroke="' + c + '" stroke-width="3"/>' + ln('M-14,-9 q4,-8 12,-10', '#fff', 4)); },
    // a lens from the side
    lensSide: function (x, y, z) { return tr(x, y, z, '<path d="M0,-42 Q15,0 0,42 Q-15,0 0,-42 Z" fill="#DCE8F5" stroke="#47787B" stroke-width="3" stroke-linejoin="round"/>' + ln('M-2,-24 Q-6,-8 -5,8', '#fff', 2.4)); },
    glasses: function (x, y, z, c) { c = c || '#47787B'; return tr(x, y, z, ln('M-52,-8 L-64,-13 M52,-8 L64,-13', c, 5) + ln('M-9,-7 Q0,-16 9,-7', c, 5) + [-31, 31].map(function (cx) { return '<rect x="' + (cx - 22) + '" y="-19" width="44" height="38" rx="16" fill="#E8F1F7" fill-opacity=".8" stroke="' + c + '" stroke-width="5"/>' + ln('M' + (cx - 11) + ',-4 q3,-6 9,-7', '#fff', 3); }).join('')); },
    // the eye from the side: it looks to the right
    eye: function (x, y, z) { return tr(x, y, z, '<ellipse cx="2" cy="47" rx="34" ry="6" fill="#17233F" fill-opacity=".10"/><circle r="42" fill="#FDFCFA" stroke="' + HL + '" stroke-opacity=".6" stroke-width="1.6"/><path d="M-22,-36 A42,42 0 0 0 -42,4 A46,46 0 0 0 -10,41 A60,60 0 0 1 -22,-36 Z" fill="#E9E4DC"/><path d="M34,-24 Q58,0 34,24 Q38,0 34,-24 Z" fill="#D6E2F0" stroke="' + HL + '" stroke-opacity=".6" stroke-width="1.5"/><path d="M33,-22 Q40,0 33,22 Q26,0 33,-22 Z" fill="#8A6A50"/><ellipse cx="35.4" cy="0" rx="2.6" ry="8.4" fill="#1F2A44"/>'); },
    lock: function (x, y, z) { return tr(x, y, z || 1, '<path d="M-6,-2 V-7 a6,6 0 0 1 12,0 V-2" fill="none" stroke="#5A6884" stroke-width="2.6"/><rect x="-9.5" y="-2.5" width="19" height="14.5" rx="3" fill="#5A6884"/><circle cx="0" cy="4" r="2" fill="#fff"/>'); },
    // the front of the bus, flat, as Nina sees it
    busFront: function (x, y, z, bl) { var id = 'bl' + (++uid); return '<filter id="' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="' + bl + '"/></filter>' + tr(x, y, z, '<g filter="url(#' + id + ')"><rect x="-90" y="-100" width="180" height="172" rx="16" fill="#F3EEE3" stroke="#8792A8" stroke-width="2"/><rect x="-58" y="-92" width="116" height="40" rx="5" fill="#1F2A44"/><text x="0" y="-61" text-anchor="middle" style="font-size:34px;font-weight:650;fill:#fff">14</text><rect x="-76" y="-44" width="152" height="62" rx="8" fill="#BFD0E4"/><rect x="-90" y="28" width="180" height="14" fill="#5E9698"/><circle cx="-66" cy="54" r="9" fill="#fff" stroke="#8792A8" stroke-width="2"/><circle cx="66" cy="54" r="9" fill="#fff" stroke="#8792A8" stroke-width="2"/><rect x="-74" y="72" width="28" height="18" rx="4" fill="#2B3650"/><rect x="46" y="72" width="28" height="18" rx="4" fill="#2B3650"/></g>'); },
    plus: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="24" fill="#fff" stroke="' + NAVY + '" stroke-width="2.4"/>' + ln('M' + (x - 10) + ',' + y + ' h20 M' + x + ',' + (y - 10) + ' v20', NAVY, 3); },
    // memory bars, 27 units for 1 GB. parts: [[GB, colour]], x0 = where 0 is
    X0: 300, PX: 27,
    mem: function (y, h, list) { var x = t.X0; return list.map(function (q) { var w = q[0] * t.PX, s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + q[1] + '" stroke="#fff" stroke-width="1"/>'; x += w; return s; }).join(''); },
    limit: function (y0, y1, o, now) { var x = t.X0 + 26.8 * t.PX; return part('<path d="M' + x + ',' + y0 + ' V' + y1 + '" stroke="#A06353" stroke-width="2.6" stroke-dasharray="8 6"/>', KP(o)); }
  };
  k.l4 = t;
})();
