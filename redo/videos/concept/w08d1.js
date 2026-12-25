/* The concept video of w08d1 (Tool calling): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w08d1.js), moved 28 px left so that your app sits on the centre
   line: the user top right, the model bottom right, your app in the middle, and the tool chain on the left (a check,
   the tool get_bill, the bills). In the story, the model is Tom, a clerk at the counter who cannot see the records; your
   app is the back office that reads his request form and runs it.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: mark, notes, bubble, move, and the step
   keys of the base: names, gate, guess, noTool). A step key {by: [...]} has one value for each beat. */
(function () {
  'use strict';
  var D = window.IsoDiagram, G = D.geo, Pill = D.Pill, K = D.Packet;
  var O = { app: G.app(0, -14), user: G.person(140, -84), llm: G.model(140, 56), gate: G.gate(-70, 21), tool: G.tool(-140, 56), db: G.dot(-252, 0, 34) };
  var SLOT = { tl1: [-290, -150], tl2: [-290, -118], tl3: [-290, -86], tr1: [290, -40], tr2: [290, -8],
    bl1: [-290, 120], bl2: [-290, 152], br1: [290, 120], br2: [290, 152], bc: [0, 152] };
  var SAY_AT = { user: [300, -158, 'bl'], llm: [330, 60, 'none'] };
  var NAMES = {
    story: { user: 'Nina, a customer', llm: 'Tom, the clerk', app: 'Back office', gate: 'Check', tool: 'Bill drawer', db: 'Records' },
    code: { user: 'User', llm: 'Model', app: 'Your app', gate: 'Check', tool: 'get_bill', db: 'Bills' }
  };
  window.CONCEPT_VIEWBOX = [-440, -192, 880, 384];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };
    var hi = {}, hot = {};
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var names = NAMES[v('names') || 'story'], guard = !!v('gate'), noTool = !!v('noTool'), L = {};
    var link = function (id, a, b, heads) { L[id] = D.Connect(O[a], O[b], { id: id, heads: heads || 'both', variant: hot[id] ? 'solid' : 'dashed' }); };
    link('ua', 'user', 'app'); link('al', 'app', 'llm'); link('td', 'tool', 'db');
    if (guard) { link('ag', 'app', 'gate', 'end'); link('gt', 'gate', 'tool', 'end'); } else link('at', 'app', 'tool');
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      D.Cylinder({ x: O.db.x, y: O.db.y, mat: 'purple', icon: 'database', highlight: hi.db }) +
      D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool, dim: noTool }) +
      (guard ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed', highlight: hi.gate }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: v('guess') ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'left', highlight: hi.user });
    var over = '';
    ['user', 'llm', 'app', 'gate', 'tool', 'db'].forEach(function (k) {
      if (k === 'gate' && !guard) return;
      over += Pill({ x: O[k].x, y: G.under(O[k]), text: names[k], tone: k === 'llm' && v('guess') ? 'danger' : hi[k] ? 'mint' : 'plain' });
    });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + Pill({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY_AT[bb[0]] || SAY_AT.user;
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: bb[0] === 'llm' ? 'bot' : 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: at2[2], max: bb[0] === 'llm' ? 190 : 210, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 900, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your app at the centre of an isometric floor. A customer stands at the top right and the model at the bottom right. On the left, the tool get_bill and the bills, with a check in front of the tool in some steps. The model writes a request for a tool, and your app runs the tool and sends the result back.' };
  };
})();
