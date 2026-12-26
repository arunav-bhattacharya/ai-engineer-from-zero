/* The places of this video: a car workshop with its service desk, the job card, and flat cards. Objects: objects-garage.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var A = { x: 346, y: 420, f: 1.3 }, at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var MECH = { who: 'work2', nr: 2, top: '#5A6884', topD: '#46536E', pants: '#5A6884', pantsD: '#46536E', hair: '#8A6A4A' }, DESK = { who: 'Mia', top: '#5E9698', topD: '#47787B', hair: '#2F2A2A', long: 1 }, RED = '#C07F6E', CAR = [-62, 28], MP = [-6, 30], DP = [70, -40], CP = [10, -66];
  var t = {
    B: B, bold: bold, KP: KP, at: at, A: A, RED: RED, MUTE: '#8793AC', MECH: MECH, DESK: DESK, CAR: CAR, MP: MP, DP: DP, CP: CP,
    room: function (o, g) { g = g || A; return part(draw('Workshop', g.x, g.y, g.f), KP(o)); },
    car: function (o, g, f, id) { g = g || A; var p = at(g, CAR[0], CAR[1]); return part((id ? '<g id="' + id + '">' : '<g transform="translate(' + p + ')">') + draw('Car', 0, 0, g.f, Object.assign({ c: 'brick' }, f)) + '</g>', KP(o)); },
    man: function (g, p, c, o, f) { var q = at(g, p[0], p[1]); return k.solid(draw('Figure', q[0], q[1], g.f, Object.assign({}, c, f)), o, halo(q[0], q[1], 30 * g.f, 14 * g.f)); },
    mech: function (o, g, f) { return t.man(g || A, MP, MECH, o, Object.assign({ flip: 1 }, f)); },
    max: function (o, g, f) { return t.man(g || A, CP, k.CAST.Max, o, f); },
    desk: function (o, g, f) { g = g || A; var q = at(g, DP[0], DP[1]); return k.solid(draw('ServiceDesk', q[0], q[1], g.f, Object.assign({ who: DESK }, f)), o, halo(q[0], q[1] + 12, 52 * g.f, 24 * g.f)); },
    // a clock; lim, used: hours; the pale part is the limit, the dark part is the time that is gone
    clock: function (x, y, r, used, lim) { var w = function (h, c) { var a = h / 12 * 2 * Math.PI; return '<path d="M0,0 V' + -r * .84 + ' A' + r * .84 + ',' + r * .84 + ' 0 0 1 ' + (Math.sin(a) * r * .84).toFixed(1) + ',' + (-Math.cos(a) * r * .84).toFixed(1) + ' Z" fill="' + c + '"/>'; }, s = '';
      for (var i = 0; i < 12; i++) s += '<path d="M0,' + -r * .92 + ' V' + -r * .8 + '" stroke="#8793AC" stroke-width="' + (i % 3 ? 1.2 : 2.2) + '" transform="rotate(' + i * 30 + ')"/>';
      return '<g transform="translate(' + x + ' ' + y + ')"><circle r="' + r + '" fill="#fff" stroke="#46536E" stroke-width="2.4"/>' + (lim ? w(lim, '#D6E2F0') : '') + (used ? w(used, k.NAVY) : '') + s + '<circle r="3.4" fill="#46536E"/></g>'; },
    // the job card with its lines; each line is a part of its own
    job: function (x, y, w, h, o) { return part(k.paper(x, y, w, h, 'Job card', k.NAVY), KP(o)); },
    line: function (x, y, w, s, o, b) { return part('<rect class="hl" x="' + (x + 14) + '" y="' + (y - 32) + '" width="' + (w - 28) + '" height="46" rx="8"/>' + text(x + 30, y, s, b ? B : {}), KP(o)); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (n === 0 ? '' : label(x, y + 92 * z + 18, n || 'Model')), o); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(o)); },
    sq: function (x, y, c) { var m = [x + 21, y]; return '<rect x="' + x + '" y="' + (y - 21) + '" width="42" height="42" rx="7" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8' }[c] || '#fff') + '" stroke="' + ({ x: RED, v: k.GREEN }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + (c === 'x' ? '<path d="M' + (m[0] - 8) + ',' + (y - 8) + ' l16,16 m0,-16 l-16,16" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' : c === 'v' ? k.tick(m[0], y) : c === '-' ? '<path d="M' + (m[0] - 8) + ',' + y + ' h16" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' : c === '?' ? text(m[0], y + 8.4, '?', { a: 'middle', s: bold }) : ''); },
    tries: function (x, y, L, per, o, from, step) { return L.map(function (c, i) { return part(t.sq(x + (i % per) * 49, y + Math.floor(i / per) * 49, c), KP(Object.assign({}, o, { wait: from + i * (step || 70) }))); }).join(''); },
    rep: function (c, n) { for (var a = []; n--;) a.push(c); return a; },
    // one row of the list of messages: who wrote it (a colour), and its text
    msg: function (x, y, w, s, c, o) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="60" rx="11"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="50" rx="8"/><path d="M' + x + ',' + (y + 9) + ' v32" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 20, y + 33, s), KP(o)); }
  };
  k.l3 = t;
})();
