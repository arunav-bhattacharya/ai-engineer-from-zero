/* The concept video of w08d13 (Know when a repair loop is stuck): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w08d13.js): the tailor shop. The suit on its stand (the draft) at the
   back on the centre line, Ben the tailor (the model, the fixer) at his sewing table back left, Anna the fitter (the check in
   your code) back right, the hourglass of fittings (the budget) and the checklist (the defect list) a mirror pair in front of
   them, the gate (the approval) and the groom (a person) a mirror pair at the front.
   TailorTable and SuitStand are copies from the shared store of objects (iso-objects), as in the stage.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: mark, notes, bubble, move, and the step
   keys of the base: names story | code, open (the open rows of the checklist: 0 sleeve, 1 hem, 2 collar, 3 waist,
   4 buttons; null: not marked yet), list (true: a defect list), suits (0: an empty stand), gold, gate, glass). A step key
   {by: [...]} has one value for each beat. */
(function () {
  'use strict';
  // ---- copies from the store iso-objects: begin ----
  var D = window.IsoDiagram, G = D.geo, prism = D.prism, cyl = D.cyl;
  var INK = '#211e1b', SHADOW = '#6b5236';
  var n = function (v) { return Math.round(v * 100) / 100; };
  var P = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var poly = function (a) { return 'M' + a.map(P).join(' L') + ' Z'; };
  // (x, y) moved u px along U (down-right), v px along V (up-right), z px up
  var Q = function (x, y, u, v, z) { return [x + u + v, y + u / 2 - v / 2 - (z || 0)]; };
  var WOOD = { top: '#ecd2a6', side: '#d6ab72' };
  function ring(x, fy, hu, hv) {
    return '<path d="' + poly([Q(x, fy, -hu, -hv), Q(x, fy, -hu, hv), Q(x, fy, hu, hv), Q(x, fy, hu, -hv)]) + '" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o && o.enter ? ' ido-enter' : '') + '"' + (o && o.id ? ' id="' + o.id + '"' : '') + (o && o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
  // TailorTable: a person behind a table with a sewing machine (work: cloth goes through the machine).
  function TailorTable(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 29, hv = 16, s = '', c = Q(x, y + 26, 0, hv + 8), M = { top: '#57506a', side: '#2f2a3d' };
    if (o.highlight) s += ring(x, y + 26, hu + 9, hv + 12);
    s += D.Person({ x: c[0], y: c[1] - 40, shirt: o.shirt || 'purple', skin: o.skin || 'mid', hair: o.hair || '#3b2a20', bun: o.bun, glasses: o.glasses, face: o.face || 'left', hold: 'none' });
    [[-hu + 4, hv - 4], [-hu + 4, -hv + 4], [hu - 4, hv - 4], [hu - 4, -hv + 4]].forEach(function (q) { var k = Q(x, y + 5, q[0], q[1]); s += prism(k[0], k[1], 2.4, 2.4, 21, WOOD, { shadow: false, sw: 1.2 }); });
    s += prism(x, y, hu, hv, 5, { top: '#f3ddb5', side: '#d0a76a' }, { sdy: 4, sw: 1.5 });
    if (o.work) s += '<path d="' + poly([Q(x, y, -27, -13), Q(x, y, -27, 3), Q(x, y, 12, 3), Q(x, y, 12, -13)]) + '" fill="#3d4666" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/><path d="M' + P(Q(x, y, -22, -5)) + ' L' + P(Q(x, y, 8, -5)) + '" stroke="#ffd45e" stroke-width="1.4" stroke-dasharray="3 2.4"/>';
    c = Q(x, y, 2, -2); s += prism(c[0], c[1] - 3, 17, 6, 3, M, { shadow: false, sw: 1.2 });
    var e = Q(x, y - 3, 14, -2), f = Q(x, y - 3, -9, -2);
    s += prism(e[0], e[1] - 19, 4.6, 4.6, 19, M, { shadow: false, sw: 1.2 }) + prism(f[0], f[1] - 17, 3.4, 3.6, 8, M, { shadow: false, sw: 1.1 });
    c = Q(x, y - 25, 3, -2); s += prism(c[0], c[1], 16, 4.4, 8, M, { shadow: false, sw: 1.2 });
    s += '<path d="M' + P([f[0], f[1] - 9]) + ' v8" stroke="#cdd5df" stroke-width="1.8"/>';
    c = Q(x, y - 16, 20, -2); s += '<ellipse cx="' + n(c[0] + 2) + '" cy="' + n(c[1]) + '" rx="4.6" ry="6.6" fill="#ffd45e" stroke="' + INK + '" stroke-width="1.2"/>';
    return wrapG('ido-tailortable', s, o);
  }
  G.tailorTable = function (x, y) { return { x: x, y: y, a: 44, t: 26, hu: 31, hv: 18 }; };
  // SuitStand: a black suit on a stand (suits: 0, 1 or 2; gold: gold buttons).
  function SuitStand(o) {
    o = o || {}; var x = o.x, y = o.y, F = y + 58, s = '', m = o.suits == null ? 1 : o.suits;
    if (o.highlight) s += ring(x, F, 28, 22);
    function one(a, b, on) {
      var r = '<ellipse cx="' + n(a) + '" cy="' + n(b) + '" rx="12" ry="5.4" fill="' + SHADOW + '" opacity=".2" filter="url(#ido-blur-md)"/>' + cyl(a, b - 3, 10, 3, WOOD, { sw: 1.2 });
      r += '<path d="M' + P([a, b - 3]) + ' V' + n(b - 50) + '" stroke="#b98b55" stroke-width="3.6" stroke-linecap="round"/><circle cx="' + n(a) + '" cy="' + n(b - 53) + '" r="4" fill="#d0a76a" stroke="' + INK + '" stroke-width="1.3"/>';
      if (!on) return r + '<path d="M' + P([a - 11, b - 40]) + ' Q' + P([a, b - 52]) + ' ' + P([a + 11, b - 40]) + '" fill="none" stroke="#b98b55" stroke-width="3.6" stroke-linecap="round"/>';
      r += '<path d="M' + P([a - 5, b - 48]) + ' L' + P([a - 14, b - 43]) + ' L' + P([a - 17, b - 19]) + ' l5,1 L' + P([a - 10.6, b - 33]) + ' L' + P([a - 12, b - 11]) + ' Q' + P([a, b - 6]) + ' ' + P([a + 12, b - 11]) + ' L' + P([a + 10.6, b - 33]) + ' L' + P([a + 12, b - 18]) + ' l5,-1 L' + P([a + 14, b - 43]) + ' L' + P([a + 5, b - 48]) + ' Z" fill="#343b57" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
      r += '<path d="M' + P([a - 5, b - 48]) + ' L' + P([a, b - 31]) + ' L' + P([a + 5, b - 48]) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/><path d="M' + P([a - 3.4, b - 44]) + ' l6.8,4 v-4 l-6.8,4 Z" fill="#b84a40" stroke="' + INK + '" stroke-width=".8"/><path d="M' + P([a, b - 31]) + ' V' + n(b - 8.6) + '" stroke="#8b93b5" stroke-width="1.2"/>';
      [0, 6, 12].forEach(function (k) { r += '<circle cx="' + n(a + 3) + '" cy="' + n(b - 27 + k) + '" r="' + (o.gold ? 1.9 : 1.2) + '" fill="' + (o.gold ? '#ffd45e' : '#8b93b5') + '"' + (o.gold ? ' stroke="' + INK + '" stroke-width=".7"' : '') + '/>'; });
      return r;
    }
    s += m > 1 ? one(x - 19, F - 4, 1) + one(x + 19, F + 2, 1) : one(x, F, m);
    return wrapG('ido-suitstand', s, o);
  }
  G.suitStand = function (x, y) { return { x: x, y: y, a: 26, t: 58, hu: 16, hv: 14 }; };
  // ---- copies from the store iso-objects: end ----

  // ---- the concept scene: the floor of the lesson stage, driven by the state of a beat ----
  var Pill = D.Pill, K = D.Packet;
  var O = {
    suit: G.suitStand(0, -154), ben: G.tailorTable(-168, -70), anna: G.person(168, -70),
    glass: G.hourglass(-70, -21), list: G.form(70, -21), gate: G.gate(-56, 98), groom: G.person(56, 98)
  };
  var SLOT = { tl1: [-300, -200], tl2: [-300, -166], tl3: [-300, -132], tr1: [300, -200], tr2: [300, -166], tr3: [300, -132],
    bl1: [-300, 150], br1: [300, 150] };
  var SAY_AT = { anna: [306, -36, 'bl'], groom: [244, 98, 'bl'] };
  var ROWS = ['sleeve', 'hem', 'collar', 'waist', 'buttons'];
  var NAMES = {
    story: { suit: 'Wedding suit', ben: 'Ben, the tailor', anna: 'Anna, the fitter', glass: 'Fittings left', gate: 'Gate', groom: 'Groom' },
    code: { suit: 'Suit: the draft', ben: 'Ben: the model', anna: 'Anna: your check', glass: 'Fittings: budget', gate: 'Approval', groom: 'Groom: a person' }
  };
  window.CONCEPT_VIEWBOX = [-440, -232, 880, 412];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };   // {by: [...]}: one value for each beat
    var hi = {}, hot = {};
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var code = v('names') === 'code', names = NAMES[code ? 'code' : 'story'], open = v('open'), isList = !!v('list');
    var gold = !!v('gold'), gateOpen = v('gate') === 'open', suits = v('suits') == null ? 1 : v('suits');
    var L = {}, link = function (id, p, q) { L[id] = D.Connect(p, q, { id: id, variant: hot[id] ? 'solid' : 'dashed' }); };
    link('bs', O.ben, O.suit); link('as', O.anna, O.suit); link('af', O.anna, O.list);
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var rows = ROWS.map(function (t, i) { return { label: t, mark: open == null ? null : open.indexOf(i) >= 0 ? 'bad' : 'ok' }; });
    var ents =
      SuitStand({ x: O.suit.x, y: O.suit.y, suits: suits, gold: gold, highlight: hi.suit }) +
      TailorTable({ x: O.ben.x, y: O.ben.y, work: !!hot.bs, face: 'right', highlight: hi.ben }) +
      D.Person({ x: O.anna.x, y: O.anna.y, role: 'teacher', face: 'left', hold: 'book', highlight: hi.anna }) +
      D.Hourglass({ x: O.glass.x, y: O.glass.y, fill: v('glass') == null ? .8 : v('glass'), highlight: hi.glass }) +
      D.Form({ x: O.list.x, y: O.list.y, rows: rows, highlight: hi.list }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: gateOpen ? 'open' : 'closed', arm: '-V', highlight: hi.gate }) +
      D.Person({ x: O.groom.x, y: O.groom.y, role: 'customer', face: 'left', highlight: hi.groom });
    var N = Object.assign({}, names), cnt = open == null ? null : open.length;
    if (suits === 0) N.suit = code ? 'No draft: start again' : 'A new suit';
    N.list = cnt == null ? 'Checklist' : isList ? 'Defect list: ' + cnt + ' open' : code ? 'Open defects: ' + cnt : 'Checklist: ' + cnt + ' marks';
    var TONE = { list: cnt === 0 ? 'mint' : null, gate: gateOpen ? 'mint' : null };
    var over = '';
    ['suit', 'ben', 'anna', 'glass', 'list', 'gate', 'groom'].forEach(function (k) {
      over += Pill({ x: O[k].x, y: k === 'groom' ? G.under(O.gate) : G.under(O[k]), text: N[k], tone: TONE[k] || (hi[k] ? 'mint' : 'plain') });
    });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + Pill({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY_AT[bb[0]] || SAY_AT.anna;
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: 'person', tail: at2[2], max: 200, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1200, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric tailor shop. A suit on a stand is at the back in the middle. Ben the tailor sits at his sewing table on the left, and Anna the fitter stands on the right; each has a link to the suit. An hourglass of fittings stands in front of Ben, and the checklist in front of Anna, with five rows: sleeve, hem, collar, waist and buttons. A gate and the groom stand side by side at the front.' };
  };
})();
