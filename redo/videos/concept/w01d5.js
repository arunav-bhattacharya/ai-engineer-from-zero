/* The concept video of w01d5 (Agents in one picture): one beat of the story as an isometric scene.
   The floor of the lesson stage (redo/site/scenes/w01d5.js): Leo -(-V, 10)-> Your app -(U, 10)-> LLM; the tool chain
   down one V line, Your app -(-V, 8)-> Permission check -(-V, 6)-> tool, then tool -(-U, 8)-> Payments DB. Without the
   check, Your app -> tool is one straight link. The policy docs (step 1) and the MCP server (the MCP step) stand on the
   node of the check.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py: show, mark, parts, win, llm, notes, bubble,
   move). Here llm holds the model name and the step base a tool name (refund_payment in the guard steps). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { app: G.app(28, -14), cust: G.person(168, -84), llm: G.model(168, 56), gate: G.gate(-84, 42), tool: G.tool(-168, 84),
    db: G.dot(-280, 28, 34), docs: G.docs(-84, 42), srv: G.server(-84, 42, 40) };
  var SLOT = { l1: [-236, -150], l2: [-236, -118], r1: [300, -36], r2: [300, -4] };
  var SAY_AT = { cust: [300, -162], bot: [318, -114] };
  var NAME = { app: 'Your app', cust: 'Leo', gate: 'Permission check', db: 'Payments DB', docs: 'Policy docs', srv: 'MCP server' };
  window.CONCEPT_VIEWBOX = [-401, -192, 880, 365];
  window.CONCEPT_SCENE = function (st, prev) {
    var on = {}, hi = {}, was = {}, hot = {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (prev ? prev.show : st.show).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return prev && !was[k]; };
    var LINKS = { ca: ['cust', 'app'], al: ['app', 'llm'], td: ['tool', 'db'], da: ['docs', 'app'] };
    if (on.gate) { LINKS.ag = ['app', 'gate']; LINKS.gt = ['gate', 'tool']; }
    else if (on.srv) { LINKS.as = ['app', 'srv']; LINKS.st = ['srv', 'tool']; }
    else LINKS.at = ['app', 'tool'];
    var links = '', L = {};
    Object.keys(LINKS).forEach(function (id) {
      var a = LINKS[id][0], b = LINKS[id][1]; if (!on[a] || !on[b]) return;
      L[id] = D.Connect(O[a], O[b], { id: id, heads: id === 'td' ? 'both' : undefined, variant: hot[id] ? 'solid' : 'dashed' }); links += L[id].svg;
    });
    var tname = st.tool || 'get_payment_status', ents = '';
    if (on.db) ents += D.Cylinder({ x: O.db.x, y: O.db.y, mat: 'purple', icon: 'database', highlight: hi.db });
    if (on.tool) ents += D.Tool({ x: O.tool.x, y: O.tool.y, mat: st.tool ? 'orange' : 'green', highlight: hi.tool, enter: enter('tool') });
    if (on.docs) ents += D.Docs({ x: O.docs.x, y: O.docs.y, count: 5, highlight: hi.docs });
    if (on.gate) ents += D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed', highlight: hi.gate, enter: enter('gate') });
    if (on.srv) ents += D.Server({ x: O.srv.x, y: O.srv.y, units: 2, mat: 'blue', highlight: hi.srv, enter: enter('srv') });
    if (on.app) ents += D.App({ x: O.app.x, y: O.app.y, highlight: hi.app });
    if (on.llm) ents += D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm });
    if (on.cust) ents += D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust });
    var nm = function (k, text) { return P({ x: O[k].x, y: G.under(O[k]) + (k === 'srv' ? -3 : 0), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = '';
    Object.keys(NAME).forEach(function (k) { if (on[k]) over += nm(k, NAME[k]); });
    if (on.llm) over += nm('llm', st.llm);
    if (on.tool) over += nm('tool', tname);
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tone = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tone }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, who = bb[0], at2 = SAY_AT[who === 'bot' ? 'bot' : 'cust'];
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: who === 'bot' ? 'bot' : 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'bl', max: 200, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A support bot on an isometric floor: Leo, your app and the LLM; a tool, get_payment_status, and the payments database; later a permission check in front of the tool and an MCP server.' };
  };
})();
