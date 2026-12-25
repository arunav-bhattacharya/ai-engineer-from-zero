/* The places of this video: the living room at the left, the tokens and their numbers flat. Objects: objects-party.js. The numbers are the output of toy_attention.py */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, arrow = k.arrow, NAVY = k.NAVY, B = { s: 'font-weight:650' };
  var F = 1.42, CX = 372, CY = 424, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  // the guests: place, the place of Grace next to them, clothes, and the label: [x, y, end of its line]
  var G = {
    Baker: { p: [-70, 24], n: [-88, -8], o: { top: '#C48C7D', topD: '#A06353', hair: '#8C9099', flip: 1 }, l: [96, 150] },
    Plumber: { p: [-8, 22], n: [-28, -8], o: { top: '#5B7195', topD: '#465A7C', hair: '#2F2624', beard: 1, pants: '#4A5672', pantsD: '#3A4560', flip: 1 }, l: [400, 126] },
    Teacher: { p: [44, 20], n: [22, -10], o: { top: '#8E9F66', topD: '#72824E', hair: '#5A3A28', long: 1, glasses: 1, flip: 1 }, l: [420, 626] },
    Nurse: { p: [-18, -64], n: [-46, -70], o: { top: '#7FB0AE', topD: '#5E9698', skin: '#8A5F47', skinD: '#744D38', hair: '#241D1B', flip: 1 }, l: [196, 626] }
  };
  var TOK = ['The', 'card', 'was', 'declined', 'because', 'it', 'had', 'expired'];
  var ROW = [['card', [1, 0, 0], 1.73, 47.6, [1, 0]], ['was', [0, .1, 1], .02, 8.6, [0, .2]], ['declined', [.2, 1, 0], .58, 15, [.1, 1]], ['because', [0, .2, .8], .05, 8.8, [0, .1]], ['it', [.5, 0, .3], .87, 20, [.4, 0]]];
  var COL = { card: '#2C4273', was: '#C3CBD9', declined: '#C07F6E', because: '#D9CDBB', it: '#5E9698' };
  // one token: a tile. o.dark: always navy
  function tile(cx, cy, t, o) { o = o || {}; var w = o.w || k.tw(t) + 28; return '<rect class="hl" x="' + (cx - w / 2 - 6) + '" y="' + (cy - 28) + '" width="' + (w + 12) + '" height="56" rx="11"/><rect x="' + (cx - w / 2) + '" y="' + (cy - 22) + '" width="' + w + '" height="44" rx="8" fill="' + (o.f || '#fff') + '" stroke="' + (o.c || '#DCE5F2') + '" stroke-width="' + (o.c ? 2.4 : 1.4) + '"/>' + text(cx, cy + 8.2, t, { a: 'middle', s: o.b ? 'font-weight:650' : '' }); }
  // a row of tokens from x; gives the middle of each
  function row(x, L, g) { return L.map(function (t) { var w = k.tw(t) + 28, c = x + w / 2; x += w + (g || 12); return { t: t, x: c, w: w }; }); }
  k.t5 = {
    B: B, at: at, F: F, G: G, TOK: TOK, ROW: ROW, COL: COL, tile: tile, row: row,
    room: function (o) { return part(draw('PartyRoom', CX, CY, F), Object.assign({ cls: 'keep' }, o)); },
    guest: function (g, o) { var p = at(G[g].p[0], G[g].p[1]); return k.solid(draw('Figure', p[0], p[1], F, G[g].o), o, halo(p[0], p[1], 36, 18)); },
    tag: function (g, o) { var p = at(G[g].p[0], G[g].p[1]), l = G[g].l, up = l[1] < 300; return part(label(0, l[1], g, [p[0] + (up ? 0 : 2), up ? p[1] - 116 : p[1] + 4], { left: l[0], from: [Math.max(l[0] + 20, Math.min(p[0], l[0] + k.tw(g) + 8)), up ? l[1] + 20 : l[1] - 20] }), o); },
    // Grace at her place next to a guest, or at [u, v]. id: for k.fly from there
    grace: function (w, o, id, f) { var a = typeof w === 'string' ? G[w].n : w, p = at(a[0], a[1]), s = draw('Figure', p[0], p[1], F, Object.assign({}, k.CAST.Grace, f)); return id ? part('<g id="' + id + '">' + s + '</g>', Object.assign({ cls: 'keep' }, o)) : k.solid(s, o, halo(p[0], p[1], 36, 18)); },
    by: function (a, b) { a = typeof a === 'string' ? G[a].n : a; b = typeof b === 'string' ? G[b].n : b; var p = at(a[0], a[1]), q = at(b[0], b[1]); return [q[0] - p[0], q[1] - p[1]]; },
    all: function (o) { return Object.keys(G).map(function (g) { return k.t5.guest(g, o); }).join(''); },
    // a list of numbers as a card
    nums: function (cx, cy, t, o, w) { w = w || k.tw(t) + 32; return part('<rect class="hl" x="' + (cx - w / 2 - 5) + '" y="' + (cy - 27) + '" width="' + (w + 10) + '" height="54" rx="11"/><rect x="' + (cx - w / 2) + '" y="' + (cy - 22) + '" width="' + w + '" height="44" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.3"/>' + text(cx, cy + 8.2, t, { a: 'middle' }), Object.assign({ cls: 'keep' }, o)); },
    // the numbers of a token as a strip of thin lines, always the same for the same seed
    strip: function (x, y, w, seed) { var d = '', i, m = Math.floor(w / 9); for (i = 0; i < m; i++) d += 'M' + (x + 5 + i * 9) + ',' + (y - 5 - (i * 37 * seed + 11) % 17) + ' V' + (y + 5 + (i * 53 * seed + 7) % 15) + ' '; return '<rect x="' + (x - 8) + '" y="' + (y - 30) + '" width="' + (w + 14) + '" height="58" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.3"/><path d="' + d + '" stroke="#5E9698" stroke-width="3.6" stroke-linecap="round"/>'; },
    // the triangle of the tokens that a token can see: m rows of size z
    tri: function (x, y, m, z, c) { var s = '', i, j; for (i = 0; i < m; i++) for (j = 0; j < m; j++) s += '<rect x="' + (x + j * z) + '" y="' + (y + i * z) + '" width="' + (z - 1.6) + '" height="' + (z - 1.6) + '" rx="2" fill="' + (j <= i ? c || '#8DA3C4' : '#ECEEF3') + '" fill-opacity="' + (j <= i ? .35 + ((i * 7 + j * 5) % 6) / 9 : 1) + '"/>'; return s; }
  };
})();
