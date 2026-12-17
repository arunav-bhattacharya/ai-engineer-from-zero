/* w08d11: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d11 · Tools from an OpenAPI file: the lesson stage. One story in six steps, one step for each part of the page.
   1. The place: your office building with 44 rooms. You want a helper who works for the customers.
   2. The people: Nora, who cuts the keys (your code), and Leo, the new helper (the model).
   3. The stake: a customer asks for money back, and Leo opens the refund room.
   4. The search: you look at each key on the wall. Who needs it, and which door does its name open?
   5. The first fix that fails: better tags on the keys. The score goes from 65 to 66, and one question breaks.
   6. The turn: take the key away. A key that is not on the wall opens nothing, and a person accepts each new one.
   7. The return: the same customer asks again, and Leo only reads the payment. Who read the list of tools in your code?

   The floor (x = 14i, y = 7j, i + j even) is a mirror image about x = 0. The key wall is at the top of the centre line and
   the customer at the front of it. Nora is left and Leo is right. The plan and the list go in on the left, and the two
   doors are on the right. Nora is the code that makes and loads the tools, so the list of names is next to her keys.
   FrontDoor is a copy from the shared store of objects (iso-objects, things-jvm.js). HookWall and FloorPlan are new, and
   they are in the store as things-afz-agents.js.
   Each step is a run of beats (content/w08d11.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  'use strict';
  // ---- the helpers and the objects, as in the store iso-objects: begin ----
  var D = window.IsoDiagram, G = D.geo, prism = D.prism, cyl = D.cyl;
  var INK = '#211e1b';
  var n = function (v) { return Math.round(v * 100) / 100; };
  var P = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var poly = function (a) { return 'M' + a.map(P).join(' L') + ' Z'; };
  // (x, y) moved u px along U (down-right), v px along V (up-right), z px up
  var Q = function (x, y, u, v, z) { return [x + u + v, y + u / 2 - v / 2 - (z || 0)]; };
  var NS = ' vector-effect="non-scaling-stroke"';
  var PAPER = { top: '#fdfaf5', side: '#e7ddd0' }, WOOD = { top: '#ecd2a6', side: '#d6ab72' };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  // the left face (front, along U) of a prism at (x, y): local (a along U, z down from the top edge)
  var onLeft = function (x, y, hv) { return 'matrix(1 .5 0 1 ' + n(x - hv) + ' ' + n(y + hv / 2) + ')'; };
  // the green floor mark of an active thing, the same as in library.js (the page gives it the accent)
  function ring(x, fy, hu, hv) {
    return '<path d="' + poly([Q(x, fy, -hu, -hv), Q(x, fy, -hu, hv), Q(x, fy, hu, hv), Q(x, fy, hu, -hv)]) + '" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o && o.enter ? ' ido-enter' : '') + '"' + (o && o.id ? ' id="' + o.id + '"' : '') + (o && o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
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
  function HookWall(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 44, keys = o.keys == null ? 44 : o.keys, s = '', g = '';
    if (o.highlight) s += ring(x, y + 62, hu + 9, 17);
    s += prism(x, y + 58, hu - 8, 9, 4, 'slab', { sdy: 3, sw: 1.3 });
    s += prism(x, y, hu, 2.5, 58, WOOD, { shadow: false, sw: 1.5 });
    for (var i = 0; i < 44; i++) {
      var cx = -37.5 + (i % 11) * 7.5, cy = 5.5 + Math.floor(i / 11) * 13.4, red = o.bad === i + 1, c = red ? '#e5534b' : '#efb041';
      if (i >= keys && !red) { g += '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="1.1" fill="' + INK + '" fill-opacity=".55"/>'; continue; }
      g += '<path d="M' + n(cx) + ',' + n(cy + 2) + ' V' + n(cy + 9) + ' h2.2 M' + n(cx) + ',' + n(cy + 6.4) + ' h2" fill="none" stroke="' + INK + '" stroke-width="2.9" stroke-linecap="round"' + NS + '/><path d="M' + n(cx) + ',' + n(cy + 2) + ' V' + n(cy + 9) + ' h2.2 M' + n(cx) + ',' + n(cy + 6.4) + ' h2" fill="none" stroke="' + c + '" stroke-width="1.5" stroke-linecap="round"' + NS + '/><circle cx="' + n(cx) + '" cy="' + n(cy + .8) + '" r="2.5" fill="' + c + '" stroke="' + INK + '" stroke-width=".9"' + NS + '/>';
    }
    return wrapG('ido-hookwall', s + '<g transform="' + onLeft(x, y, 2.5) + '">' + g + '</g>', o);
  }
  G.hookWall = function (x, y) { return { x: x, y: y, a: 46, t: 62, parts: [{ hu: 44, hv: 2.5, t: 58 }, { z: 58, hu: 36, hv: 9, t: 4 }] }; };
  function FloorPlan(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 32, s = '', g, W = ' fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"' + NS;
    if (o.highlight) s += ring(x, y + 54, hu + 8, 17);
    s += prism(x, y + 50, hu - 8, 9, 4, 'slab', { sdy: 3, sw: 1.3 });
    s += prism(x, y, hu, 2.5, 50, { top: '#8fb4d6', side: '#3f6f9f' }, { shadow: false, sw: 1.5 });
    g = o.hot ? '<rect x="9" y="26" width="17" height="17" fill="#e5534b"/>' : '';
    g += '<path d="M-26,7 H26 V43 H-26 Z M-26,19 H26 M-26,26 H-12 M-5,26 H26 M-9,7 V19 M9,7 V14 M-9,26 V43 M9,26 V35 M-26,34 H-15"' + W + '/><path d="M9,38 a5,5 0 0 1 5,5 M-9,31 a5,5 0 0 0 5,-5" stroke-opacity=".8"' + W + '/>';
    return wrapG('ido-floorplan', s + '<g transform="' + onLeft(x, y, 2.5) + '">' + g + '</g>', o);
  }
  G.floorPlan = function (x, y) { return { x: x, y: y, a: 34, t: 54, parts: [{ hu: 32, hv: 2.5, t: 50 }, { z: 50, hu: 24, hv: 9, t: 4 }] }; };
  // ---- the helpers and the objects: end ----

  var Pill = D.Pill, K = D.Packet;
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var NB = [5, 5, 5, 5, 5, 5];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + Pill({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var O = {
    plan: G.floorPlan(-308, -98), list: G.form(-308, 56), nora: G.person(-154, -21), wall: G.hookWall(0, -98),
    cust: G.person(0, 56), leo: G.person(154, -21), bills: G.frontDoor(308, -98), refund: G.frontDoor(308, 56)
  };
  var STEPS = [
    { t: 'The plan gives a key for each room, also for the refund room', short: 'Take keys away', sec: 0 },
    { t: 'A helper cannot open a room with no key', short: 'Find the door', sec: 1 },
    { t: 'Nora reads the name before a door opens', short: 'Count the keys', sec: 2 },
    { t: 'All 44 keys cost more to read, and the score is not better', short: 'Better tags', sec: 3 },
    { t: 'Better tags repair one question, and break another one', short: 'A new plan', sec: 4 },
    { t: 'The plan proposes a key, and a person accepts it', short: '', sec: 5 }
  ];

  // the outline of a door that is not there: a room of the plan with no function
  function NoDoor(o) {
    return '<g class="ido-ent ido-nodoor"><path d="' + poly([Q(o.x, o.y, -22, 0), Q(o.x, o.y, 22, 0), Q(o.x, o.y + 66, 22, 0), Q(o.x, o.y + 66, -22, 0)]) + '" fill="none" stroke="#d8443b" stroke-width="1.8" stroke-dasharray="5 4" stroke-linejoin="round"/></g>';
  }

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}; [
      [['plan'], ['nora', 'wall'], ['nora', 'cust'], ['plan', 'wall'], ['leo', 'refund']],
      [['leo'], ['nora'], ['list'], ['wall'], ['bills', 'refund']],
      [['nora'], ['refund'], ['list'], ['bills'], ['wall']],
      [['leo'], ['wall'], ['wall'], ['leo'], ['wall']],
      [['wall'], ['leo'], ['leo'], ['wall'], ['plan']],
      [['plan'], ['nora', 'wall'], ['wall'], ['list'], ['cust', 'leo']]
    ][s][b].forEach(function (k) { hi[k] = true; });
    var hot = {}; [
      [['pn'], ['nw'], ['cn'], ['pn', 'nw'], ['cl', 'lr']],
      [['lw'], ['nw'], ['in'], ['nw'], []],
      [['nw'], [], ['in'], ['lb'], ['nw', 'lb']],
      [['cl', 'lw'], ['lw'], ['lw'], ['lw'], []],
      [['nw'], ['lw'], ['lw'], ['nw'], ['pn']],
      [['pn'], ['nw'], ['nw'], ['in'], ['cl', 'lb']]
    ][s][b].forEach(function (k) { hot[k] = true; });
    var hasList = s > 1 || (s === 1 && at(2)), strange = s === 2 && b >= 1 && b <= 2, ghost = s === 5 && b <= 2;   // ghost: a room of the plan with no door
    var refundShut = s > 1 || (s === 1 && at(1));   // the room with no key
    var L = {}, link = function (id, p, q) { L[id] = D.Connect(p, q, { id: id, variant: hot[id] ? 'solid' : 'dashed' }); };
    link('pn', O.plan, O.nora); link('nw', O.nora, O.wall); link('lw', O.leo, O.wall); link('cn', O.cust, O.nora); link('cl', O.cust, O.leo);
    link('lb', O.leo, O.bills);
    if (s === 0 || (s === 1 && b === 0)) link('lr', O.leo, O.refund);
    if (hasList) link('in', O.list, O.nora);
    var keys = [[44, 44, 44, 44, 44], [44, 26, 16, 16, 16], [16, 16, 16, 16, 16], [16, 8, 44, 44, 16], [16, 16, 16, 16, 16], [16, 16, 16, 16, 16]][s][b];
    var bad = s === 5 && (b === 1 || b === 2) ? 17 : 0;
    var open = (s === 0 && at(4)) ? 'refund' : (s === 2 && b === 3) || (s === 5 && at(4)) ? 'bills' : '';
    var ents =
      FloorPlan({ x: O.plan.x, y: O.plan.y, hot: (s === 4 && at(4)) || s === 5, highlight: hi.plan }) +
      HookWall({ x: O.wall.x, y: O.wall.y, keys: keys, bad: bad, highlight: hi.wall }) +
      FrontDoor({ x: O.bills.x, y: O.bills.y, open: open === 'bills', highlight: hi.bills }) +
      D.Person({ x: O.nora.x, y: O.nora.y, role: 'librarian', hold: 'none', face: 'right', highlight: hi.nora }) +
      D.Person({ x: O.leo.x, y: O.leo.y, role: 'bot', face: 'left', highlight: hi.leo }) +
      (hasList ? D.Form({ x: O.list.x, y: O.list.y, rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: s === 5 && b === 3 ? 'bad' : 'ok' }], highlight: hi.list, enter: s === 1 && now(2) }) : '') +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) +
      (ghost ? NoDoor(O.refund) : FrontDoor({ x: O.refund.x, y: O.refund.y, open: open === 'refund', highlight: hi.refund, dim: refundShut && !strange && !(s === 1 && at(4)) }));
    var N = { plan: 'Plan: 44 rooms', nora: 'Nora', wall: s === 1 && b === 1 ? 'Fewer keys' : keys + ' keys', cust: 'Customer', leo: 'Leo, the helper', bills: 'Bill room', refund: 'Refund room' };
    if (s === 0 && at(3)) { N.plan = 'OpenAPI file'; N.wall = '44 tools'; }
    if (s === 1 && at(3)) N.refund = 'Refund room: no key';
    if (strange) N.refund = 'os:system';
    if (s === 2) N.bills = at(3) ? 'Python function' : 'getBill';
    if (s === 3) { N.wall = ['16 keys', '8 keys', '44 keys', '44 tags to read', '16 keys stay'][b]; }
    if (s === 4) { N.wall = b === 0 ? '16 longer tags' : b === 3 ? 'Descriptions' : '16 keys'; if (at(4)) N.plan = 'A changed plan'; }
    if (s === 5) { N.plan = 'One word changed'; if (bad) N.wall = 'Key 17'; N.refund = ['All payments', 'All payments', 'No door', 'Refund room: no key', 'Refund room: no key'][b]; }
    if (hasList) N.list = s === 5 ? 'The reviewed list' : s === 2 ? 'List of modules' : 'Approved writes';
    var TONE = { refund: (s === 0 && at(4)) || strange || (s === 5 && b <= 2) ? 'danger' : null, wall: bad ? 'danger' : null, plan: (s === 4 && at(4)) || (s === 5 && b < 2) ? 'danger' : null };
    var over = Object.keys(N).map(function (k) { return Pill({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: TONE[k] || (hi[k] ? 'mint' : 'plain') }); }).join('');
    var pk = '', anims = [];
    var go = function (id, kind, delay, duration, o) { if (!L[id]) return; var q = 'p' + anims.length; pk += K({ id: q, kind: kind }); anims.push([id, q, Object.assign({ delay: delay, duration: duration }, o || {})]); };
    var say = function (k, i, text, tone) { if (at(k)) over += note(b, k, ROW[i], text, tone); };
    if (s === 0) {
      say(1, 0, 'Tag: name, text, inputs', 'mint'); say(2, 1, 'User ID: from the login', 'mint'); say(4, 3, 'I want my money back', 'sand'); say(4, 4, 'Leo has a key for it', 'danger');
      if (now(0)) go('pn', 'msg', 900, 1300);
      if (now(1)) { go('pn', 'msg', 200, 1000); go('nw', 'msg', 1300, 1200); }
      if (now(2)) go('cn', 'ping', 900, 1300);
      if (now(4)) { go('cl', 'msg', 300, 1100); go('lr', 'msg', 1600, 1200); }
    }
    if (s === 1) {
      say(0, 3, 'Forbidden: 18 of 24 tries', 'danger'); say(1, 0, 'Out: staff, secrets', 'mint'); say(2, 1, 'Out: old, not on the list', 'mint'); say(3, 4, 'No key, no refund', 'mint'); say(4, 5, 'The door checks the visitor', 'sand');
      if (now(0)) go('lw', 'poison', 900, 1300);
      if (now(1)) go('nw', 'msg', 900, 1300, { back: true });
      if (now(2)) go('in', 'ping', 1500, 1300);
    }
    if (s === 2) {
      say(0, 0, 'Same name, same door', 'mint'); say(1, 3, 'A room that nobody planned', 'danger'); say(2, 1, 'The list comes first', 'mint'); say(3, 4, 'The import runs the file', 'sand'); say(4, 2, 'All 16 before the first customer', 'mint');
      if (now(0)) go('nw', 'msg', 800, 1300, { back: true });
      if (now(2)) go('in', 'ping', 600, 1300);
      if (now(3)) go('lb', 'msg', 900, 1300);
      if (now(4)) { go('nw', 'msg', 400, 1000); go('lb', 'msg', 1500, 1200); }
    }
    if (s === 3) {
      say(0, 0, '24 questions, 3 times each', 'plain'); say(1, 3, '8 keys: 70 of 72', 'mint'); say(2, 4, '16 or 44 keys: 65 of 72', 'sand'); say(3, 5, '3,110 tokens, not 1,318', 'danger'); say(4, 1, 'Keep the small set', 'mint');
      if (now(0)) { go('cl', 'msg', 500, 1100); go('lw', 'msg', 1800, 1200); }
      if (now(1) || now(2)) go('lw', 'msg', 700, 1200);
    }
    if (s === 4) {
      say(0, 0, 'When to use this key', 'mint'); say(1, 3, 'Summary: 65 of 72', 'plain'); say(1, 4, 'Our own tag: 66 of 72', 'sand'); say(2, 5, 'One repaired, one broken', 'danger'); say(3, 1, 'Ask the same questions again', 'mint');
      if (now(0)) go('nw', 'msg', 900, 1300);
      if (now(1)) go('lw', 'msg', 900, 1300);
      if (now(3)) go('nw', 'msg', 900, 1300);
      if (now(4)) go('pn', 'poison', 1600, 1300);
    }
    if (s === 5) {
      say(0, 0, 'staff becomes user', 'danger'); say(1, 1, 'The rules let it in', 'danger'); say(2, 3, 'The building stays closed', 'mint'); say(3, 4, 'The test stops it too', 'mint'); say(4, 5, 'Leo only reads the payment', 'mint');
      if (now(0)) go('pn', 'poison', 1600, 1300);
      if (now(1)) go('nw', 'poison', 900, 1300);
      if (now(3)) go('in', 'ping', 900, 1300);
      if (now(4)) { go('cl', 'msg', 300, 1100); go('lb', 'msg', 1600, 1200); }
    }
    return { links: links(L), ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric office building. On the left, a plan of the rooms and a list that a person reviewed. Nora takes both and puts keys on a wall with 44 hooks in the middle. The helper Leo, a robot, takes a key from the wall and opens a door on the right: the bill room or the refund room. A customer stands in front.' };
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }
  function scene(s, b) { if (b == null || b >= NB[s]) b = NB[s] - 1; return iso(s, b); }
  // the same three questions in each step; the third one is the risk
  function chips(s) {
    return [
      ['What does Leo have?', ['44 keys', '16 keys', '16 keys', '8, 16 or 44 keys', '16 longer tags', '16 keys'][s], ['bad', 'good', 'good', 'warn', 'good', 'good'][s]],
      ['What decides?', ['The plan', 'Five rules', 'A list of names', 'Your 24 questions', 'Your 24 questions', 'A person'][s], ['bad', 'good', 'good', 'good', 'good', 'good'][s]],
      ['What can go wrong?', ['Leo has each key', 'Only a request', 'A strange name', 'You pay for tags', 'One more error', 'The plan changes'][s], 'bad']];
  }
  window.LESSON_STAGE = {
    id: 'w08d11', title: 'Tools from an OpenAPI file', level: 'Intermediate',
    legend: [['key or request', '#efb041', 1], ['not allowed', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d11"] = { stage: window.LESSON_STAGE, tour: {"voices": [], "steps": [{"dur": 34.073, "beats": [{"t": 0.5, "d": 6.154, "text": "You run an office building. Its plan lists 44 rooms, and Leo is your new helper."}, {"t": 6.904, "d": 6.923, "text": "Nora cuts a key for each room. The tag has a name, a short text and the inputs."}, {"t": 14.077, "d": 6.538, "text": "The user ID is not on the tag. Nora takes it from the login of the customer."}, {"t": 20.865, "d": 5.769, "text": "In your code, the plan is an OpenAPI file, and each key is a tool."}, {"t": 26.885, "d": 6.538, "text": "Then a customer wants money back, and Leo opens the refund room. Who gave Leo that key?"}], "silent": true, "rule": ["next", "Rule", "The user comes from the login, not from the model."]}, {"dur": 33.688, "beats": [{"t": 0.5, "d": 6.538, "text": "You did. Leo had all 44 keys, and used a forbidden one in 18 of 24 tries."}, {"t": 7.288, "d": 6.154, "text": "So Nora takes keys away: first the rooms for staff, and then the rooms with secrets."}, {"t": 13.692, "d": 7.308, "text": "Old rooms go too. A room that changes something needs its name on a list that a person made."}, {"t": 21.25, "d": 6.154, "text": "In the end, 16 keys stay. Now the refund room has no key on the wall."}, {"t": 27.654, "d": 5.385, "text": "Each door must still check the visitor. But which key belongs to which door?"}], "silent": true, "rule": ["warn", "The trap", "A model can use each tool that you give it."]}, {"dur": 32.15, "beats": [{"t": 0.5, "d": 6.538, "text": "Each tag has the name of a room. Nora looks for the door with the same name."}, {"t": 7.288, "d": 3.846, "text": "Then a strange tag comes: os:system. Nobody planned that room."}, {"t": 11.385, "d": 5.0, "text": "Nora looks at the list first, and does not go to that door."}, {"t": 16.635, "d": 8.077, "text": "In your code, a door is a Python function. An import runs its file, so the check comes before the import."}, {"t": 24.962, "d": 6.538, "text": "Nora tries all 16 keys before the first customer comes. But does Leo pick the correct key?"}], "silent": true, "rule": ["insight", "Key idea", "An import runs the file. Check the name before it."]}, {"dur": 31.381, "beats": [{"t": 0.5, "d": 6.923, "text": "You ask Leo 24 questions, three times each. You look only at the first key that Leo takes."}, {"t": 7.673, "d": 4.615, "text": "With 8 keys on the wall, 70 of 72 picks are correct."}, {"t": 12.538, "d": 5.385, "text": "With 16 keys, it is 65. With all 44 keys, it is 65 again."}, {"t": 18.173, "d": 7.308, "text": "But Leo reads each tag for each question. That is 3,110 tokens for 44 tools, and 1,318 for 16."}, {"t": 25.731, "d": 5.0, "text": "So you keep the small set. Can better tags repair the wrong picks?"}], "silent": true, "rule": ["next", "Rule", "Measure the choice with your own questions."]}, {"dur": 31.381, "beats": [{"t": 0.5, "d": 6.923, "text": "You write a longer tag for each of the 16 keys. It says when to use the key."}, {"t": 7.673, "d": 4.615, "text": "You expect a much better score. It goes from 65 to 66."}, {"t": 12.538, "d": 5.769, "text": "One question that failed is now correct. Another one was correct, and now it fails."}, {"t": 18.558, "d": 7.308, "text": "In your code, the tag is the description of the tool. After each change, ask the same questions again."}, {"t": 26.115, "d": 4.615, "text": "Now the tags are good. Then, one night, somebody changes the plan."}], "silent": true, "rule": ["insight", "Key idea", "Change one text, then run the same questions again."]}, {"dur": 35.227, "beats": [{"t": 0.5, "d": 6.923, "text": "Another team changes one word. Now a customer can open the room with the payments of all customers."}, {"t": 7.673, "d": 3.846, "text": "The rules trust the plan, so Nora cuts key 17."}, {"t": 11.769, "d": 5.769, "text": "But no door has this name, so the building does not open in the morning."}, {"t": 17.788, "d": 6.154, "text": "In your code, a test also compares the keys with the list that a person read."}, {"t": 24.192, "d": 10.385, "text": "A customer wants money back again. Leo has no key for that room, and only reads the payment. Who read the list of tools in your code?"}], "silent": true, "rule": ["insight", "Key idea", "The file proposes a tool. A person accepts it."]}]} };
  window.LESSON_STAGE = keep;
})();
