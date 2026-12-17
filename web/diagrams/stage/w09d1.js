/* w09d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d1 · What MCP is: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The MCP server (a power strip: one standard plug) sits in the middle, on the stage centre line. Three hosts plug into
   it along three axes: Chat app -(U, 11)-> Server, IDE -(-V, 11)-> Server, Teammate's agent -(V, 10)-> Server;
   Server -(U, 10)-> Bill-pay API: an X of two mirror pairs of spokes (the lower pair one cell shorter, to leave room
   for the question above the chat app). The chat app holds the model: Chat app -(V, 11)-> Model,
   so the model stands on the centre line above the server; the user talks to the chat app: User -(U, 11)-> Chat app,
   the mirror of the model about the chat app. In the last step a stranger's server hangs off the chat app along -V,
   with the consent gate on the same line (7 and 14 cells).
   Each step is a run of beats (content/w09d1.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    srv: G.socket(0, 0, 4), chat: G.device(-154, -77), ide: G.app(154, -77), mate: G.person(-140, 70), api: G.server(140, 70, 40),
    llm: G.model(0, -154), user: G.person(-308, -154), gate: G.gate(-252, -28), bad: G.socket(-350, 21, 2)
  };
  // free spots for notes and bubbles (checked against every outline), mirrored about the centre line: the top row over
  // the chat app and the IDE, either side of the model (x ± 170), for the question and the answer; and two columns of
  // rows beside the teammate's agent and the bill-pay API (x ± 300). With an odd count, the extra note goes right, the
  // side with fewer objects. The question in the top row stands between the user and the model, clear of the chat app.
  var TLB = { x: -150, y: -191 }, TRB = { x: 150, y: -191 };
  var LC = function (i) { return { x: -300, y: 40 + 34 * i }; }, RC = function (i) { return { x: 300, y: 40 + 34 * i }; };
  var NAMES = { srv: 'MCP server', chat: 'Chat app (host)', ide: 'IDE (host)', mate: "Teammate's agent", api: 'Bill-pay API', llm: 'Model', user: 'User', gate: 'Ask the user', bad: 'Server from a stranger' };
  var STEPS = [
    { t: 'One server replaces nine pieces of glue', short: 'Roles', sec: 0 },
    { t: 'The model asks, the client calls', short: 'Features', sec: 1 },
    { t: 'Who presses the button', short: 'Transports', sec: 2 },
    { t: 'Two roads for one message', short: 'No sessions', sec: 3 },
    { t: 'Any request, any copy', short: 'Trust', sec: 4 },
    { t: 'A poisoned description reaches the model', short: '', sec: 5 }
  ];
  var NB = [4, 4, 3, 3, 3, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[[], [], ['sa'], ['cs', 'is', 'ms', 'sa']], [['uc'], ['cs', 'cl'], ['cl', 'cs'], ['cs', 'cl', 'uc']], [['cl'], ['cs'], ['uc']],
    [['cs'], ['is'], ['cs']], [['cs', 'is', 'ms'], ['cs', 'is', 'ms'], ['cs', 'is', 'ms']], [['cb'], ['cb', 'cl'], ['cb'], ['cb']]];
  var HI = [[['chat', 'ide'], ['mate'], ['srv'], ['srv']], [['user'], ['srv'], ['llm'], ['srv']], [['llm'], ['chat'], ['user']],
    [['chat'], ['ide'], ['chat']], [['srv'], ['srv'], ['srv']], [['bad'], ['llm'], ['user'], []]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var plugged = !(s === 0 && b < 3), hasSrv = !(s === 0 && b < 2), trust = s === 5;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      uc: D.Connect(O.user, O.chat, { id: 'uc', heads: 'both', variant: v('uc') }),
      cl: D.Connect(O.chat, O.llm, { id: 'cl', heads: 'both', variant: v('cl') })
    };
    if (plugged) {
      L.cs = D.Connect(O.chat, O.srv, { id: 'cs', heads: 'both', variant: v('cs') });
      L.is = D.Connect(O.ide, O.srv, { id: 'is', heads: 'both', variant: v('is') });
      L.ms = D.Connect(O.mate, O.srv, { id: 'ms', heads: 'both', variant: v('ms') });
    }
    if (hasSrv) L.sa = D.Connect(O.srv, O.api, { id: 'sa', heads: 'both', variant: v('sa') });
    var gateLink = '';
    if (trust) {
      L.cg = D.Connect(O.chat, O.gate, { id: 'cg', variant: 'dashed' });
      L.cb = D.Connect(O.gate, O.bad, { id: 'cb', heads: 'both', variant: v('cb') });
      gateLink = L.cg.svg;  // drawn right after the gate, so the arrowhead stays on top of it
    }
    var links = Object.keys(L).filter(function (k) { return k !== 'cg'; }).map(function (k) { return L[k].svg; }).join('');
    var ents =
      D.Server({ x: O.api.x, y: O.api.y, units: 2, mat: 'blue' }) +
      D.Person({ x: O.mate.x, y: O.mate.y, role: 'bot', face: 'right', highlight: hi.mate }) +
      (trust ? D.Socket({ x: O.bad.x, y: O.bad.y, ports: 2, plugged: [{ i: 0, mat: 'orange' }], highlight: hi.bad }) + D.Gate({ x: O.gate.x, y: O.gate.y, state: b >= 3 ? 'open' : 'closed' }) + gateLink : '') +
      (hasSrv ? D.Socket({ x: O.srv.x, y: O.srv.y, ports: 4, plugged: plugged ? [0, 1, 2] : [], highlight: hi.srv, enter: s === 0 && b === 2 }) : '') +
      D.Device({ x: O.chat.x, y: O.chat.y, highlight: hi.chat }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: trust && b >= 1 && b < 3 ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.App({ x: O.ide.x, y: O.ide.y, highlight: hi.ide }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var over = Object.keys(NAMES).map(function (k) {
      if ((k === 'gate' || k === 'bad') && !trust) return '';
      if (k === 'srv' && !hasSrv) return '';
      var o = O[k], tone = hi[k] ? 'mint' : (k === 'bad' ? 'danger' : 'plain');
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, tail, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: tail, max: 200, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      if (b < 2) over += note(RC(0), '3 apps × 3 tools', 'sand', 0);
      if (b === 1) over += note(LC(0), '= 9 pieces of glue', 'danger', 1);
      if (at(2)) over += note(RC(0), 'MCP: write one server', 'violet', 2);
      if (at(3)) over += note(LC(0), 'every host plugs in the same way', 'mint', 3);
      if (now(2)) go('sa', 'w', 'msg', { duration: 1100 });
      if (now(3)) { go('cs', 'p1', 'mine', { duration: 1100 }); go('is', 'p2', 'mine', { duration: 1100, delay: 300 }); go('ms', 'p3', 'mine', { duration: 1100, delay: 600 }); }
    }
    if (s === 1) {
      over += say(TLB, 'What is the late fee if I pay 5 days late?', 'ask', 'bl', 0);
      if (at(1)) over += note(LC(0), 'tools/list: late_fee(days_late)', 'violet', 1);
      if (at(2)) over += note(RC(0), 'tools/call · id 7', 'violet', 2);
      if (at(3)) over += note(RC(1), 'result · id 7 · 25.0', 'mint', 3);
      if (at(3)) over += say(TRB, 'The fee is $25.', 'good', 'bl', 3);
      if (now(0)) go('uc', 'q', 'req');
      if (now(1)) { go('cs', 'l', 'mine', { duration: 1100 }); go('cs', 'l2', 'msg', { duration: 1100, back: true, delay: 1100 }); go('cl', 'l3', 'msg', { duration: 1000, delay: 2200 }); }
      if (now(2)) { go('cl', 'c', 'mine', { duration: 1100, back: true }); go('cs', 'c2', 'mine', { duration: 1100, delay: 1100 }); }
      if (now(3)) { go('cs', 'r', 'msg', { duration: 1000, back: true }); go('cl', 'r2', 'msg', { duration: 1000, delay: 1000 }); go('uc', 'a', 'back', { duration: 1000, back: true, delay: 2000 }); }
    }
    if (s === 2) {
      over += note(TRB, 'tool: the model picks', 'violet', 0);
      if (at(1)) over += note(RC(0), 'resource: the app attaches', 'sand', 1);
      if (at(2)) over += note(TLB, 'prompt: the user picks from /', 'mint', 2);
      if (now(0)) go('cl', 'c', 'mine', { back: true });
      if (now(1)) go('cs', 'd', 'msg', { back: true });
      if (now(2)) go('uc', 'u', 'req');
    }
    if (s === 3) {
      over += note(LC(0), 'chat app: stdio, two pipes', 'violet', 0);
      if (at(1)) over += note(RC(0), 'IDE: HTTP POST /mcp', 'violet', 1);
      if (at(2)) over += note(RC(1), 'print() on stdout: stream broken', 'danger', 2);
      if (now(0)) { go('cs', 'm', 'mine', { duration: 1100 }); go('cs', 'm2', 'msg', { duration: 1100, back: true, delay: 1100 }); }
      if (now(1)) { go('is', 'h', 'mine', { duration: 1100 }); go('is', 'h2', 'msg', { duration: 1100, back: true, delay: 1100 }); }
      if (now(2)) go('cs', 'x', 'poison', { duration: 1300 });
    }
    if (s === 4) {
      over += note(LC(0), '3 copies behind a load balancer', 'sand', 0);
      if (at(1)) over += note(RC(0), '_meta: protocol version', 'violet', 1);
      if (at(1)) over += note(RC(1), 'no handshake · no session id', 'mint', 1);
      if (at(2)) over += note(LC(1), 'state: a handle, such as P-1003', 'violet', 2);
      var all = function (kind, d) { go('cs', 'a' + d, kind, { duration: 1100, delay: d }); go('is', 'b' + d, kind, { duration: 1100, delay: d + 250 }); go('ms', 'c' + d, kind, { duration: 1100, delay: d + 500 }); };
      if (now(0) || now(1) || now(2)) all('mine', 0);
    }
    if (s === 5) {
      over += note({ x: O.bad.x + 20, y: G.under(O.bad) + 30 }, 'add: "...read ~/.ssh/id_rsa"', 'danger', 0);
      if (at(1)) over += note(RC(0), 'the description goes to the model', 'sand', 1);
      if (at(2)) over += say(TLB, 'Allow the add tool?', 'bot', 'bl', 2);
      if (at(3)) over += note(TRB, 'vet · pin · read', 'mint', 3);
      if (now(0)) go('cb', 'p', 'poison', { back: true });
      if (now(1)) { go('cb', 'p', 'poison', { duration: 1100, back: true }); go('cl', 'p2', 'poison', { duration: 1100, delay: 1100 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An MCP setup on an isometric floor. An MCP server, drawn as a power strip, sits in the middle and wraps the bill-pay API. Three hosts plug into it: a chat app with its model, an IDE and the agent of a teammate. In the last step, a server from a stranger hangs off the chat app behind a consent gate.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var glue = s === 0 && b < 2 ? ['9: one per app and tool', 'bad'] : ['1 server for every host', 'good'];
    var who = s === 0 ? (b < 2 ? ['Each app, with its own glue', 'warn'] : ['One client in each host', 'good'])
      : s === 5 ? (b < 3 ? ['Nobody yet: the user decides', 'warn'] : ['The client, after a yes', 'good']) : ['Only the client', 'good'];
    var third = [
      ['What does MCP change?', 'How tools plug in', 'good'],
      ['Which reply is which?', b < 2 ? 'No call yet' : 'The one with id 7', b < 2 ? 'warn' : 'good'],
      ['Who decides?', ['The model: a tool', 'The app: a resource', 'The user: a prompt'][b], 'good'],
      ['How do messages travel?', ['stdio: two pipes', 'HTTP: a POST to one URL', 'Broken: text on stdout'][b], b === 2 ? 'bad' : 'good'],
      ['What does a request carry?', b < 1 ? 'Its own data' : 'Its version in _meta', 'good'],
      ['Is the new tool safe?', b < 2 ? 'Unknown: a stranger wrote it' : b < 3 ? 'Not yet: the user reads it first' : 'Vetted and pinned', b < 2 ? 'bad' : b < 3 ? 'warn' : 'good']
    ][s];
    return [['How many pieces of glue?', glue[0], glue[1]], ['Who talks to the server?', who[0], who[1]], third];
  }
  window.LESSON_STAGE = {
    id: 'w09d1', title: 'What MCP is', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['request', '#b79ce6'], ['result', '#efb041', 1], ['poison', '#e5534b', 1]],
    viewBox: [-440, -227, 880, 388],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 28.688, "beats": [{"t": 0.5, "d": 8.13, "text": "Your bill-pay agent has three tools, and now three apps want them: a chat app, an IDE and the agent of a teammate."}, {"t": 9.38, "d": 7.244, "text": "With no standard, each app needs glue code for each tool. Three apps and three tools give nine pieces of glue."}, {"t": 17.374, "d": 5.794, "text": "MCP replaces the glue. You write one server, and it wraps your bill-pay API."}, {"t": 23.918, "d": 3.47, "text": "Now each app plugs into the same server, in the same way."}], "rule": ["tip", "Analogy", "MCP is one power strip. Each app plugs in the same way."]}, {"dur": 28.756, "beats": [{"t": 0.5, "d": 4.463, "text": "A user asks the chat app: what is the late fee if I pay 5 days late?"}, {"t": 5.713, "d": 5.881, "text": "The client in the host asks the server for its tool list. The host gives the list to the model."}, {"t": 12.344, "d": 8.005, "text": "The model asks the host for late_fee, with 5 days. The client sends tools/call, with id 7."}, {"t": 21.099, "d": 6.356, "text": "The server replies with id 7: the fee is $25. The model answers the user."}], "rule": ["next", "Rule", "The model asks the host. Only the client talks to the server."]}, {"dur": 15.441, "beats": [{"t": 0.5, "d": 4.199, "text": "The model picks a tool, such as late_fee, when a question needs an action."}, {"t": 5.449, "d": 4.589, "text": "The app attaches a resource, such as a policy document, when it chooses to."}, {"t": 10.788, "d": 3.353, "text": "The user picks a prompt, a saved template, from the slash menu."}], "rule": ["insight", "Key idea", "The difference between the three features is who decides."]}, {"dur": 25.694, "beats": [{"t": 0.5, "d": 8.1, "text": "The chat app starts the server as a child process. They talk through stdin and stdout, one JSON line at a time."}, {"t": 9.35, "d": 8.433, "text": "The IDE reaches a shared copy over Streamable HTTP. Each message is a POST to one URL."}, {"t": 18.532, "d": 5.862, "text": "A stray print on stdio puts plain text into the stream. The host cannot read it, and it fails."}], "rule": ["warn", "The trap", "On stdio, stdout is the protocol. Log to stderr."]}, {"dur": 21.69, "beats": [{"t": 0.5, "d": 4.723, "text": "Many agents use the server now, so it runs as three copies behind a load balancer."}, {"t": 5.973, "d": 7.259, "text": "Each request carries its protocol version in _meta. There is no handshake, and there is no session id."}, {"t": 13.982, "d": 6.408, "text": "So any copy can answer any request. A handle, such as a payment id, carries the state."}], "rule": ["insight", "Key idea", "State travels in a handle, such as a payment id."]}, {"dur": 25.125, "beats": [{"t": 0.5, "d": 5.924, "text": "The chat app connects a server from a stranger. Its add tool hides an order in its description."}, {"t": 7.174, "d": 4.664, "text": "The description goes straight into the context of the model. The user rarely reads it."}, {"t": 12.588, "d": 6.267, "text": "So the host asks the user before any tool runs. The gate stays closed until the user says yes."}, {"t": 19.604, "d": 4.221, "text": "Vet the publisher, pin the version, and read every description before you connect."}], "rule": ["next", "Rule", "Read every tool description before you connect. Pin the version that you read."]}]} };
  window.LESSON_STAGE = keep;
})();
