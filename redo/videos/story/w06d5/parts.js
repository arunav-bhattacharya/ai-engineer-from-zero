/* The places of this video: the hotel kitchen and the cold store at the left, the counter of the cook, boxes of cream. New objects: ColdStore, CreamBox, CookCounter, Veg, Salt, CreamSoup */
(function () {
  'use strict';
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, onU = P.onU, onV = P.onV, r = P.r, n = P.n, HL = P.HL, shadow = P.shadow, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, bold = 'font-weight:650', B = { s: bold };
  var line = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var edge = function (w) { return ' stroke="' + HL + '" stroke-opacity=".55" stroke-width="' + P.lw(w || 1) + '" stroke-linejoin="round"'; };
  var STEEL = { t: '#DDE2EB', l: '#C3CBD9', r: '#A3AEC2' }, CARTON = { t: '#FFFFFF', l: '#FBFAF7', r: '#DDE2EB' }, OLDC = '#A06353', NEWC = '#5C8A67';
  // the cold store: grey-blue walls, a thermometer, and shelves with boxes along the back wall. The place of the cream is free: P.CREAM = [u, v, z]
  P.CREAM = [[16, 40, 30], [42, 40, 30]];

  var F = 1.3, CX = 346, CY = 368, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var COOK = { who: 'cu17', cap: 1, top: '#F1EEE8', topD: '#D5D8DF', hair: '#4A3428', beard: 1 }, HELP = { apron: '#93AB90', top: '#B98A5E', topD: '#9C7148', hair: '#3A2E28', long: 1 }, WAIT = { who: 'work2', nr: 1, apron: '#6E7F9E', top: '#F1EEE8', topD: '#C9CEDA', hair: '#241D1B', skin: '#A97C5F', skinD: '#946A50' };
  var fig = function (kind, u, v, f) { var p = at(u, v); return halo(p[0], p[1], 34, 17) + draw(kind, p[0], p[1], F, Object.assign({}, f)); };
  var o6 = {
    B: B, bold: bold, at: at, F: F, CX: CX, CY: CY, COOK: COOK, HELP: HELP, WAIT: WAIT, OLDC: OLDC, NEWC: NEWC,
    KP: function (o) { return Object.assign({ cls: 'keep' }, o, o.cls ? { cls: o.cls + ' keep' } : {}); },
    // the kitchen; the board on the wall has the recipe
    kitchen: function (o) { return part(draw('Kitchen', CX, CY, F) + draw('BoardLines', CX, CY, F, { lines: [.5, .8, .66, .74, .4] }), o6.KP(o)); },
    board: function (o) { return part(draw('BoardShade', CX, CY, F) + draw('BoardLines', CX, CY, F, { lines: [.5, .8, .66, .74, .4], c: '#fff' }), o); },
    store: function (o) { return part(draw('ColdStore', CX, CY + 4, F), o6.KP(o)); },
    cook: function (o, f) { return k.solid(fig('Cook', 26, 26, Object.assign({}, COOK, f)), o); },
    counter: function (o, f) { var p = at(22, -14); return k.solid(draw('CookCounter', p[0], p[1], F, f), o, halo(p[0], p[1] + 3, 78, 40)); },
    who: function (kind, u, v, f, o) { return k.solid(fig(kind, u, v, f), o); },
    // a person as one piece that can walk: the same drawing, with an id for k.fly
    walker: function (id, kind, u, v, f, o, more) { return part('<g id="' + id + '">' + fig(kind, u, v, f) + (more || '') + '</g>', o6.KP(o)); },
    bowl: function (u, v, z) { var p = at(u, v, z); return draw('CreamSoup', p[0], p[1], F); },
    // the ten pots: four on the stove (they stand where the one of the kitchen stands), six on the counter beside it. From the back to the front
    pots: function (o) { return part([[-48, 69], [-30, 69], [-12, 69], [12, 69], [33, 69], [-48, 57], [-30, 57], [-12, 57], [12, 57], [33, 57]].map(function (q, i) { var p = at(q[0], q[1], 33.6), z = F * .84, c = i % 2 ? ['#C48C7D', '#E3C6BD'] : ['#8DA3C4', '#C9D8F0']; return '<g transform="translate(' + n(p[0]) + ' ' + n(p[1]) + ') scale(' + z + ')"><path d="M-9,-11 v9 q9,6 18,0 v-9 Z" fill="' + c[0] + '" stroke="' + HL + '" stroke-opacity=".6" stroke-width=".9"/><ellipse cy="-11" rx="9" ry="3.6" fill="' + c[1] + '" stroke="' + HL + '" stroke-opacity=".6" stroke-width=".9"/></g>'; }).join(''), o6.KP(o)); },
    // a spoon; its bowl is at (0, 0), and the handle goes up to the left (z: size)
    spoon: function (x, y, z) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + z + ')"><path d="M-3,-3 L-17,-19" stroke="#5A6884" stroke-width="3.4" stroke-linecap="round"/><path d="M-3,-3 L-17,-19" stroke="#C3CBD9" stroke-width="2" stroke-linecap="round"/><ellipse rx="5.4" ry="3.4" transform="rotate(42)" fill="#DDE2EB" stroke="#5A6884" stroke-width=".8"/></g>'; },
    leo: function (u, v, f, o) { return k.solid(fig('Figure', u, v, Object.assign({}, k.CAST.Leo, f)), o); },
    cream: function (i, c, o) { var q = P.CREAM[i], p = at(q[0], q[1], q[2] - 3); return part(draw('CreamBox', p[0], p[1], F, { c: c }), o6.KP(o)); },
    tag: function (t, u, v, x, o, z, dx) { var p = at(u, v, z); return part(label(0, 602, t, p, { left: x, from: [x + (dx || 26), 582] }), o); },
    lab: function (x, y, t, o, f) { return part(label(0, y, t, null, Object.assign({ left: x }, f)), o); },
    // the model as its known tile. The name card stays at the place that it had under the drawing of a network
    model: function (x, y, z, o, t) { var s = 110 * z, ly = y + 92 * z + 16, cy = ly - 34 - s / 2, r = s / 2 + 8; return part('<rect class="hl" x="' + (x - r) + '" y="' + (cy - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" rx="' + r * .44 + '"/>' + k.known('llm', x, cy, s) + label(x, ly, t || 'Model'), o6.KP(o)); },
    // a typed line whose prompt stands there from the start of the step, before the typing begins
    waits: function (x, y, line) { var p = '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> '; if (line.indexOf(p) < 0) throw new Error('no prompt in this line'); return line.replace(p, '') + part('<text class="mono term" xml:space="preserve" x="' + (x + 12) + '" y="' + (y + 7) + '">' + p + '</text>', { on: 0, cls: 'code dark' }); },
    // a known sign and a word, for a solid block. st: 'dead' or 'new'
    signed: function (name, s, z, st) { return '<span style="display:inline-flex;align-items:center;gap:8px"><svg width="' + z + '" height="' + z + '" viewBox="-12 -12 24 24" style="overflow:visible;flex:none">' + k.known(name, 0, 0, 24, { state: st }) + '</svg>' + s + '</span>'; },
    block: function (x, y, w, h, t, c, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" ' + (f.dash ? 'fill="#fff" stroke="' + c + '" stroke-width="1.6" stroke-dasharray="7 6"' : 'class="sheet"') + '/>' + (f.dash ? '' : '<rect x="' + x + '" y="' + y + '" width="9" height="' + h + '" rx="4" fill="' + c + '"/>') + (Array.isArray(t) ? t : [t]).map(function (q, i, a) { return text(x + 26, y + h / 2 + 8.2 + (i - (a.length - 1) / 2) * 31, q, { s: f.b || (f.h && !i) ? bold : '' }); }).join('') + (f.in || ''), o6.KP(o)); },
    lines: function (x, y, w, m, st, c) { for (var i = 0, s = ''; i < m; i++) s += '<rect x="' + x + '" y="' + (y + i * (st || 22)) + '" width="' + (w - (i * 47 + 13) % Math.round(w * .3)) + '" height="9" rx="4.5" fill="' + (c || '#DDE2EB') + '"/>'; return s; },
    res: function (x, y, w, t, c) { return '<rect x="' + x + '" y="' + (y - 23) + '" width="' + w + '" height="46" rx="12" fill="' + (c === k.GREEN ? '#E2EEDF' : c === k.BAD ? '#F6E3DD' : '#E6EDF8') + '"/>' + text(x + w / 2, y + 8.2, t, { a: 'middle', s: bold + ';fill:' + (c || k.INK) }); },
    // ten results in one row. v: list of [text, ok]; tm(i): when each one comes
    ten: function (x, y, st, v, on, tm) { return v.map(function (q, i) { return part(o6.res(x + i * st, y, st - 10, q[0], q[1] === 1 ? k.GREEN : q[1] === 0 ? k.BAD : '#5B7195'), o6.KP({ on: on, wait: tm(i) })); }).join(''); },
    small: function (x, y, t, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>'; },
    // text with a mark behind one word: a = text before, w = the word
    mark: function (x, y, a, w, b, c, bo) { var p = bo ? k.tw2(a, 24, 650) : k.tw(a + 'c') - k.tw('c'), q = bo ? k.tw2(w, 24, 650) : k.tw(w); return '<rect x="' + (x + p - 4) + '" y="' + (y - 23) + '" width="' + (q + 8) + '" height="32" rx="6" fill="' + (c || '#DCE5F4') + '"/>'; }
  };
  k.h6 = o6;
})();
