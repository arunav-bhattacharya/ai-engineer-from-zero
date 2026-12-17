/* The concept video of w09d1 (What MCP is): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w09d1.js): the MCP server as a power strip in the middle, wrapping
   the bill-pay API; three hosts that plug into it (the chat app with its model, the IDE, the agent of a teammate); the
   user of the chat app; and in the trust steps a server from a stranger behind a consent gate.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: show, mark, notes, bubble, move, and
   the step keys of the base: plug, gate, llmMat, srvName). A step key that is a list has one value for each beat. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { srv: G.socket(0, 0, 4), chat: G.device(-154, -77), ide: G.app(154, -77), mate: G.person(-140, 70), api: G.server(140, 70, 40),
    llm: G.model(0, -154), user: G.person(-308, -154), gate: G.gate(-252, -28), bad: G.socket(-350, 21, 2) };
  var SLOT = { tl: [-150, -191], tr: [150, -191], l1: [-300, 40], l2: [-300, 74], l3: [-300, 108], r1: [300, 40], r2: [300, 74], r3: [300, 108] };
  var SAY_AT = { user: [-150, -191], bot: [150, -191] };
  var NAMES = { srv: 'MCP server', chat: 'Chat app (host)', ide: 'IDE (host)', mate: 'Agent of Ben', api: 'Bill-pay API', llm: 'Model', user: 'Nina', gate: 'Ask the user', bad: 'Server from a stranger' };
  var LINKS = { uc: ['user', 'chat'], cl: ['chat', 'llm'], cs: ['chat', 'srv'], is: ['ide', 'srv'], ms: ['mate', 'srv'], sa: ['srv', 'api'], cb: ['gate', 'bad'] };
  var HOST = { cs: 'chat', is: 'ide', ms: 'mate' };
  window.CONCEPT_VIEWBOX = [-440, -227, 880, 388];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return Array.isArray(x) && typeof x[0] !== 'string' ? x[Math.min(st.beat, x.length - 1)] : x; };
    var on = {}, hi = {}, was = {}, hot = {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (prev ? prev.show : st.show).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return prev && !was[k]; };
    var plug = v('plug') || [];
    var L = {}, links = '', gateLink = '';
    Object.keys(LINKS).forEach(function (id) {
      var a = LINKS[id][0], b = LINKS[id][1]; if (!on[a] || !on[b]) return;
      if (HOST[id] && plug.indexOf(HOST[id]) < 0) return;
      L[id] = D.Connect(O[a], O[b], { id: id, heads: 'both', variant: hot[id] ? 'solid' : 'dashed' }); links += L[id].svg;
    });
    if (on.gate && on.chat) { L.cg = D.Connect(O.chat, O.gate, { id: 'cg', variant: 'dashed' }); gateLink = L.cg.svg; }
    var ports = []; ['chat', 'ide', 'mate'].forEach(function (k, i) { if (plug.indexOf(k) >= 0) ports.push(i); });
    var ents = '';
    if (on.api) ents += D.Server({ x: O.api.x, y: O.api.y, units: 2, mat: 'blue', highlight: hi.api });
    if (on.mate) ents += D.Person({ x: O.mate.x, y: O.mate.y, role: 'bot', face: 'right', highlight: hi.mate });
    if (on.bad) ents += D.Socket({ x: O.bad.x, y: O.bad.y, ports: 2, plugged: [{ i: 0, mat: 'orange' }], highlight: hi.bad, enter: enter('bad') });
    if (on.gate) ents += D.Gate({ x: O.gate.x, y: O.gate.y, state: v('gate') || 'closed', highlight: hi.gate }) + gateLink;
    if (on.srv) ents += D.Socket({ x: O.srv.x, y: O.srv.y, ports: 4, plugged: ports, highlight: hi.srv, enter: enter('srv') });
    if (on.chat) ents += D.Device({ x: O.chat.x, y: O.chat.y, highlight: hi.chat });
    if (on.llm) ents += D.Model({ x: O.llm.x, y: O.llm.y, mat: v('llmMat') || 'blue', highlight: hi.llm, glow: hi.llm });
    if (on.ide) ents += D.App({ x: O.ide.x, y: O.ide.y, highlight: hi.ide });
    if (on.user) ents += D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var over = '';
    Object.keys(NAMES).forEach(function (k) {
      if (!on[k]) return;
      var o = O[k], text = k === 'srv' && st.srvName ? st.srvName : NAMES[k];
      over += P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : (k === 'bad' ? 'danger' : 'plain') });
    });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY_AT[bb[0]];
      over += D.Say({ x: at2[0], y: at2[1], text: bb[2], tone: bb[3] || (bb[0] === 'user' ? 'ask' : 'bot'), tail: 'bl', max: 150, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An MCP setup on an isometric floor: an MCP server drawn as a power strip wraps the bill-pay API; a chat app with its model, an IDE and the agent of a teammate plug into it; a server from a stranger waits behind a consent gate.' };
  };
})();
