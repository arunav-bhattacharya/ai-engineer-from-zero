/* The concept video of w10d15 (Cost per successful task): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w10d15.js): the courier depot. Nina (your code, which counts)
   at the back on the centre line, the catalogue (the help docs) back left, the fuel bill (the tokens) back right, the
   small van of Omar (the small model) on the left, the large van of Sara (the large model) on the right, and the front
   door (a pass) at the front.
   Van and FrontDoor are copies from the shared store of objects (iso-objects), as in the stage.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: show, mark, notes, bubble, move, and
   the step keys of the base: names, open, parcel, carries, lost, total, lines). A step key {by: [...]} has one value
   for each beat. */
(function () {
  'use strict';
  // ---- copies from the store iso-objects: begin ----
  var D = window.IsoDiagram, G = D.geo, prism = D.prism;
  var INK = '#211e1b', SHADOW = '#6b5236';
  var n = function (v) { return Math.round(v * 100) / 100; };
  var P = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var poly = function (a) { return 'M' + a.map(P).join(' L') + ' Z'; };
  // (x, y) moved u px along U (down-right), v px along V (up-right), z px up
  var Q = function (x, y, u, v, z) { return [x + u + v, y + u / 2 - v / 2 - (z || 0)]; };
  var NS = ' vector-effect="non-scaling-stroke"';
  var onLeft = function (x, y, hv) { return 'matrix(1 .5 0 1 ' + n(x - hv) + ' ' + n(y + hv / 2) + ')'; };
  function ring(x, fy, hu, hv) {
    return '<path d="' + poly([Q(x, fy, -hu, -hv), Q(x, fy, -hu, hv), Q(x, fy, hu, hv), Q(x, fy, hu, -hv)]) + '" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o && o.enter ? ' ido-enter' : '') + '"' + (o && o.id ? ' id="' + o.id + '"' : '') + (o && o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
  // Van: a delivery van with its side to the front (mat: the body). Outline G.van(x, y); floor at y + 40.
  function Van(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 30, hv = 14, s = '', c, m = o.mat || { top: '#e6f0fb', side: '#9cc4ee' }, g;
    if (o.highlight) s += ring(x, y + 40, hu + 12, hv + 8);
    s += '<ellipse cx="' + n(x) + '" cy="' + n(y + 38) + '" rx="42" ry="20" fill="' + SHADOW + '" opacity=".18" filter="url(#ido-blur-md)"/>';
    c = Q(x, y, hu + 4, 0); s += prism(Q(x, y, -5, 0)[0], Q(x, y, -5, 0)[1], hu - 5, hv, 33, m, { shadow: false, sw: 1.5 });
    c = Q(x, y, hu - 2, 0); s += prism(c[0], c[1] + 14, 8, hv, 19, m, { shadow: false, sw: 1.5 });
    g = '<rect x="-29" y="6" width="32" height="15" rx="2" fill="#fff" stroke="' + INK + '" stroke-width="1.1"' + NS + '/><circle cx="-13" cy="13.5" r="5" fill="#f0796d" stroke="' + INK + '" stroke-width="1"' + NS + '/><circle cx="-13" cy="13.5" r="1.8" fill="#ffe9a8"/><rect x="7" y="5" width="11" height="10" rx="1.4" fill="#cfe6f1" stroke="' + INK + '" stroke-width="1.1"' + NS + '/>';
    [-20, 20].forEach(function (q) { g += '<circle cx="' + q + '" cy="33.6" r="6.6" fill="#39414b" stroke="' + INK + '" stroke-width="1.4"' + NS + '/><circle cx="' + q + '" cy="33.6" r="2.6" fill="#cdd5df"/>'; });
    s += '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>';
    return wrapG('ido-van', s, o);
  }
  G.van = function (x, y) { return { x: x, y: y, a: 46, t: 40, hu: 34, hv: 16 }; };
  // FrontDoor: a front door in its frame, with a mat (open, parcel: a parcel on the mat). Outline G.frontDoor(x, y); floor at y + 66.
  function FrontDoor(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 22, hv = 3, h = 66, s = '';
    if (o.highlight) s += ring(x, y + h, hu + 9, 20);
    s += prism(x, y, hu, hv, h, { top: '#e8d4b4', side: '#d0b083' }, { sdy: 4, sw: 1.5 });
    var g = '<rect x="-16" y="7" width="32" height="' + (h - 7) + '" fill="' + (o.open ? '#ffe9b8' : '#4f8f6b') + '" stroke="' + INK + '" stroke-width="1.3"' + NS + '/>';
    if (!o.open) g += '<rect x="-11" y="12" width="22" height="16" rx="1" fill="#cfe6f1" stroke="' + INK + '" stroke-width="1.1"' + NS + '/><path d="M0,12 V28" stroke="' + INK + '" stroke-width="1"' + NS + '/><rect x="-11" y="35" width="22" height="18" rx="1" fill="none" stroke="' + INK + '" stroke-opacity=".55" stroke-width="1.1"' + NS + '/><circle cx="12" cy="36" r="2.2" fill="#efb041" stroke="' + INK + '" stroke-width="1"' + NS + '/>';
    s += '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>';
    if (o.open) { var a = Q(x, y + 7, -16, -hv), b = Q(x, y + 7, -16, -hv - 24); s += '<path d="' + poly([a, b, [b[0], b[1] + h - 7], [a[0], a[1] + h - 7]]) + '" fill="#4f8f6b" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/><circle cx="' + n(b[0] + 5) + '" cy="' + n(b[1] + 26) + '" r="2.2" fill="#efb041" stroke="' + INK + '" stroke-width="1"/>'; }
    var m = Q(x, y + h, 0, -14); s += '<path d="' + poly([Q(m[0], m[1], -15, -7), Q(m[0], m[1], -15, 7), Q(m[0], m[1], 15, 7), Q(m[0], m[1], 15, -7)]) + '" fill="#b98a6a" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
    if (o.parcel) { var q = Q(x, y + h, 2, -14, 13); s += prism(q[0], q[1], 9, 8, 13, { top: '#f3d3a4', side: '#dcae72' }, { shadow: false, sw: 1.3 }) + '<path d="M' + P(Q(q[0], q[1], 0, -8)) + ' L' + P(Q(q[0], q[1], 0, 8)) + '" stroke="#e5534b" stroke-width="2.4"/>'; }
    return wrapG('ido-frontdoor', s, o);
  }
  G.frontDoor = function (x, y) { return { x: x, y: y, a: 14, t: 66, parts: [{ hu: 22, hv: 3, t: 66 }] }; };
  // ---- copies from the store iso-objects: end ----

  // ---- the concept scene: the floor of the lesson stage (redo/site/scenes/w10d15.js), driven by the state of a beat ----
  var Pill = D.Pill, K = D.Packet;
  var LARGE = { top: '#fff3d6', side: '#f6cd82' };   // the large van: butter, so the two vans differ at a glance
  var O = {
    nina: G.person(0, -112), docs: G.docs(-154, -133), bill: G.receipt(154, -147),
    small: G.van(-182, -21), large: G.van(182, -21), door: G.frontDoor(0, 14)
  };
  var SLOT = { tl1: [-300, -200], tl2: [-300, -166], tl3: [-300, -132], tr1: [300, -200], tr2: [300, -166], tr3: [300, -132],
    bl1: [-300, 112], bl2: [-300, 146], br1: [300, 112], br2: [300, 146] };
  var SAY_AT = [0, 150];
  var NAMES = {
    story: { nina: 'Nina', docs: 'Catalogue', bill: 'Fuel bill', small: 'Omar: small van', large: 'Sara: large van', door: 'Door' },
    code: { nina: 'Nina: your code', docs: 'Catalogue: help docs', bill: 'Fuel bill: tokens', small: 'Omar: small model', large: 'Sara: large model', door: 'Door: a pass' }
  };
  window.CONCEPT_VIEWBOX = [-440, -232, 880, 412];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };   // {by: [...]}: one value for each beat
    var hi = {}, hot = {};
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var carries = v('carries') !== false, lost = !!v('lost'), names = NAMES[v('names') || 'story'];
    var L = {}, link = function (id, p, q) { L[id] = D.Connect(p, q, { id: id, variant: hot[id] ? 'solid' : 'dashed' }); };
    link('ns', O.nina, O.small); link('nl', O.nina, O.large); link('sd', O.small, O.door); link('ld', O.large, O.door); link('nb', O.nina, O.bill);
    if (carries) link('ds', O.docs, O.small);
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      D.Docs({ x: O.docs.x, y: O.docs.y, count: 7, highlight: hi.docs, dim: !carries }) +
      D.Person({ x: O.nina.x, y: O.nina.y, role: 'engineer', face: 'left', highlight: hi.nina }) +
      D.Receipt({ x: O.bill.x, y: O.bill.y, lines: v('lines') || 4, total: v('total') || '', highlight: hi.bill }) +
      Van({ x: O.small.x, y: O.small.y, highlight: hi.small, dim: lost }) +
      Van({ x: O.large.x, y: O.large.y, mat: LARGE, highlight: hi.large }) +
      FrontDoor({ x: O.door.x, y: O.door.y, open: v('open') !== false, parcel: v('parcel') !== false && !lost, highlight: hi.door });
    var TONE = { small: lost ? 'danger' : null };
    var over = Object.keys(names).map(function (k) { return Pill({ x: O[k].x, y: G.under(O[k]), text: names[k], tone: TONE[k] || (hi[k] ? 'mint' : 'plain') }); }).join('');
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + Pill({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble;
      over += D.Say({ x: SAY_AT[0], y: SAY_AT[1], who: bb[1], text: bb[2], from: 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'none', max: 300, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1200, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric courier depot. Nina stands at the back in the middle, with a heavy catalogue on her left and the fuel bill on her right. The small van of Omar stands on the left, the large van of Sara on the right. A front door waits at the front.' };
  };
})();
