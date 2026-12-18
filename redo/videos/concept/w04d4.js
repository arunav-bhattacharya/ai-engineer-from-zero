/* The concept video of w04d4 (Context engineering): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w04d4.js): the customer up left, your code at the hub, the model
   down right, the policy docs (or the full shelf of the manual) down left, and the notes file up right.
   The story steps put a trip on the same places: Nina up left, her suitcase at the hub, her full shelf down left.
   Suitcase is a copy from the shared store of objects (iso-objects).
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: show, mark, notes, bubble, move, and
   the step keys of the base: names, pack, count, glow; a step key {by: [...]} has one value for each beat). */
(function () {
  'use strict';
  // ---- copies from the store iso-objects: begin ----
  var D = window.IsoDiagram, G = D.geo, prism = D.prism;
  var INK = '#211e1b';
  var n = function (v) { return Math.round(v * 100) / 100; };
  var P2 = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var poly = function (a) { return 'M' + a.map(P2).join(' L') + ' Z'; };
  var Q = function (x, y, u, v, z) { return [x + u + v, y + u / 2 - v / 2 - (z || 0)]; };
  var NS = ' vector-effect="non-scaling-stroke"';
  var onLeft = function (x, y, hv) { return 'matrix(1 .5 0 1 ' + n(x - hv) + ' ' + n(y + hv / 2) + ')'; };
  function ring(x, fy, hu, hv) {
    return '<path d="' + poly([Q(x, fy, -hu, -hv), Q(x, fy, -hu, hv), Q(x, fy, hu, hv), Q(x, fy, hu, -hv)]) + '" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o && o.enter ? ' ido-enter' : '') + '"' + (o && o.id ? ' id="' + o.id + '"' : '') + (o && o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
  function rect(x, y, w, h, f, r, sw) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + (r || 1.4) + '" fill="' + f + '" stroke="' + INK + '" stroke-width="' + (sw || 1.2) + '"' + NS + '/>'; }
  // Suitcase: a suitcase (open: the lid is up; shirt: full; list: a packing list on the lid; locked: a padlock).
  // (x, y) is the top-face centre of the case; floor at y + 24. Outline G.suitcase(x, y).
  function Suitcase(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 29, hv = 17, H = 24, s = '', C = o.color || { top: '#7fb2d8', side: '#4b82ad' }, a, b, c;
    if (o.highlight) s += ring(x, y + H, hu + 8, hv + 8);
    if (o.open) { a = Q(x, y, -hu, hv); b = Q(x, y, hu, hv); s += '<path d="' + poly([a, [a[0] + 8, a[1] - 34], [b[0] + 8, b[1] - 34], b]) + '" fill="#5f97c2" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/><path d="' + poly([[a[0] + 4, a[1] - 4], [a[0] + 10, a[1] - 29], [b[0] + 4, b[1] - 29], [b[0] - 2, b[1] - 4]]) + '" fill="#f7e6cf" stroke="' + INK + '" stroke-opacity=".5" stroke-width="1"/>';
      if (o.list) { c = [(a[0] + b[0]) / 2 + 4, (a[1] + b[1]) / 2 - 30]; s += '<path d="' + poly([[c[0] - 12, c[1] - 4], [c[0] + 10, c[1] + 7], [c[0] + 10, c[1] + 27], [c[0] - 12, c[1] + 16]]) + '" fill="#fff" stroke="' + INK + '" stroke-width="1.2"/>' + [2, 7, 12].map(function (k) { return '<path d="M' + P2([c[0] - 8, c[1] + k]) + ' l14,7" stroke="#3f9c5c" stroke-width="2"/>'; }).join(''); } }
    s += prism(x, y, hu, hv, H, C, { sdy: 4, sw: 1.5 });
    if (o.open) { s += '<path d="' + poly([Q(x, y, -hu + 3, -hv + 3), Q(x, y, -hu + 3, hv - 3), Q(x, y, hu - 3, hv - 3), Q(x, y, hu - 3, -hv + 3)]) + '" fill="#f7e6cf" stroke="' + INK + '" stroke-width="1.1"/>';
      if (o.shirt) { c = Q(x, y, -11, 0); s += prism(c[0], c[1] - 5, 10, 10, 6, { top: '#f6c27a', side: '#d99a45' }, { shadow: false, sw: 1.2 }); c = Q(x, y, 13, 0); s += prism(c[0], c[1] - 4, 9, 9, 5, { top: '#b9dfb0', side: '#7fae5b' }, { shadow: false, sw: 1.2 }); } }
    else s += '<path d="M' + P2(Q(x, y, 0, -hv)) + ' L' + P2(Q(x, y, 0, hv)) + '" stroke="' + INK + '" stroke-opacity=".5" stroke-width="3.4"/>';
    var g = '<path d="M-7,0 q0,-7 7,-7 q7,0 7,7" fill="none" stroke="' + INK + '" stroke-width="3"' + NS + ' transform="translate(0 4)"/>' + '<path d="M-29,12 H29" stroke="' + INK + '" stroke-opacity=".35" stroke-width="1.2"/>';
    if (o.locked) g += '<path d="M9,12 v-2.6 a4,4 0 0 1 8,0 v2.6" fill="none" stroke="' + INK + '" stroke-width="2"/>' + rect(6, 11, 14, 10, '#efb041', 1.6);
    s += '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>';
    return wrapG('ido-suitcase', s, o);
  }
  G.suitcase = function (x, y) { return { x: x, y: y, a: 46, t: 24, hu: 31, hv: 19 }; };
  // ---- copies from the store iso-objects: end ----

  var Pill = D.Pill, K = D.Packet;
  var O = { cust: G.person(-112, -70), nina: G.person(-112, -70), app: G.app(28, 0), bag: G.suitcase(28, 0), llm: G.model(168, 70),
    docs: G.docs(-112, 70), shelf: G.shelf(-112, 70), notes: G.docs(168, -70) };
  var NAME = { cust: 'Customer', nina: 'Nina', app: 'Your code', bag: 'One small suitcase', llm: 'The model', docs: 'Policy docs', shelf: 'The full manual', notes: 'notes.md' };
  var LINKS = { ca: [['cust', 'nina'], ['app', 'bag'], 'both'], da: [['docs', 'shelf'], ['app', 'bag'], 'end'], al: [['app'], ['llm'], 'both'], an: [['app'], ['notes'], 'both'] };
  var SLOT = { l1: [-282, -150], l2: [-282, -120], l3: [-282, 0], l4: [-282, 30], l5: [-282, 120], r1: [338, -150], r2: [338, -120], r3: [338, 0], r4: [338, 30], r5: [338, 150] };
  var SAY_AT = [-190, -152];
  window.CONCEPT_VIEWBOX = [-412, -196, 880, 380];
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
    var e = function (k, o) { return Object.assign({ x: O[k].x, y: O[k].y, highlight: hi[k], enter: enter(k) }, o || {}); };
    var pack = v('pack') || 'closed', ents = '';
    if (on.notes) ents += D.Docs(e('notes', { count: 5 }));
    if (on.cust) ents += D.Person(e('cust', { role: 'customer', face: 'right' }));
    if (on.nina) ents += D.Person(e('nina', { role: 'person', face: 'right' }));
    if (on.app) ents += D.App(e('app'));
    if (on.bag) ents += Suitcase(e('bag', { open: pack !== 'closed', shirt: pack === 'full', list: pack !== 'closed', locked: pack === 'closed' }));
    if (on.docs) ents += D.Docs(e('docs', { count: v('count') || 3 }));
    if (on.shelf) ents += D.Shelf(e('shelf'));
    if (on.llm) ents += D.Model(e('llm', { glow: hi.llm }));
    var names = Object.assign({}, NAME, v('names') || {}), over = '';
    st.show.forEach(function (k) { over += Pill({ x: O[k].x, y: G.under(O[k]), text: names[k], tone: hi[k] ? 'mint' : 'plain' }); });
    st.notes.forEach(function (nt) {
      var now = nt[3] === st.beat, tone = nt[2] === 'mint' && !now ? 'plain' : nt[2], at = SLOT[nt[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + Pill({ x: at[0], y: at[1], text: nt[1], tone: tone }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble;
      over += D.Say({ x: bb[0] === 'bot' ? 250 : SAY_AT[0], y: bb[0] === 'bot' ? -2 : SAY_AT[1], who: bb[1], text: bb[2], from: bb[0] === 'bot' ? 'bot' : 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'bl', max: 220, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor: a customer up left, your code in the middle, the model down right, the policy docs down left and a notes file up right. In the story steps, Nina packs one small suitcase from a full shelf.' };
  };
})();
