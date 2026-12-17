/* The concept video of w08d12 (Harness engineering): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w08d12.js): the kitchen. Ben the cook (the model) at his stove on
   the centre line, the rail of orders back left, the telephone of the supplier (a tool) back right, Anna the manager (your
   harness) and the log book (the trace) on the left, the guest (the user) at the front. A timer (the tool limit), the box
   of the bill service (a tool result) and a camera (the saved state) come in when the story needs them.
   Cook, Rail and Telephone are copies from the shared store of objects (iso-objects), as in the stage.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: show, mark, notes, bubble, move, and
   the step keys of the base: phone, cook, dark, orders, dish, fnote, box, boxWarn, rows, names, timer). A step key
   {by: [...]} has one value for each beat. */
(function () {
  'use strict';
  // ---- copies from the store iso-objects: begin ----
  var D = window.IsoDiagram, G = D.geo, prism = D.prism, cyl = D.cyl;
  var INK = '#211e1b';
  var n = function (v) { return Math.round(v * 100) / 100; };
  var P = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var poly = function (a) { return 'M' + a.map(P).join(' L') + ' Z'; };
  // (x, y) moved u px along U (down-right), v px along V (up-right), z px up
  var Q = function (x, y, u, v, z) { return [x + u + v, y + u / 2 - v / 2 - (z || 0)]; };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var NS = ' vector-effect="non-scaling-stroke"';
  var PAPER = { top: '#fdfaf5', side: '#e7ddd0' }, WOOD = { top: '#ecd2a6', side: '#d6ab72' }, DARK = { top: '#3d3947', side: '#2b2833' };
  var onLeft = function (x, y, hv) { return 'matrix(1 .5 0 1 ' + n(x - hv) + ' ' + n(y + hv / 2) + ')'; };
  var onTop = function (x, y) { return 'matrix(1 .5 1 -.5 ' + n(x) + ' ' + n(y) + ')'; };
  function ring(x, fy, hu, hv) {
    return '<path d="' + poly([Q(x, fy, -hu, -hv), Q(x, fy, -hu, hv), Q(x, fy, hu, hv), Q(x, fy, hu, -hv)]) + '" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o && o.enter ? ' ido-enter' : '') + '"' + (o && o.id ? ' id="' + o.id + '"' : '') + (o && o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
  function txt(x, y, t, size, o) {
    o = o || {}; t = String(t); var fit = '';
    if (o.max) {
      var w = (D.measure ? D.measure(t) : t.length * 6.3) / 10.5;
      if (w * size > o.max) { var s2 = Math.max(size * .8, o.max / w); y -= .35 * (size - s2); size = +n(s2); if (w * size > o.max + .05) fit = '" textLength="' + n(o.max) + '" lengthAdjust="spacingAndGlyphs'; }
    }
    return '<text x="' + n(x) + '" y="' + n(y) + '" class="ido-t-obj" text-anchor="middle" font-size="' + size + '" font-weight="' + (o.weight || 700) + '" fill="' + INK + fit + '">' + esc(t) + '</text>';
  }
  // Cook: a cook with a white hat behind a stove (state idle | work, order: the ticket number on the front).
  function Cook(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 16, hv = 16, h = 22, st = o.station || 'stove', work = o.state === 'work', s = '';
    if (o.highlight) s += st === 'none' ? ring(x, y + 2, 22, 22) : ring(x, y + h - 4, hu + 11, hv + 11);
    // the cook: the Person of the library, one step behind the station, and the hat
    var py = y - 38, hx = x + (o.face === 'left' ? -.6 : .6), hy = py - 14.5;
    if (o.person !== false) {
    s += D.Person({ x: x, y: py, role: 'person', shirt: o.shirt || 'green', skin: o.skin || 'mid', hair: o.hair || '#3b2a20', glasses: o.glasses, face: o.face, hold: 'none' });
    var band = hy - 5.4, puff = band - 6.6;
    s += '<path d="M' + P([hx - 7.4, band]) + ' V' + n(puff + 1) + ' C' + P([hx - 14, puff - 1]) + ' ' + P([hx - 10.5, puff - 9.6]) + ' ' + P([hx - 4.6, puff - 7.4]) + ' C' + P([hx - 2.6, puff - 11.4]) + ' ' + P([hx + 2.6, puff - 11.4]) + ' ' + P([hx + 4.6, puff - 7.4]) +
      ' C' + P([hx + 10.5, puff - 9.6]) + ' ' + P([hx + 14, puff - 1]) + ' ' + P([hx + 7.4, puff + 1]) + ' V' + n(band) + ' A7.4,2.6 0 0 1 ' + P([hx - 7.4, band]) + ' Z" fill="' + PAPER.top + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
    s += '<path d="M' + P([hx - 3, band - 2]) + ' V' + n(puff + 1) + ' M' + P([hx + 3, band - 2]) + ' V' + n(puff + 1) + '" stroke="' + INK + '" stroke-opacity=".35" stroke-width="1" stroke-linecap="round"/>';
    if (o.scarf) s += '<path d="M' + P([x - 6.5, py - 5]) + ' Q' + P([x, py - .6]) + ' ' + P([x + 6.5, py - 5]) + ' L' + P([x + 5.4, py - 1.4]) + ' Q' + P([x + 3, py + .8]) + ' ' + P([x + 1.6, py + 1]) + ' L' + P([x, py + 7]) + ' L' + P([x - 1.6, py + 1]) + ' Q' + P([x - 3, py + .8]) + ' ' + P([x - 5.4, py - 1.4]) + ' Z" fill="#f08a3c" stroke="' + INK + '" stroke-width="1.1" stroke-linejoin="round"/>';
    }
    if (st === 'none') return wrapG('ido-cook', s, o);
    s += prism(x, y, hu, hv, h, st === 'board' ? WOOD : 'slab', { sdy: 3, sw: 1.5 });
    if (st === 'board') {
      // a pale board with a knife; chopped pieces when the cook works
      s += prism(x, y - 2, 11, 12, 2.4, { top: '#f7e8c8', side: '#d9bd8c' }, { shadow: false, sw: 1.1 });
      var k0 = Q(x, y - 2, 7, -8), k1 = Q(x, y - 2, 7, 1.5), k2 = Q(x, y - 2, 7, 8);
      s += '<path d="M' + P(k0) + ' L' + P(k1) + '" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/><path d="M' + P(k1) + ' L' + P(k2) + '" stroke="' + INK + '" stroke-width="4.4" stroke-linecap="round"/><path d="M' + P(k1) + ' L' + P(k2) + '" stroke="#dfe6ee" stroke-width="2.4" stroke-linecap="round"/>';
      (work ? [[-6, -8], [-6, -3.4], [-6, 1.2], [-1, -6], [-1, -1]] : []).forEach(function (q) { var c = Q(x, y - 2, q[0], q[1]); s += '<ellipse cx="' + n(c[0]) + '" cy="' + n(c[1] - .8) + '" rx="2.5" ry="1.5" fill="#f08a3c" stroke="' + INK + '" stroke-width=".8"/>'; });
      if (!work) { var c0 = Q(x, y - 2, -4, -8), c1 = Q(x, y - 2, -4, 4); s += '<path d="M' + P(c0) + ' L' + P(c1) + '" stroke="' + INK + '" stroke-width="5.4" stroke-linecap="round"/><path d="M' + P(c0) + ' L' + P(c1) + '" stroke="#f08a3c" stroke-width="3.2" stroke-linecap="round"/>'; }
    } else {
      // the hob, the flames, the pan with its handle, and the steam
      s += '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="13" ry="6.5" fill="#3d3947" stroke="' + INK + '" stroke-width="1"/>';
      if (work) s += '<path d="' + [-9, -4.5, 0, 4.5, 9].map(function (d) { var b = y + 4.6 - Math.abs(d) * .22; return 'M' + P([x + d - 2.2, b]) + ' Q' + P([x + d - 1.6, b - 4]) + ' ' + P([x + d, b - 6]) + ' Q' + P([x + d + 1.6, b - 4]) + ' ' + P([x + d + 2.2, b]) + ' Z'; }).join(' ') + '" fill="#f39a3d" stroke="#b5521b" stroke-width=".9" stroke-linejoin="round"/>';
      s += '<path d="M' + P([x + 8, y - 6]) + ' L' + P([x + 20, y - 11]) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
      s += cyl(x, y - 8, 9.5, 6, DARK, { shadow: false, sw: 1.2 });
      s += '<ellipse cx="' + n(x) + '" cy="' + n(y - 8) + '" rx="7.2" ry="3.5" fill="' + (work ? '#f3b47f' : '#57525f') + '" stroke="' + INK + '" stroke-width=".9"/>';
      if (work) s += '<path d="M' + P([x - 3, y - 14]) + ' q-2.6,-3 0,-6 M' + P([x + 3, y - 14]) + ' q-2.6,-3 0,-6" fill="none" stroke="' + INK + '" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round"/>';
    }
    // the front of the station (along U): the ticket of the order, or two knobs
    var g = '';
    if (o.order != null && o.order !== '') g += '<rect x="-12" y="3" width="' + (String(o.order).length > 1 ? 20 : 14) + '" height="16" rx="1.2" fill="#fcd4ad" stroke="' + INK + '" stroke-width="1"' + NS + '/>' + txt(String(o.order).length > 1 ? -2 : -5, 15.6, o.order, 12.6, { weight: 800 });
    else if (st === 'stove') g += [-9, -2, 5].map(function (q) { return '<circle cx="' + q + '" cy="7" r="2.2" fill="' + PAPER.side + '" stroke="' + INK + '" stroke-width=".9"' + NS + '/>'; }).join('');
    s += '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>';
    // the note of the manager, on the other face (along V)
    if (o.note) s += '<g transform="matrix(1 -.5 0 1 ' + n(x + hu) + ' ' + n(y + hu / 2) + ')"><rect x="-9" y="3" width="18" height="15" rx="1" fill="#e5534b" stroke="#5e1b16" stroke-width="1.2"' + NS + '/><path d="M-5,7.6 H5 M-5,11 H5 M-5,14.4 H1" stroke="#fff" stroke-width="1.5" stroke-linecap="round"' + NS + '/></g>';
    return wrapG('ido-cook', s, o);
  }
  G.cook = function (x, y) { return { x: x, y: y, a: 32, t: 22, hu: 16, hv: 16 }; };
  // Rail: the rail of a kitchen, with the tickets of the orders (orders: texts or {n, kind: "stop" | "late"}).
  function Rail(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 36, hv = 2.5, h = 34, s = '', list = o.orders || [];
    var k = Math.max(0, Math.min(6, o.slots == null ? 6 : o.slots)), step = (2 * hu - 6) / Math.max(1, k), w = Math.min(19, step - 1);
    if (o.highlight) s += ring(x, y + 50, hu + 7, 17);
    [-1, 1].forEach(function (e) { var c = Q(x, y + h, e * (hu - 6), 0); s += prism(c[0], c[1] + 12, 4, 8, 4, 'slab', { sdy: 2, sw: 1.2 }) + prism(c[0], c[1], 2, 2, 13, DARK, { shadow: false, sw: 1.1 }); });
    s += prism(x, y, hu, hv, h, 'slab', { shadow: false, sw: 1.4 });
    var g = '';
    for (var i = 0; i < k; i++) {
      var cx = -hu + 3 + step * (i + .5), it = list[i], has = it != null && it !== '';
      if (has) {
        var kind = it.kind, t = it.n != null ? it.n : typeof it === 'object' ? '' : it, stop = kind === 'stop';
        g += '<rect x="' + n(cx - w / 2) + '" y="8" width="' + n(w) + '" height="20" rx="1.1" fill="' + (stop ? '#e5534b' : '#fcd4ad') + '" stroke="' + (stop ? '#5e1b16' : kind === 'late' ? '#c0392b' : INK) + '" stroke-width="' + (kind === 'late' ? 2 : 1) + '"' + NS + '/>';
        if (stop) g += '<path d="M' + n(cx - 2.8) + ',15.4 l5.6,5.6 M' + n(cx + 2.8) + ',15.4 l-5.6,5.6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"' + NS + '/>';
        else if (t !== '') g += txt(cx, 23, t, 12.6, { weight: 800 });
      } else g += '<rect x="' + n(cx - w / 2) + '" y="9" width="' + n(w) + '" height="18" rx="1.1" fill="none" stroke="' + INK + '" stroke-opacity=".28" stroke-width="1" stroke-dasharray="2 2"' + NS + '/>';
      }
    g += '<rect x="' + n(-hu + 1) + '" y="3" width="' + n(2 * hu - 2) + '" height="7" rx="1.5" fill="' + DARK.top + '" stroke="' + INK + '" stroke-width="1"' + NS + '/>';   // the bar that holds the tickets
    if (o.closed) g += '<path d="M0,-6 V3" stroke="' + INK + '" stroke-width="2"' + NS + '/><circle cx="0" cy="-12" r="9" fill="#d8443b" stroke="' + INK + '" stroke-width="1.3"' + NS + '/><rect x="-5.6" y="-14" width="11.2" height="4" rx="1" fill="#fff"/>';
    s += '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>';
    return wrapG('ido-rail', s, o);
  }
  G.rail = function (x, y) { return { x: x, y: y, a: 38.5, t: 50, parts: [{ hu: 36, hv: 2.5, t: 34 }] }; };
  // Telephone: a telephone on a small table (state down | ring | up: somebody is on the line).
  function Telephone(o) {
    o = o || {}; var x = o.x, y = o.y, s = '', RED = { top: '#8fbbe8', side: '#5d8fc7' };
    if (o.highlight) s += ring(x, y + 38, 28, 24);
    [[-15, 11], [-15, -11], [15, 11], [15, -11]].forEach(function (q) { var c = Q(x, y + 14, q[0], q[1]); s += prism(c[0], c[1], 1.8, 1.8, 24, WOOD, { shadow: false, sw: 1.1 }); });
    s += prism(x, y + 11, 20, 16, 4, WOOD, { sw: 1.3 });
    s += prism(x, y, 13, 10, 11, RED, { shadow: false, sw: 1.4 });
    var g = '<circle cx="0" cy="2" r="5.6" fill="#fff" stroke="' + INK + '" stroke-width="1.1"' + NS + '/><circle cx="0" cy="2" r="1.7" fill="' + INK + '"/>';
    s += '<g transform="' + onTop(x, y) + '">' + g + '</g>';
    if (o.state !== 'up') {
      var a = Q(x, y, -14, 5, 6), b = Q(x, y, 14, 5, 6), lift = o.state === 'ring' ? 4 : 0;
      s += '<path d="M' + P([a[0], a[1] - lift]) + ' L' + P([b[0], b[1] - lift]) + '" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M' + P([a[0], a[1] - lift]) + ' L' + P([b[0], b[1] - lift]) + '" stroke="#5d8fc7" stroke-width="6.2" stroke-linecap="round"/>';
      [a, b].forEach(function (p) { s += '<ellipse cx="' + n(p[0]) + '" cy="' + n(p[1] + 2.4 - lift) + '" rx="6.6" ry="4.4" fill="#5d8fc7" stroke="' + INK + '" stroke-width="1.3"/>'; });
    }
    if (o.state === 'ring') s += '<path d="M' + P([x - 22, y - 22]) + ' q-5,7 -2.4,15 M' + P([x - 28, y - 25]) + ' q-7,10 -3.4,21 M' + P([x + 22, y - 18]) + ' q5,7 2.4,15 M' + P([x + 28, y - 21]) + ' q7,10 3.4,21" fill="none" stroke="#d98a1f" stroke-width="1.9" stroke-linecap="round"/>';
    return wrapG('ido-telephone', s, o);
  }
  G.telephone = function (x, y) { return { x: x, y: y, a: 18, t: 38, hu: 20, hv: 16 }; };
  // ---- copies from the store iso-objects: end ----

  // ---- the concept scene: the floor of the lesson stage (redo/site/scenes/w08d12.js), driven by the state of a beat ----
  var Pill = D.Pill, K = D.Packet;
  var O = {
    rail: G.rail(-154, -161), phone: G.telephone(154, -161), ben: G.cook(0, -84),
    anna: G.person(-196, 14), box: G.tool(112, -28), book: G.ledger(-126, 105), guest: G.person(0, 70),
    camera: G.camera(-266, -91), clock: G.stopwatch(266, -91)
  };
  var SLOT = { tl1: [-300, -200], tl2: [-300, -166], tl3: [-300, -132], tr1: [300, -200], tr2: [300, -166], tr3: [300, -132],
    bl1: [-300, 150], br1: [300, 112], br2: [300, 146] };
  var SAY_AT = { guest: [236, 58], ben: [236, 58] };
  var NAMES = {
    story: { rail: 'Orders', phone: 'Supplier', ben: 'Ben, the cook', anna: 'Anna, the manager', book: 'Log book', guest: 'Guest',
      clock: 'Timer: 5 s', box: 'Box: "ok"', camera: 'Photo of the board' },
    code: { rail: 'Orders: the messages', phone: 'Supplier: a tool', ben: 'Ben: the model', anna: 'Anna: your harness', book: 'Log book: the trace',
      guest: 'Guest: the user', clock: 'Tool limit: 5 s', box: 'Tool result: "ok"', camera: 'Photo: saved state' }
  };
  window.CONCEPT_VIEWBOX = [-440, -232, 880, 412];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };   // {by: [...]}: one value for each beat
    var on = {}, hi = {}, was = {}, hot = {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (prev ? prev.show : st.show).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return !!prev && !was[k]; };
    var dark = !!v('dark'), boxSt = v('box') || 'ok', names = NAMES[v('names') || 'story'];
    var L = {}, link = function (id, p, q) { L[id] = D.Connect(p, q, { id: id, variant: hot[id] ? 'solid' : 'dashed' }); };
    link('rb', O.rail, O.ben); link('bp', O.ben, O.phone); link('ak', O.anna, O.book); link('ab', O.anna, O.ben);
    if (on.camera) link('cr', O.camera, O.rail);
    if (on.box) link('xb', O.box, O.ben);
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      Rail({ x: O.rail.x, y: O.rail.y, orders: v('orders') || ['1', '2', '3', '4'], slots: 5, highlight: hi.rail }) +
      Telephone({ x: O.phone.x, y: O.phone.y, state: v('phone') || 'down', highlight: hi.phone }) +
      Cook({ x: 0, y: O.ben.y, state: dark || v('cook') === 'idle' ? 'idle' : 'work', order: v('dish') || '1', note: !!v('fnote'), face: 'left', highlight: hi.ben, dim: dark }) +
      D.Person({ x: O.anna.x, y: O.anna.y, role: 'teacher', face: 'right', hold: 'book', highlight: hi.anna, dim: dark }) +
      (on.clock ? D.Stopwatch({ x: O.clock.x, y: O.clock.y, value: v('timer') == null ? .4 : v('timer'), highlight: hi.clock, enter: enter('clock') }) : '') +
      (on.box ? D.Tool({ x: O.box.x, y: O.box.y, mat: boxSt === 'failed' ? 'orange' : 'green', highlight: hi.box, enter: enter('box') }) : '') +
      (on.camera ? D.Camera({ x: O.camera.x, y: O.camera.y, rec: true, highlight: hi.camera, enter: enter('camera') }) : '') +
      D.Ledger({ x: O.book.x, y: O.book.y, rows: v('rows') == null ? 3 : v('rows'), highlight: hi.book }) +
      D.Person({ x: 0, y: O.guest.y, role: 'customer', face: 'left', highlight: hi.guest });
    var N = Object.assign({}, names);
    if (on.box && boxSt === 'failed') N.box = 'FAILED: no data';
    var TONE = { phone: v('phone') === 'up' ? 'danger' : null, box: on.box && boxSt !== 'failed' && v('boxWarn') ? 'danger' : null };
    var over = '';
    ['rail', 'phone', 'ben', 'anna', 'book', 'guest', 'clock', 'box', 'camera'].forEach(function (k) {
      if ({ clock: !on.clock, box: !on.box, camera: !on.camera }[k]) return;
      over += Pill({ x: O[k].x, y: k === 'guest' ? O.guest.y + 58 : G.under(O[k]), text: N[k], tone: TONE[k] || (hi[k] ? 'mint' : 'plain') });
    });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + Pill({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY_AT[bb[0]] || SAY_AT.guest;
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: bb[0] === 'ben' ? 'bot' : 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'bl', max: 230, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1200, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric kitchen. Ben the cook stands at his stove in the middle, with the rail of orders behind him on the left and the telephone of the supplier on the right. Anna the manager stands on the left, with the log book in front of her. A guest waits at the front. In some steps a timer stands next to the telephone, a box from the bill service stands in front of the stove, and a camera stands next to the rail.' };
  };
})();
