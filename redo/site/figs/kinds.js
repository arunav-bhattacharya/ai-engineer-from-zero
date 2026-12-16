/* The kinds of flat figure for a lesson page, built from the Origin diagram kit (window.Origin). The page builder and figcheck.js
   load this file before figs/LID.js, so a lesson file holds only its content. Choose the kind first, from the text, with
   references/choose-a-figure.md of the origin-design-system skill: numbers to compare (3 or more) -> rows, split, lanes; one text
   and its parts -> strip, anatomy; one thing in two versions -> panels; parties that talk in turns -> seq; one thing that moves
   through stages -> flow, fan.
   Each function that draws a full figure returns { svg, legend }. Wide is 700 units, phone is 340. A drawing is a mirror image
   about its centre line and has one accent. A text that is too wide for its box writes an "Origin:" warning, which figcheck reports. */
window.OriginKinds = (function () {
  var O = window.Origin, DARK = '#17233F';                       // text on a pale tile stays dark in the dark theme
  function num(n, d) { var v = parseFloat(O.cssVar(n, '')); return v === v ? v : d; }
  function noteW(s, strong) { return O.textW(s, Math.min(900, num('--dtw', 400) + (strong ? 300 : 0)) + ' ' + (13 * num('--dfs', 1)) + 'px ' + O.cssVar('--font-diagram', '"Inter", system-ui, sans-serif')); }
  function size(phone) { return { W: phone ? 340 : 700, C: phone ? 170 : 350 }; }
  function mid(x, y, s, o) { o = o || {}; o.anchor = 'middle'; return O.note(x, y, s, o); }
  function caps(x, y, s) { return mid(x, y, s, { caps: true }); }
  function ink(t, accent) { t.setAttribute('style', 'fill:' + (accent ? 'var(--on-accent)' : DARK)); return t; }

  /* A box. m: a material name, 'accent', or 'gone' (a dashed outline with no fill: something that is not there). */
  function rect(x, y, w, h, m, r) {
    var a = { x: x, y: y, width: Math.max(2, w), height: h, rx: r == null ? 4 : r, fill: m === 'accent' ? 'var(--accent)' : m === 'gone' ? 'none' : O.mat(m, 1), stroke: m === 'gone' ? 'var(--d-quiet)' : O.INK, 'stroke-width': O.SW };
    if (m === 'gone') a['stroke-dasharray'] = '4 4';
    return O.el('rect', a);
  }
  /* A box with one or two centred lines of text. */
  function cell(cx, cy, w, h, m, t, o) {
    o = o || {};
    var kids = [rect(cx - w / 2, cy - h / 2, w, h, m, o.r), null, null], acc = m === 'accent', two = !!o.s, sp = (num('--dfs', 1) - 1) * 9.5;   // the line gap grows with the label size
    [[t, o.strong !== false && two || !!o.strong, two ? cy - 5 - sp : cy + 4.5], two ? [o.s, false, cy + 14 + sp] : null].forEach(function (l, i) {
      if (!l || !l[0]) return;
      if (noteW(l[0], l[1]) * 1.1 > w - 6) console.warn('Origin: text wider than its box: ' + l[0]);
      var n = mid(cx, l[2], l[0], { strong: l[1], code: !!o.code });
      if (m === 'gone') n.setAttribute('style', 'fill:var(--muted)'); else ink(n, acc);
      kids[i + 1] = n;
    });
    return O.g({}, kids);
  }

  /* rows: bars on one scale. rws: [label, value text, part of the full width (0 to 1), accent, material]. */
  function rows(phone, capText, rws, aria) {
    var s = size(phone), BW = phone ? 300 : 440, x0 = Math.round(s.C - BW / 2), dy = 58, y0 = capText ? 50 : 24, kids = [];
    if (capText) kids.push(caps(s.C, 18, capText));
    rws.forEach(function (r, i) {
      var y = y0 + i * dy, w = Math.max(4, Math.round(r[2] * BW));
      kids.push(O.note(x0, y, r[0], { strong: !!r[3] }), O.note(x0 + BW, y, r[1], { anchor: 'end', strong: !!r[3] }));
      kids.push(rect(x0, y + 8, BW, 16, 'stone'), rect(x0, y + 8, w, 16, r[3] ? 'accent' : r[4] || 'mint'));
    });
    return { svg: O.svg(s.W, y0 + (rws.length - 1) * dy + 38, aria, kids), legend: null };
  }

  /* split: bars that are divided into parts. rws: { t, v, len (0 to 1, default 1), parts: [[share, material, label]] }. The first
     label sits at the left end under its bar, the last one at the right end. */
  function split(phone, capText, rws, aria) {
    var s = size(phone), BW = phone ? 300 : 440, x0 = Math.round(s.C - BW / 2), y = capText ? 50 : 24, kids = [];
    if (capText) kids.push(caps(s.C, 18, capText));
    rws.forEach(function (r) {
      var full = BW * (r.len == null ? 1 : r.len), x = x0, sum = r.parts.reduce(function (a, p) { return a + p[0]; }, 0), labels = false;
      kids.push(O.note(x0, y, r.t, { strong: true }));
      if (r.v) kids.push(O.note(x0 + BW, y, r.v, { anchor: 'end' }));
      if (full < BW - 1) kids.push(rect(x0, y + 8, BW, 18, 'gone'));
      r.parts.forEach(function (p, i) {
        var w = Math.max(5, full * p[0] / sum); kids.push(rect(x, y + 8, w, 18, p[1])); x += w;
        if (p[2]) { labels = true; kids.push(O.note(i ? x0 + BW : x0, y + 43, p[2], { anchor: i ? 'end' : 'start', strong: p[1] === 'accent' })); }
      });
      y += labels ? 78 : 60;
    });
    return { svg: O.svg(s.W, y - 18, aria, kids), legend: null };
  }

  /* strip: one line of tiles about the centre. items: { t, w, m }. Returns the boxes, so a caller can point at one. */
  function strip(cx, y, items, o) {
    o = o || {};
    var h = o.h || 28, gap = o.gap == null ? 4 : o.gap, ws = items.map(function (i) { return i.w || Math.max(o.min || 26, Math.ceil(noteW(i.t || '', i.m === 'accent') * 1.1) + 14); });
    var W = ws.reduce(function (a, b) { return a + b; }, 0) + gap * (items.length - 1), x = cx - W / 2, kids = [], at = [];
    items.forEach(function (it, i) { kids.push(cell(x + ws[i] / 2, y + h / 2, ws[i], h, it.m || 'lilac', it.t || '', { strong: it.m === 'accent', code: true })); at.push(x + ws[i] / 2); x += ws[i] + gap; });
    return { kids: kids, at: at, w: W };
  }

  /* panels: the same drawing in two or three versions. list: { cap, h, draw(cx, top, w, kids) }. Wide: side by side. Phone: in a column. */
  function panels(phone, list, aria) {
    var s = size(phone), n = list.length, gap = 16, m = phone ? 10 : 14, w = phone ? s.W - 2 * m : (s.W - 2 * m - gap * (n - 1)) / n, kids = [], y = m;
    var hh = Math.max.apply(null, list.map(function (p) { return p.h; })) + 40;
    list.forEach(function (p, i) {
      var x = phone ? m : m + i * (w + gap), top = phone ? y : m, h = phone ? p.h + 40 : hh;
      kids.push(O.el('rect', { x: x, y: top, width: w, height: h, rx: 10, fill: 'var(--sheet)' }), caps(x + w / 2, top + 22, p.cap));
      p.draw(x + w / 2, top + 38, w, kids);
      y += h + gap;
    });
    return { svg: O.svg(s.W, phone ? y - gap + m : hh + 2 * m, aria, kids), legend: null };
  }

  /* flow: one thing that moves through stages. boxes: { t, s, m, under }. links: the words on the arrow after each box. Wide: left to
     right. Phone: top to bottom. back: the words on a link from the last box to the first one. */
  function flow(phone, boxes, links, aria, back) {
    var s = size(phone), n = boxes.length, kids = [], bh = 56, i;
    links = links || [];
    if (!phone) {
      var gap = n > 3 ? 30 : 64, bw = Math.min(190, (s.W - 48 - gap * (n - 1)) / n), total = n * bw + gap * (n - 1), x0 = s.C - total / 2, y = links.some(Boolean) ? 58 : 44, xs = [];
      var low = boxes.some(function (b) { return b.under; }) ? 24 : 0;
      for (i = 0; i < n; i++) {
        var cx = x0 + bw / 2 + i * (bw + gap); xs.push(cx);
        kids.push(cell(cx, y, bw, bh, boxes[i].m || 'stone', boxes[i].t, { s: boxes[i].s, r: 7 }));
        if (boxes[i].under) kids.push(mid(cx, y + bh / 2 + 20, boxes[i].under, { strong: boxes[i].m === 'accent' }));
        if (i) kids.push(O.link([[cx - bw / 2 - gap + 5, y], [cx - bw / 2 - 8, y]], 'call', false));
        if (i && links[i - 1]) kids.push(mid(cx - bw / 2 - gap / 2, y - bh / 2 - 8, links[i - 1]));
      }
      var H = y + bh / 2 + 16 + low;
      if (back) { var yb = y + bh / 2 + 34; kids.push(O.link([[xs[n - 1], y + bh / 2 + 6], [xs[n - 1], yb], [xs[0], yb], [xs[0], y + bh / 2 + 8]], 'call', false), mid(s.C, yb - 9, back)); H = yb + 16; }
      return { svg: O.svg(s.W, H, aria, kids), legend: null };
    }
    var w = back ? 210 : 230, g = 36, yy = 12 + bh / 2, first = yy;
    for (i = 0; i < n; i++) {
      kids.push(cell(s.C, yy, w, bh, boxes[i].m || 'stone', boxes[i].t, { s: boxes[i].s, r: 7 }));
      var below = boxes[i].under ? 20 : 0;
      if (below) kids.push(mid(s.C, yy + bh / 2 + 17, boxes[i].under, { strong: boxes[i].m === 'accent' }));
      if (i < n - 1) {
        kids.push(O.link([[s.C, yy + bh / 2 + below + 5], [s.C, yy + bh / 2 + below + g - 8]], 'call', false));
        if (links[i]) kids.push(O.note(s.C + 14, yy + bh / 2 + below + g / 2 + 4, links[i]));
      }
      yy += bh + g + below;
    }
    var last = yy - bh - g, end = yy - g - bh / 2;
    if (back) { var xr = s.C + w / 2 + 30; kids.push(O.link([[s.C + w / 2 + 5, last], [xr, last], [xr, first], [s.C + w / 2 + 8, first]], 'call', false), O.el('rect', { x: s.C - w / 2 - 30, y: first, width: 2, height: 2, fill: 'none' }), mid(s.C, end + 22, back)); end += 24; }
    return { svg: O.svg(s.W, end + 12, aria, kids), legend: null };
  }

  /* fan: one thing on top, some things under it. items: { t, w, m, tag, tone, stop (the link is dotted: nothing passes) }. mid2: a second box in the trunk. */
  function fan(phone, top, gate, items, aria) {
    var s = size(phone), n = items.length, kids = [], y = 34, step = (s.W - (phone ? 16 : 60)) / n, bw = Math.min(step - (phone ? 8 : 24), 170);
    kids.push(cell(s.C, y, phone ? 290 : 300, 40, top.m || 'sky', top.t, { s: top.s, r: 7, strong: true }));
    if (gate) { kids.push(O.link([[s.C, y + 25], [s.C, y + 48]], 'call', true)); y += 76; kids.push(cell(s.C, y, phone ? 300 : 340, 40, gate.m || 'mint', gate.t, { r: 7, strong: true })); }
    var yb = y + 92;
    items.forEach(function (it, i) {
      var x = s.C + (i - (n - 1) / 2) * step;
      kids.push(O.link([[s.C + (i - (n - 1) / 2) * (phone ? 40 : 60), y + 26], [x, yb - 28]], it.stop ? 'ref' : 'call', true));
      kids.push(cell(x, yb, bw, 38, it.m || 'stone', it.t, { r: 7 }));
      if (it.tag) kids.push(O.tag(x, yb + 38, it.tag, { tone: it.tone || 'plain' }));
    });
    return { svg: O.svg(s.W, yb + (items.some(function (i) { return i.tag; }) ? 60 : 32), aria, kids), legend: null };
  }

  /* seqIn: two parties that talk in turns, inside a panel or on a sheet. msgs: { from (0 or 1), t, kind, on, lost }. Returns the height. */
  function seqH(msgs) { return 52 + msgs.length * 34; }
  function seqIn(cx, top, w, names, msgs, kids) {
    var d = Math.min(w / 2 - 46, 190), xs = [cx - d, cx + d], y0 = top + 14, yb = y0 + 18 + msgs.length * 34 + 8;
    xs.forEach(function (x, i) {
      kids.push(O.el('path', { d: 'M' + x + ' ' + (y0 + 12) + 'V' + yb, stroke: 'var(--d-quiet)', 'stroke-width': O.SW, 'stroke-dasharray': '2 4', fill: 'none' }), O.tag(x, y0, names[i]));
    });
    msgs.forEach(function (m, i) {
      var y = y0 + 44 + i * 34, a = xs[m.from], b = xs[1 - m.from], k = b > a ? 1 : -1;
      if (m.lost) b = cx + k * d * 0.45;
      kids.push(O.link([[a + k * 5, y], [b - k * 8, y]], m.lost ? 'ref' : m.kind || (m.from ? 'reply' : 'call'), !m.on), mid(m.lost ? (a + b) / 2 : cx, y - 7, m.t, { strong: !!m.on }));
      if (noteW(m.t, !!m.on) * 1.1 > 2 * d - 16) console.warn('Origin: text wider than its arrow: ' + m.t);
    });
  }
  function seq(phone, names, msgs, aria) {
    var s = size(phone), kids = []; seqIn(s.C, 8, s.W - 16, names, msgs, kids);
    return { svg: O.svg(s.W, seqH(msgs) + 4, aria, kids), legend: null };
  }

  /* anatomy: one text and its parts. list: { t, s, m, in (an inner part), g (a small caps line above) }. Wide: the note is at the right of the part. Phone: under it. */
  function anatomy(phone, list, aria) {
    var s = size(phone), PW = phone ? 312 : 320, NW = phone ? 0 : 270, gap = phone ? 0 : 16, x0 = s.C - (PW + gap + NW) / 2, y = 14, kids = [];
    list.forEach(function (p) {
      if (p.g) { kids.push(O.note(x0, y + 12, p.g, { caps: true })); y += 22; }
      var ind = p['in'] ? 24 : 0, h = phone && p.s ? 46 : 32;
      if (phone && p.s) kids.push(cell(x0 + ind + (PW - ind) / 2, y + h / 2, PW - ind, h, p.m || 'lilac', p.t, { s: p.s, r: 5 }));
      else kids.push(cell(x0 + ind + (PW - ind) / 2, y + h / 2, PW - ind, h, p.m || 'lilac', p.t, { r: 5, strong: p.m === 'accent' }));
      if (!phone && p.s) kids.push(O.note(x0 + PW + gap, y + h / 2 + 4.5, p.s, { strong: p.m === 'accent' }));
      y += h + 6;
    });
    if (!phone) kids.push(O.el('rect', { x: x0 + PW + gap + NW - 2, y: 14, width: 2, height: 2, fill: 'none' }));
    return { svg: O.svg(s.W, y + 8, aria, kids), legend: null };
  }

  /* stack: the layers of one prompt, in a panel. layers: [text, height, material]. */
  function stack(cx, top, w, layers, kids) {
    var y = top, bw = Math.min(w - 40, 250);
    layers.forEach(function (l) { kids.push(cell(cx, y + l[1] / 2, bw, l[1], l[2], l[0], { r: 4, strong: l[2] === 'accent' })); y += l[1] + 4; });
    return y;
  }

  return { noteW: noteW, size: size, mid: mid, caps: caps, ink: ink, rect: rect, cell: cell, rows: rows, split: split, strip: strip, panels: panels, flow: flow, fan: fan, seq: seq, seqIn: seqIn, seqH: seqH, anatomy: anatomy, stack: stack };
})();
