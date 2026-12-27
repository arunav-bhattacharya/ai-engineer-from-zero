/* The helpers of this video: parts of a place, flat cards, message chips, a cell row, a gate. New: a flat cake (FlatCake) and a kitchen cupboard (Cupboard). */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E', FILL = { q: ['#DCE5F4', '#8DA3C4'], a: ['#E1ECE2', '#8FB296'], bad: ['#F4E2DD', RED], off: ['#F3F2EE', '#C3CAD8'], sum: ['#E2DAEA', '#84749B'], w: ['#fff', '#C3CAD8'] };
  var glow = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 14) + '"/>'; };
  var at = function (R, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [R.x + R.f * q[0], R.y + R.f * q[1]]; };
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, NAVY: NAVY, GREEN: GREEN, at: at, FILL: FILL,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // options in a short form: sentence, word, the sentences of the highlight, the end
    o: function (on, wait, now, off) { return { on: on, wait: wait || 0, now: now || [], off: off }; },
    // ---- places. R: { x, y, f, U, V }
    room: function (name, R, o, f) { return part(k.under(R.x, R.y, R.U, R.V, R.f) + draw(name, R.x, R.y, R.f, f), KP(o)); },
    thing: function (name, R, u, v, o, f, z, hw) { var p = at(R, u, v, z); return k.solid(draw(name, p[0], p[1], R.f, f || {}), o, halo(p[0], p[1], (hw || 40) * R.f, (hw || 40) * .46 * R.f)); },
    who: function (R, u, v, who, o, f) { var p = at(R, u, v); return k.solid(draw('Figure', p[0], p[1], R.f, Object.assign({}, who, f)), o, halo(p[0], p[1], 28 * R.f, 13 * R.f)); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 38, tag) : ''), o); },
    pic: function (name, x, y, z, o, f, hw) { return part(halo(x, y, (hw || 30) * z, (hw || 30) * .46 * z) + draw(name, x, y, z, f || {}), o); },
    // ---- flat
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(glow(m.x, y, m.w, m.h, 16) + m.s, KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(glow(x, y, w, h) + k.paper(x, y, w, h, title, c || NAVY), KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part(glow(x, y, w, h, 18) + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(glow(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    sheet: function (x, y, w, h, o) { return part(glow(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    // the gate: a narrow navy post with three small lights. (x, y) its middle; h its height
    gate: function (x, y, h, o, tag) { return part('<rect class="hl" x="' + (x - 36) + '" y="' + (y - h / 2 - 8) + '" width="72" height="' + (h + 16) + '" rx="16"/><rect x="' + (x - 28) + '" y="' + (y - h / 2) + '" width="56" height="' + h + '" rx="11" fill="#3A4F7E" stroke="#2A3C64" stroke-width="1.4"/>' + [-1, 0, 1].map(function (i) { return '<circle cx="' + x + '" cy="' + (y + i * 40) + '" r="10" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.4"/>'; }).join(''), KP(o)) + (tag ? part(label(x, y + h / 2 + 34, tag), o) : ''); },
    // n small squares, cols in a row; st(i): ok, bad, off, blue
    cells: function (x, y, n, cols, st, o, z, g) { return k.cells(x, y, n, cols, st, o, z, g); },
    dot: function (x, y, r, c, o) { return part('<circle class="halo" cx="' + x + '" cy="' + y + '" r="' + (r + 8) + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="#fff" stroke-width="2"/>', KP(o)); },
    line: function (d, c, w, o, dash) { return part('<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 7"' : '') + '/>', KP(o)); },
    // a message chip: kind q, a, bad, off, sum, w; dash: it is gone
    chip: function (x, y, w, s, kind, o, f) { f = f || {}; var c = FILL[kind], h = f.h || 42; return part(glow(x, y, w, h, 13) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (f.dash ? 'none' : c[0]) + '" stroke="' + c[1] + '" stroke-width="1.5"' + (f.dash ? ' stroke-dasharray="6 6"' : '') + '/>' + text(f.mid ? x + w / 2 : x + 16, y + h / 2 + 8.2, s, f.mid ? { a: 'middle', s: f.s } : { s: f.s }), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); }, cut: function (x, y, o) { return part(k.cross(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); }
  };
  t.MIA = { top: '#6F87B0', topD: '#57709A', hair: '#5A3A28', cut: 'bob', wears: 'jumper', pants: '#46506A', pantsD: '#384158' };
  // a cake that did not rise, on a plate
  P.K.FlatCake = function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><ellipse cx="0" cy="0" rx="19" ry="8.6" fill="#fff" stroke="#46536E" stroke-opacity=".5" stroke-width=".9"/><path d="M-14,-4.4 v2.6 q14,8.6 28,0 v-2.6 Z" fill="#C79F78" stroke="#46536E" stroke-opacity=".5" stroke-width=".9"/><path d="M-14,-4.4 q3,-5 9,-4.6 q5,2 9,0 q8,.4 10,4.6 q-6,4.8 -14,4.6 q-9,0 -14,-4.6 Z" fill="#DBB991" stroke="#46536E" stroke-opacity=".5" stroke-width=".9"/></g>'; };
  // a kitchen cupboard with three shelves of jars and packs
  P.K.Cupboard = function (x, y, o) {
    var r = P.r, i, j, g = r(-19, 4, 38, 60, '#C9BDA9', { s: 1 }), C = ['#C98A5E', '#93AB90', '#8DA3C4', '#E3C9A9', '#84749B', '#7FA3A8'];
    for (i = 0; i < 3; i++) { for (j = 0; j < (o && o.empty ? 0 : 4); j++) { var h = 10 + ((i * 3 + j * 5) % 4) * 1.4; g += '<rect x="' + (-17 + j * 8.8) + '" y="' + (22.6 + i * 20 - h) + '" width="7" height="' + h + '" rx="1.6" fill="' + C[(i * 2 + j) % 6] + '" stroke="#46536E" stroke-opacity=".5" stroke-width=".6"/><rect x="' + (-16 + j * 8.8) + '" y="' + (22.6 + i * 20 - h * .62) + '" width="5" height="' + h * .3 + '" rx=".6" fill="#fff"/>'; } g += r(-19, 22.6 + i * 20, 38, 2, '#F1E9DC'); }
    return P.shadow(x, y, -22, 22, -9, 9) + P.box(x, y, -22, 22, -9, 9, 0, 68, { t: '#F1E7D8', l: '#E6DCCB', r: '#CDBFA8' }) + '<g transform="' + P.onU(x, y, -9.2, 68) + '">' + g + '</g>';
  };
  // one bought pack: a small box with a label. c: its colour, b: the colour of the label
  P.K.Pack = function (x, y, o) { return P.box(x, y, -5, 5, -4, 4, 0, 17, { t: '#fff', l: o.c, r: o.c }, { R: 1 }) + '<g transform="' + P.onU(x, y, -4.1, 17) + '">' + P.r(-5, 5, 10, 7, o.b, { s: 0 }) + '</g>'; };
  // the terminal of one Mac
  t.mac = function (x, y, w, h, title, op) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="18"/>' + k.win(x, y, w, h, title, 'code') + '<path d="M' + (x + w / 2 - 34) + ',' + (y + h + 4) + ' h68 l10,22 h-88 Z" fill="#C3CBD9"/>', KP(op)); };
  // a card with only a title comes in with its first line. m: { step: [the titles] }
  t.lazy = function (m) {
    var S = k.S;
    Object.keys(S).forEach(function (n) {
      var f = S[n];
      S[n] = function () {
        var r = f(), C = r.s.split('<g class="part ').map(function (c, i) { return i ? '<g class="part ' + c : c; }), at = function (c, a) { return +(c.match('data-' + a + '="([-\\d.]+)"') || [0, 0])[1]; };
        C.map(function (c, i) { return /class="sheet"/.test(c) && /class="hl"/.test(c) && !/<text/.test(c) && at(c, 'off') > 98 ? i : ''; }).filter(String).concat(m[n] || []).forEach(function (name) {
          var i = typeof name === 'number' ? name : C.findIndex(function (c) { return c.indexOf('>' + name) >= 0 && /class="hl"/.test(c); }), top = typeof name === 'number' ? 14 : 62, g = i < 0 ? null : C[i].match(/<rect class="hl" x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"/), best = null;
          if (!g) throw new Error('lazy: no card ' + name);
          C.forEach(function (c, j) {
            if (j === i || c.indexOf('<g class="part ') !== 0 || at(c, 'off') < 99) return;
            var R = /(?:<(?:text|tspan)[^>]*? x="([-\d.]+)" y="([-\d.]+)")|(?:<rect(?! class="hl")[^>]*? x="([-\d.]+)" y="([-\d.]+)")|(?:cx="([-\d.]+)" cy="([-\d.]+)")|(?:d="M([-\d.]+)[, ]([-\d.]+))|(?:translate\(([-\d.]+)[ ,]([-\d.]+)\))/g, q, ok = false;
            while ((q = R.exec(c))) { var v = q.slice(1).filter(function (z) { return z !== undefined; }).map(Number); if (v[0] > +g[1] + 4 && v[0] < +g[1] + +g[3] - 8 && v[1] > +g[2] + top && v[1] < +g[2] + +g[4] - 4) { ok = true; break; } }
            if (ok && (!best || at(c, 'on') < best[0] || at(c, 'on') === best[0] && at(c, 'wait') < best[1])) best = [at(c, 'on'), at(c, 'wait')];
          });
          if (!best && top > 14) throw new Error('lazy: nothing in ' + name);
          if (!best || best[0] < at(C[i], 'on')) return;
          C[i] = C[i].replace(/data-on="[-\d.]+"/, 'data-on="' + best[0] + '"').replace(/data-wait="[-\d.]+"/, 'data-wait="' + Math.max(0, best[1] - 500) + '"');
        });
        r.s = C.join(''); return r;
      };
    });
  };
  k.w = t;
})();
