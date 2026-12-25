/* The concept video of w08d4 (Workflow or agent?): one beat of the story as an isometric scene, for the steps where a
   path or a place helps (most steps of this video are flat tables and figures: owner 2026-12-18).
   The same floor as the lesson stage (redo/site/scenes/w08d4.js), moved 28 px left so that your code sits on the centre
   line: the customer top right, the model bottom right, the waiver records top left (read-only tools in the agent case),
   and the gate chain bottom left: a gate, then a person at the support desk (an approval in the agent case).
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: mark, notes, bubble, move, and the step
   key agent of the base). A step key {by: [...]} has one value for each beat. */
(function () {
  'use strict';
  var D = window.IsoDiagram, G = D.geo, Pill = D.Pill, K = D.Packet;
  var O = { app: G.app(0, -14), user: G.person(140, -84), llm: G.model(140, 56), gate: G.gate(-70, 21), desk: G.person(-140, 56),
    db: G.dot(-140, -84, 34), tool: G.tool(-140, -84) };
  var SLOT = { tl1: [-290, -150], tl2: [-290, -118], tl3: [-290, -86], tr1: [290, -40], tr2: [290, -8],
    bl1: [-290, 152], br1: [290, 152], bc: [0, 152] };
  var SAY_AT = { user: [296, -158, 'bl'], llm: [330, 60, 'none'] };
  var WF = { app: 'Your code', user: 'Sam, a customer', llm: 'Model', gate: 'Gate: waiver?', desk: 'Priya, support', db: 'Waiver records' };
  var AG = { app: 'Your code', user: 'Customer', llm: 'Model: picks the path', gate: 'Approval', desk: 'Priya, support', tool: 'Read-only tools' };
  window.CONCEPT_VIEWBOX = [-440, -192, 880, 384];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };
    var hi = {}, hot = {};
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var agent = !!v('agent'), names = agent ? AG : WF, store = agent ? 'tool' : 'db', L = {};
    var link = function (id, a, b, heads) { L[id] = D.Connect(O[a], O[b], { id: id, heads: heads || 'both', variant: hot[id] ? 'solid' : 'dashed' }); };
    link('ua', 'user', 'app'); link('al', 'app', 'llm'); link('ad', 'app', store); link('ag', 'app', 'gate', 'end'); link('gp', 'gate', 'desk', 'end');
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      D.Person({ x: O.desk.x, y: O.desk.y, role: 'agent', face: 'right', highlight: hi.desk }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: v('gateOpen') ? 'open' : 'closed', highlight: hi.gate }) +
      (agent ? D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool })
        : D.Cylinder({ x: O.db.x, y: O.db.y, mat: 'purple', icon: 'database', highlight: hi.db })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: agent ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'left', highlight: hi.user });
    var over = '';
    Object.keys(names).forEach(function (k) {
      // the cylinder on a dot outline reaches about 18 px lower than geo.under allows for (as on the lesson stage)
      over += Pill({ x: O[k].x, y: G.under(O[k], k === 'db' ? 18 : 0), text: names[k], tone: hi[k] ? 'mint' : 'plain' });
    });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + Pill({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY_AT[bb[0]] || SAY_AT.user;
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: bb[0] === 'llm' ? 'bot' : 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: at2[2], max: bb[0] === 'llm' ? 190 : 230, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 900, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your code at the centre of an isometric floor. A customer stands at the top right and the model at the bottom right. The waiver records stand at the top left, and a gate leads to a person at the support desk at the bottom left. In the agent case, the records become read-only tools, the gate becomes an approval, and the model picks the path.' };
  };
})();
