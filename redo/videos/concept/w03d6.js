/* The concept video of w03d6 (Cost, latency, caching): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w03d6.js): your code is the hub at (0, 0), the customer (or the
   dispute notes) up left, the model up right, the prompt cache right of the model, Haiku 5.5 (or the policy) down left,
   and the stopwatch, the hourglass or the invoice under your code.
   The story steps put a kitchen on the same places: the guest up left, the cook at the hub, the recipe down left and
   the prep bowls at the place of the model. Cook is a copy from the shared store of objects (iso-objects).
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: show, mark, notes, move, and the step
   keys of the base: names, watch, bowls, lines, total; a step key {by: [...]} has one value for each beat). */
(function () {
  'use strict';
  // ---- copies from the store iso-objects: begin ----
  var D = window.IsoDiagram, G = D.geo, prism = D.prism, cyl = D.cyl;
  var INK = '#211e1b';
  var n = function (v) { return Math.round(v * 100) / 100; };
  var P2 = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var poly = function (a) { return 'M' + a.map(P2).join(' L') + ' Z'; };
  var Q = function (x, y, u, v, z) { return [x + u + v, y + u / 2 - v / 2 - (z || 0)]; };
  var NS = ' vector-effect="non-scaling-stroke"';
  var PAPER = { top: '#fdfaf5', side: '#e7ddd0' }, WOOD = { top: '#ecd2a6', side: '#d6ab72' };
  var onLeft = function (x, y, hv) { return 'matrix(1 .5 0 1 ' + n(x - hv) + ' ' + n(y + hv / 2) + ')'; };
  function ring(x, fy, hu, hv) {
    return '<path d="' + poly([Q(x, fy, -hu, -hv), Q(x, fy, -hu, hv), Q(x, fy, hu, hv), Q(x, fy, hu, -hv)]) + '" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o && o.enter ? ' ido-enter' : '') + '"' + (o && o.id ? ' id="' + o.id + '"' : '') + (o && o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
  // Cook: a cook with a white hat behind a chopping board (state 'work': chopped pieces on the board).
  // (x, y) is the top-face centre of the station (32 x 32, 22 high); floor at y + 22. Outline G.cook(x, y).
  function Cook(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 16, hv = 16, h = 22, work = o.state === 'work', s = '';
    if (o.highlight) s += ring(x, y + h - 4, hu + 11, hv + 11);
    var py = y - 38, hx = x + (o.face === 'left' ? -.6 : .6), hy = py - 14.5;
    s += D.Person({ x: x, y: py, role: 'person', shirt: o.shirt || 'green', skin: o.skin || 'mid', hair: o.hair || '#3b2a20', face: o.face, hold: 'none' });
    var band = hy - 5.4, puff = band - 6.6;
    s += '<path d="M' + P2([hx - 7.4, band]) + ' V' + n(puff + 1) + ' C' + P2([hx - 14, puff - 1]) + ' ' + P2([hx - 10.5, puff - 9.6]) + ' ' + P2([hx - 4.6, puff - 7.4]) + ' C' + P2([hx - 2.6, puff - 11.4]) + ' ' + P2([hx + 2.6, puff - 11.4]) + ' ' + P2([hx + 4.6, puff - 7.4]) +
      ' C' + P2([hx + 10.5, puff - 9.6]) + ' ' + P2([hx + 14, puff - 1]) + ' ' + P2([hx + 7.4, puff + 1]) + ' V' + n(band) + ' A7.4,2.6 0 0 1 ' + P2([hx - 7.4, band]) + ' Z" fill="' + PAPER.top + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
    s += '<path d="M' + P2([hx - 3, band - 2]) + ' V' + n(puff + 1) + ' M' + P2([hx + 3, band - 2]) + ' V' + n(puff + 1) + '" stroke="' + INK + '" stroke-opacity=".35" stroke-width="1" stroke-linecap="round"/>';
    s += prism(x, y, hu, hv, h, WOOD, { sdy: 3, sw: 1.5 });
    s += prism(x, y - 2, 11, 12, 2.4, { top: '#f7e8c8', side: '#d9bd8c' }, { shadow: false, sw: 1.1 });
    var k0 = Q(x, y - 2, 7, -8), k1 = Q(x, y - 2, 7, 1.5), k2 = Q(x, y - 2, 7, 8);
    s += '<path d="M' + P2(k0) + ' L' + P2(k1) + '" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/><path d="M' + P2(k1) + ' L' + P2(k2) + '" stroke="' + INK + '" stroke-width="4.4" stroke-linecap="round"/><path d="M' + P2(k1) + ' L' + P2(k2) + '" stroke="#dfe6ee" stroke-width="2.4" stroke-linecap="round"/>';
    (work ? [[-6, -8], [-6, -3.4], [-6, 1.2], [-1, -6], [-1, -1]] : []).forEach(function (q) { var c = Q(x, y - 2, q[0], q[1]); s += '<ellipse cx="' + n(c[0]) + '" cy="' + n(c[1] - .8) + '" rx="2.5" ry="1.5" fill="#f08a3c" stroke="' + INK + '" stroke-width=".8"/>'; });
    if (!work) { var c0 = Q(x, y - 2, -4, -8), c1 = Q(x, y - 2, -4, 4); s += '<path d="M' + P2(c0) + ' L' + P2(c1) + '" stroke="' + INK + '" stroke-width="5.4" stroke-linecap="round"/><path d="M' + P2(c0) + ' L' + P2(c1) + '" stroke="#f08a3c" stroke-width="3.2" stroke-linecap="round"/>'; }
        return wrapG('ido-cook', s, o);
  }
  G.cook = function (x, y) { return { x: x, y: y, a: 32, t: 22, hu: 16, hv: 16 }; };
  // ---- copies from the store iso-objects: end ----

  // Bowls: a low prep shelf with three bowls (full: the prepared food; spoiled: grey, useless). Outline G.bowls(x, y); floor at y + 14.
  function Bowls(o) {
    var x = o.x, y = o.y, s = '';
    if (o.highlight) s += ring(x, y + 14, 46, 26);
    s += prism(x, y, 34, 16, 14, WOOD, { sdy: 3, sw: 1.5 });
    [-20, 0, 20].forEach(function (u) {
      var c = Q(x, y, u, 0); s += cyl(c[0], c[1] - 2, 8, 5, { top: '#fdfaf5', side: '#e7ddd0' }, { shadow: false, sw: 1.1 });
      s += '<ellipse cx="' + n(c[0]) + '" cy="' + n(c[1] - 7) + '" rx="6" ry="2.8" fill="' + (o.spoiled ? '#b9b1a7' : o.empty ? '#fdfaf5' : '#f3b47f') + '" stroke="' + INK + '" stroke-width=".9"/>';
    });
    return wrapG('ido-bowls', s, o);
  }
  G.bowls = function (x, y) { return { x: x, y: y, a: 40, t: 14, hu: 34, hv: 16 }; };

  var Pill = D.Pill, K = D.Packet;
  var O = {
    user: G.person(-168, -84), guest: G.person(-168, -84), notes: G.docs(-168, -84),
    app: G.app(0, 0), cook: G.cook(0, 0), model: G.model(168, -84), cache: G.dot(308, -14, 30), bowls: G.bowls(168, -84),
    small: G.model(-168, 84), policy: G.docs(-168, 84), recipe: G.docs(-168, 84),
    watch: G.stopwatch(0, 98), glass: G.hourglass(0, 98), bill: G.receipt(0, 84)
  };
  var NAME = { user: 'Customer', guest: 'A guest', notes: 'Dispute notes', app: 'Your code', cook: 'The cook', model: 'Claude', cache: 'Prompt cache',
    bowls: 'Prep bowls', small: 'Haiku 5.5', policy: 'Policy', recipe: 'The base recipe', watch: 'The wait', glass: 'Within 24 h', bill: 'The invoice' };
  // links: the hub joins the left places and the model; the model joins the cache; the cook joins the bowls
  var LINKS = { ua: [['user', 'guest', 'notes'], ['app', 'cook'], 'both'], am: [['app'], ['model'], 'both'], as: [['app'], ['small'], 'both'],
    pa: [['policy', 'recipe'], ['app', 'cook'], 'end'], mc: [['model'], ['cache'], 'both'], cb: [['cook'], ['bowls'], 'both'] };
  var SLOT = { l1: [-300, -128], l2: [-300, -96], l3: [-300, 2], l4: [-300, 34], r1: [300, -128], r2: [300, -96], r3: [300, 84], r4: [300, 116], top: [0, -128] };
  window.CONCEPT_VIEWBOX = [-440, -170, 880, 380];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };
    var on = {}, hi = {}, was = {}, hot = {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (prev ? prev.show : st.show).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return !!prev && !was[k]; };
    var pick = function (ks) { for (var i = 0; i < ks.length; i++) if (on[ks[i]]) return ks[i]; return null; };
    var L = {}, links = '';
    Object.keys(LINKS).forEach(function (id) {
      var a = pick(LINKS[id][0]), b = pick(LINKS[id][1]); if (!a || !b) return;
      L[id] = D.Connect(O[a], O[b], { id: id, heads: LINKS[id][2], variant: hot[id] ? 'solid' : 'dashed' }); links += L[id].svg;
    });
    var ents = '', e = function (k, o) { return Object.assign({ x: O[k].x, y: O[k].y, highlight: hi[k], enter: enter(k) }, o || {}); };
    if (on.notes) ents += D.Docs(e('notes', { count: 6 }));
    if (on.user) ents += D.Person(e('user', { role: 'customer' }));
    if (on.guest) ents += D.Person(e('guest', { role: 'customer' }));
    if (on.model) ents += D.Model(e('model', { glow: hi.model }));
    if (on.cache) ents += D.Cylinder({ x: O.cache.x, y: O.cache.y, rx: 30, mat: 'yellow', icon: 'zap', highlight: hi.cache });
    if (on.bowls) ents += Bowls(e('bowls', { spoiled: v('bowls') === 'spoiled', empty: v('bowls') === 'empty' }));
    if (on.app) ents += D.App(e('app'));
    if (on.cook) ents += Cook(e('cook', { state: v('cookwork') ? 'work' : 'idle', face: 'left' }));
    if (on.small) ents += D.Model(e('small', { mat: 'green', glow: hi.small }));
    if (on.policy) ents += D.Docs(e('policy'));
    if (on.recipe) ents += D.Docs(e('recipe'));
    if (on.watch) ents += D.Stopwatch(e('watch', { value: v('watch') || .3 }));
    if (on.glass) ents += D.Hourglass(e('glass'));
    if (on.bill) ents += D.Receipt(e('bill', { lines: v('lines') || 4, total: v('total') || '' }));
    var names = Object.assign({}, NAME, v('names') || {}), over = '';
    st.show.forEach(function (k) {
      over += Pill({ x: O[k].x, y: G.under(O[k]) + (k === 'cache' ? 8 : 0), text: names[k], tone: hi[k] ? 'mint' : 'plain' });
    });
    st.notes.forEach(function (nt) {
      var now = nt[3] === st.beat, tone = nt[2] === 'mint' && !now ? 'plain' : nt[2], at = SLOT[nt[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + Pill({ x: at[0], y: at[1], text: nt[1], tone: tone }) + '</g>';
    });
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor: your code in the middle, a customer up left, the model up right with its prompt cache, and a small model or the policy down left. In the story steps, a cook stands at the middle, with the prep bowls on the right and the base recipe down left.' };
  };
})();
