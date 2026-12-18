/* The concept video of w06d10 (Fresh answers: edits, access and caches): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w06d10.js): your app is the hub of an X. The customer and the
   agent stand on the left; the answer cache and the vector index stand on the right; the event log stands on the centre
   line below the hub and feeds the index. In the story, the app is a help desk, the index is the policy binder, the
   cache is a drawer of photocopies and the event log is the change log.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: show, mark, notes, bubble, move, and
   the step keys of the base: names, rows, lock, cacheWarn). A step key {by: [...]} has one value for each beat. */
(function () {
  'use strict';
  var D = window.IsoDiagram, G = D.geo, Pill = D.Pill, K = D.Packet;
  var O = {
    app: G.app(0, -28), cust: G.person(-112, -84), agent: G.person(-112, 28),
    cache: { x: 112, y: -84, a: 34, t: 30 }, vdb: G.vdb(112, 28), log: G.ledger(0, 84)
  };
  // notes: two columns at x -300 and 300; bubbles of the people in the left column, the desk's bubble above the hub
  var SLOT = { tl1: [-300, -150], tl2: [-300, -118], tl3: [-300, -86], tr1: [300, -150], tr2: [300, -118], tr3: [300, -86],
    bl1: [-300, 118], bl2: [-300, 150], br1: [300, 118], br2: [300, 150], top: [0, -158] };
  var SAY_AT = { cust: [-300, -150, 'br'], agent: [-300, 44, 'tr'], app: [0, -158, 'none'] };
  var NAMES = {
    story: { cust: 'Sara, a customer', agent: 'Leo, an agent', app: 'Help desk', cache: 'Drawer of copies', vdb: 'Policy binder', log: 'Change log' },
    code: { cust: 'Customer: cust-1001', agent: 'Agent: agent-7', app: 'Your app', cache: 'Answer cache', vdb: 'Vector index', log: 'Event log' }
  };
  window.CONCEPT_VIEWBOX = [-440, -192, 880, 384];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };
    var hi = {}, hot = {};
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var names = NAMES[v('names') || 'story'], L = {};
    var link = function (id, a, b, heads) { L[id] = D.Connect(O[a], O[b], { id: id, heads: heads || 'both', variant: hot[id] ? 'solid' : 'dashed' }); };
    link('ca', 'cust', 'app'); link('ga', 'agent', 'app'); link('ac', 'app', 'cache'); link('av', 'app', 'vdb'); link('lv', 'log', 'vdb', 'end');
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      D.Ledger({ x: O.log.x, y: O.log.y, rows: v('rows') == null ? 4 : v('rows'), highlight: hi.log }) +
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: hi.vdb ? ['#9fd28f'] : null }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Cylinder({ x: O.cache.x, y: O.cache.y, rx: 34, h: 30, mat: 'yellow', icon: 'zap', highlight: hi.cache }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) +
      D.Person({ x: O.agent.x, y: O.agent.y, role: 'agent', face: 'right', highlight: hi.agent });
    var TONE = { cache: v('cacheWarn') ? 'danger' : null, agent: v('lock') ? 'danger' : null };
    var over = '';
    ['cust', 'agent', 'app', 'cache', 'vdb', 'log'].forEach(function (k) {
      over += Pill({ x: O[k].x, y: G.under(O[k]), text: names[k], tone: TONE[k] || (hi[k] ? 'mint' : 'plain') });
    });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + Pill({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY_AT[bb[0]] || SAY_AT.cust;
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: bb[0] === 'app' ? 'bot' : 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: at2[2], max: 200, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 900, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your app at the centre of an isometric floor, as a help desk. A customer and a support agent ask questions on the left. On the right, an answer cache, the drawer of copies, and a vector index, the policy binder. An event log below feeds edits, copies, deletes and access changes into the index.' };
  };
})();
