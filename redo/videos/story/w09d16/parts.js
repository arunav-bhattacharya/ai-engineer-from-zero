/* The helpers of this video: a graph of six steps, the same graph as sheets of a house plan, and flat cards. Objects: objects-plans.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var A = { x: 300, y: 372, f: 1.08 }, at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var RED = '#C07F6E', ORDER = ['plan', 'yes', 'no', 'fee', 'memo', 'check'];
  var X = { plan: 185, yes: 475, no: 475, fee: 475, memo: 790, check: 1075 }, NAME = { plan: 'Plan', yes: 'Source: yes', no: 'Source: no', fee: 'Fees', memo: 'Memo', check: 'Check' }, SUB = { plan: 'facts to check', yes: 'says there is a fee', no: 'says there is none', fee: 'the table of fees', memo: 'answer, sources', check: 'pass or fail' };
  var SHEET = { plan: 'floor', yes: 'water', no: 'wires', fee: 'heat', memo: 'set' }, PLAN = { plan: 'Floor plan', yes: 'Water', no: 'Wires', fee: 'Heating', memo: 'Full set', check: 'City office' };
  var TONE = { plan: '#8793AC', yes: '#4F7FB5', no: '#C07F6E', fee: '#84749B', memo: '#3A4F7E', check: '#5B8260' };
  // the layout of the graph: y of the middle row, distance of the rows, size of a card
  var G = { y: 330, d: 140, w: 200, h: 84 };
  var Y = function (n, g) { return g.y + (n === 'yes' ? -g.d : n === 'fee' ? g.d : 0); };
  var EDGES = [['plan', 'yes'], ['plan', 'no'], ['plan', 'fee'], ['yes', 'memo'], ['no', 'memo'], ['fee', 'memo'], ['memo', 'check']];
  var t = {
    B: B, bold: bold, KP: KP, at: at, A: A, RED: RED, ORDER: ORDER, G: G, X: X, Y: Y, NAME: NAME, EDGES: EDGES, TONE: TONE, PLAN: PLAN, SHEET: SHEET,
    fig: function (name, g, u, v, o, f) { var q = at(g, u, v), h = halo(q[0], q[1], 24 * g.f, 11 * g.f); return k.solid(name === 'Sam' ? draw('Figure', q[0], q[1], g.f, Object.assign({}, k.CAST.Sam, f)) : draw(name, q[0], q[1], g.f, f || {}), KP(o), h); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(o)); },
    code: function (x, y, w, title, lines, o) { var H = 40, a = t.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o); return a + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1], now: l[2] || [], wait: l[3] || 0 }); }).join(''); },
    badge: function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + ({ bad: '#F6E9E4', ok: '#EAF1E8', run: '#E6ECF6' }[c]) + '" stroke="' + ({ bad: RED, ok: GREEN, run: NAVY }[c]) + '" stroke-width="1.8"/>' + (c === 'ok' ? k.tick(x, y) : c === 'bad' ? '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>' : '<path d="M' + (x + 5.4) + ',' + (y - 3.4) + ' a6.4,6.4 0 1 0 1,4.6 M' + (x + 6.4) + ',' + (y - 8) + ' v5.4 h-5.4" fill="none" stroke="' + NAVY + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'); },

    // one step of the graph as a flat card
    node: function (n, o, g, sub) { g = g || G; var x = X[n] - g.w / 2, y = Y(n, g) - g.h / 2, one = g.h < 70; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (g.w + 12) + '" height="' + (g.h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + g.w + '" height="' + g.h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (g.h - 20) + '" stroke="' + TONE[n] + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 20, y + (one ? g.h / 2 + 8 : 36), NAME[n], B) + (one ? '' : t.small(x + 20, y + 65, sub || SUB[n])), KP(o)); },
    // a ring with a badge around a step: 'bad' | 'ok' | 'run'
    mark: function (n, c, o, g) { g = g || G; var x = X[n] - g.w / 2, y = Y(n, g) - g.h / 2; return part('<rect x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (g.w + 10) + '" height="' + (g.h + 10) + '" rx="13" fill="none" stroke="' + ({ bad: RED, ok: GREEN, run: NAVY }[c]) + '" stroke-width="2.6"/>' + t.badge(x + g.w, y, c), KP(o)); },
    // the arrow between two steps; hw: half of the width at its two ends
    edge: function (a, b, o, g, c, hw) {
      g = g || G; hw = hw || [g.w / 2, g.w / 2]; var x0 = X[a] + hw[0] + 7, x1 = X[b] - hw[1] - 9, ya = Y(a, g), yb = Y(b, g), off = { yes: -1, no: 0, fee: 1 }, d = 20, m;
      if (a === 'plan') { m = x0 + 34; ya += off[b] * d; return part(arrow(b === 'no' ? 'M' + x0 + ',' + ya + ' H' + (x1 - 12) : 'M' + x0 + ',' + ya + ' H' + m + ' V' + yb + ' H' + (x1 - 12), [x1, yb], c || NAVY), Object.assign({ cls: 'draw keep' }, o)); }
      if (b === 'memo') { m = x0 + 44; yb += off[a] * d; return part(arrow(a === 'no' ? 'M' + x0 + ',' + ya + ' H' + (x1 - 12) : 'M' + x0 + ',' + ya + ' H' + m + ' V' + yb + ' H' + (x1 - 12), [x1, yb], c || NAVY), Object.assign({ cls: 'draw keep' }, o)); }
      return part(arrow('M' + x0 + ',' + ya + ' H' + (x1 - 12), [x1, yb], c || NAVY), Object.assign({ cls: 'draw keep' }, o));
    },
    graph: function (o, g) { return EDGES.map(function (e) { return t.edge(e[0], e[1], o, g); }).join('') + ORDER.map(function (n) { return t.node(n, o, g); }).join(''); },

    // the same graph as sheets: o the time, s what the sheet shows
    sheet: function (n, o, s, z) { z = z || .72; var x = X[n], y = Y(n, G), w = 160 * z, h = 120 * z; return part('<rect class="hl" x="' + (x - w / 2 - 9) + '" y="' + (y - h / 2 - 9) + '" width="' + (w + 18) + '" height="' + (h + 18) + '" rx="10"/>' + draw('PlanSheet', x - w / 2, y - h / 2, z, Object.assign({ p: SHEET[n] }, s)), KP(o)); },
    name: function (n, o, s, dy) { return part(text(X[n], Y(n, G) + 43 + (dy || 30), s || PLAN[n], { a: 'middle' }), KP(o)); },
    big: function (x, y, z, s, o) { return part('<rect class="hl" x="' + (x - 9) + '" y="' + (y - (s.p === 'set' ? 10 * z : 0) - 9) + '" width="' + (160 * z + 18 + (s.p === 'set' ? 10 * z : 0)) + '" height="' + (120 * z + 18 + (s.p === 'set' ? 10 * z : 0)) + '" rx="12"/>' + draw('PlanSheet', x, y, z, s), KP(o)); },
    ver: function (x, y, z, s, o) { return part(t.small(x + 127 * z, y + 106 * z + 7, s, 'middle'), KP(o)); },
    stamp: function (x, y, z, o) { return part(draw('CityStamp', x, y, z, {}), KP(o)); },
    // six small places: the graph as an icon, with the color of each step
    mini: function (x, y, z, c) {
      var q = { plan: [0, 0], yes: [44, -30], no: [44, 0], fee: [44, 30], memo: [92, 0], check: [136, 0] }, F = { bad: ['#EBCFC6', RED], ok: ['#DCE9DA', GREEN], run: ['#D5DFEE', NAVY] };
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + EDGES.filter(function (e) { return !(c.cut && e[0] === 'fee'); }).map(function (e) { var a = q[e[0]], b = q[e[1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, x0 = a[0] + ux * 12, y0 = a[1] + uy * 12, x1 = b[0] - ux * 13, y1 = b[1] - uy * 13; return '<path d="M' + x0 + ',' + y0 + ' L' + (x1 - ux * 4) + ',' + (y1 - uy * 4) + '" stroke="#8793AC" stroke-width="1.6"/><path d="M' + x1 + ',' + y1 + ' l' + (-ux * 7 - uy * 3.6) + ',' + (-uy * 7 + ux * 3.6) + ' l' + (uy * 7.2) + ',' + (-ux * 7.2) + ' Z" fill="#8793AC"/>'; }).join('') + ORDER.map(function (n) { var f = F[c[n]] || ['#fff', '#8793AC']; return '<circle cx="' + q[n][0] + '" cy="' + q[n][1] + '" r="10" fill="' + f[0] + '" stroke="' + f[1] + '" stroke-width="2"/>'; }).join('') + '</g>';
    },
    // small squares: n of them, the first m are dark
    dots: function (x, y, m, n) { var s = '', i; for (i = 0; i < n; i++) s += '<rect x="' + (x + i * 32) + '" y="' + y + '" width="25" height="25" rx="5" fill="' + (i < m ? NAVY : '#fff') + '" stroke="' + (i < m ? NAVY : '#B9C1D0') + '" stroke-width="1.6"/>'; return s; }
  };
  k.p6 = t;
})();
