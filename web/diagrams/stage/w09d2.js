/* w09d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d2 · Build an MCP server: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w09d2.tour.json). The MCP server (a power strip, as in w09d1) is in the middle. Sam -(-U)-> Claude Desktop -(V)-> Server
   -(U)-> Bill tools, and Server -(-U)-> Fee policy. One place between Sam and the server changes with the step: the schemas, the
   tutorial, the user setting, the test, the host log, the agent of a teammate. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place for a bubble, [x, y, wrap width, tail]. A note stands under the name of its object (phone: above a form, because the tools are under it).
  var laptop = function (x, y) { return { x: x, y: y, a: 48, t: 9 }; };
  var FORM = {
    wide: { viewBox: [-258, -196, 492, 352], edge: [-252, 228],
      O: { srv: G.socket(42, -35, 4), sam: G.person(-210, -35), host: laptop(-84, -98), tools: G.tool(168, 28), policy: G.docs(168, -98), side: [-84, 28] },
      ask: [-182, -124, 130, 'bl'], bot: [12, -160, 170, 'bl'], mate: [-177, 82, 110, 'tr'] },
    phone: { viewBox: [-180, -222, 360, 380], edge: [-174, 174],
      O: { srv: G.socket(0, -14, 4), sam: G.person(0, -138), host: laptop(-124, -76), tools: G.tool(124, 48), policy: G.docs(-124, 48), side: [124, -76] },
      ask: [92, -186, 130, 'bl'], bot: [-104, -168, 120, 'bl'], mate: [106, -158, 120, 'br'] }
  };
  var STEPS = ['A function becomes a tool', 'An old import fails', 'The launcher picks the user', 'Test the server alone', 'A host needs full paths', 'An id is no password']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['ft'], ['hs', 'st'], ['ss', 'st']], [['ms', 'ss'], ['ss'], ['hs', 'st']], [['hs', 'st'], ['st', 'hs'], ['ms', 'ss']],
    [['ms'], ['ms', 'ss', 'st'], ['ms', 'ss', 'st']], [['hs'], ['ss', 'ms'], ['mh', 'hs', 'st']], [['ss'], ['ss', 'st'], ['st', 'ss']]];
  var HI = [[['form'], ['srv'], ['side']], [['side'], ['srv'], ['srv']], [['host'], ['tools'], ['side']], [['srv'], ['side'], ['side']], [['host'], ['side'], ['srv']], [['side'], ['side'], ['tools']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = Object.assign({}, F.O), hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var before = s === 0 && b === 0, x = O.side[0], y = O.side[1], lens = s === 3 && at(2), mate = s === 5, alone = s === 3;
    var form = s === 0 || s === 3 && !lens;
    O.side = before ? null : form ? G.form(x, y) : s === 1 ? G.docs(x, y) : s === 2 ? G.key(x, y) : lens ? G.lens(x, y) : s === 4 ? G.ledger(x, y) : G.person(x, y);
    if (s === 0 && b === 1) O.side = null;
    if (before) { O.form = G.form(O.srv.x, O.srv.y); O.srv = null; O.policy = null; }
    var N = { srv: 'MCP server', sam: 'Sam', host: 'Claude Desktop', tools: 'Bill tools', policy: 'Fee policy', form: 'Schemas',
      side: ['Schemas', 'Old tutorial', 'User setting', lens ? 'Inspector' : 'Check script', 'Host log', 'Teammate'][s] };
    var cut = s === 4 && b < 2 || s === 1 && b < 2;
    var link = function (id, a, z, heads, kind) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: kind || (HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed') }).svg : ''; };
    var links = link('mh', 'sam', 'host') + (alone ? '' : link('hs', 'host', 'srv', cut ? 'end' : 'both', cut ? 'cut' : null)) + link('st', 'srv', 'tools') + link('sp', 'srv', 'policy') + link('ft', 'form', 'tools', 'end') +
      (s === 0 ? link('ss', 'srv', 'side', 'end') : s === 4 ? link('ss', 'srv', 'side', 'end') + link('ms', 'side', 'sam', 'end') : link('ss', 'side', 'srv', s === 1 || s === 2 ? 'end' : 'both') + (mate ? '' : link('ms', 'sam', 'side', 'end')));
    var o = O.side, rows = ['name', 'text', 'type'].map(function (r) { return { label: r, mark: s === 0 && !before ? 'ok' : null }; });
    var side = !o ? '' : s === 0 ? D.Form({ x: o.x, y: o.y, title: 'schema', rows: rows, highlight: hi.side, enter: now(2) })
      : s === 1 ? D.Docs({ x: o.x, y: o.y, highlight: hi.side }) : s === 2 ? D.Key({ x: o.x, y: o.y, highlight: hi.side })
      : lens ? D.Lens({ x: o.x, y: o.y, enter: true })
      : s === 3 ? D.Form({ x: o.x, y: o.y, title: 'check', rows: ['list', 'call', 'error'].map(function (r) { return { label: r, mark: at(1) ? 'ok' : null }; }), highlight: hi.side })
      : s === 4 ? D.Ledger({ x: o.x, y: o.y, rows: 5, highlight: hi.side })
      : D.Person({ x: o.x, y: o.y, role: 'engineer', hair: '#241D1B', shirt: '#6484B4', skin: 'mid', face: phone ? 'left' : 'right', highlight: hi.side, enter: now(0) });
    var ents = '<g transform="translate(' + O.host.x + ' ' + O.host.y + ') scale(.58)">' + D.Device({ x: 0, y: 0, highlight: hi.host, dim: alone }) + '</g>' +
      (O.policy ? D.Docs({ x: O.policy.x, y: O.policy.y, count: null }) : '') +
      D.Person({ x: O.sam.x, y: O.sam.y, role: 'engineer', beard: true, hair: '#4A3325', shirt: '#6F8F6B', skin: 'light', face: 'right', highlight: hi.sam }) +
      (before ? D.Form({ x: O.form.x, y: O.form.y, title: 'schema', rows: rows, highlight: true }) : D.Socket({ x: O.srv.x, y: O.srv.y, ports: 4, plugged: [0, 2].concat(alone || cut ? [] : [1], o ? [3] : []), on: !(s === 1 && b < 1), highlight: hi.srv, enter: s === 0 && now(1) })) +
      side + D.Tool({ x: O.tools.x, y: O.tools.y, highlight: hi.tools });
    var over = Object.keys(N).map(function (k) { return O[k] ? P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }) : ''; }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.edge[0] + w, Math.min(O[k].x, F.edge[1] - w)), y: phone && k === 'side' && form ? O.side.y - 32 : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    // a dot runs along each link of the list, one after the other: 'id' forward, '-id' back
    var run = function (list) { list.forEach(function (x, i) { var back = x[0][0] === '-', id = back ? x[0].slice(1) : x[0]; pk += K({ id: 'p' + i, kind: x[1] }); anims.push([id, 'p' + i, { duration: 850, delay: 850 * i, back: back }]); }); };
    if (s === 0) {
      if (before) over += note('form', 'three, by hand', 'danger', 0);
      if (at(1)) over += note('srv', 'wraps his functions', 'violet', 1);
      if (at(2)) over += note('side', 'from the SDK', 'mint', 2);
      if (now(0)) run([['ft', 'msg']]);
      if (now(1)) run([['hs', 'mine'], ['st', 'mine']]);
      if (now(2)) run([['-st', 'msg'], ['ss', 'msg']]);
    }
    if (s === 1) {
      over += note('side', 'import FastMCP', 'danger', 0);
      over += b < 1 ? note('srv', 'module not found', 'danger', 0) : note('srv', at(2) ? 'starts again' : 'import MCPServer', 'mint', b);
      if (now(0)) run([['ms', 'msg'], ['ss', 'poison']]);
      if (now(1)) run([['ss', 'msg']]);
      if (now(2)) run([['hs', 'mine'], ['st', 'mine']]);
    }
    if (s === 2) {
      over += say(F.bot, 'Pay the bill BILL-2001.', 'bot', 0);
      if (at(1)) over += note('tools', 'no: not his bill', 'danger', 1);
      if (at(2)) over += note('side', 'user = u-100', 'mint', 2);
      if (now(0)) run([['hs', 'mine'], ['st', 'mine']]);
      if (now(1)) run([['-st', 'poison'], ['-hs', 'msg']]);
      if (now(2)) run([['ms', 'msg'], ['ss', 'msg']]);
    }
    if (s === 3) {
      over += note('host', 'not yet', 'sand', 0);
      if (at(1)) over += note('side', at(2) ? 'call a tool by hand' : 'list, call, error', at(2) ? 'violet' : 'mint', b);
      if (at(1)) run([['ms', 'msg'], ['ss', 'mine'], ['st', 'mine'], ['-st', 'msg'], ['-ss', 'msg']]);
    }
    if (s === 4) {
      over += note('host', b < 2 ? 'a short path' : 'full paths', b < 2 ? 'danger' : 'mint', b < 2 ? 0 : 2);
      if (at(1)) over += b < 2 ? note('side', 'no such file', 'danger', 1) : note('side', 'the tool ran', 'mint', 2);
      if (at(2)) over += say(F.ask, 'What do I owe?', 'ask', 2) + say(F.bot, '$84.20', 'good', 2);
      if (now(1)) run([['ss', 'poison'], ['ms', 'msg']]);
      if (now(2)) run([['mh', 'req'], ['hs', 'mine'], ['st', 'mine'], ['-st', 'msg'], ['-hs', 'msg'], ['-mh', 'back']]);
    }
    if (mate) {
      over += note('side', 'over HTTP', 'violet', 0);
      if (at(1)) over += say(F.mate, 'Show PAY-0042.', 'ask', 1);
      if (at(2)) over += note('tools', 'not your payment', 'danger', 2);
      if (now(0)) run([['ss', 'mine'], ['-ss', 'msg']]);
      if (now(1)) run([['ss', 'mine'], ['st', 'mine']]);
      if (now(2)) run([['-st', 'poison'], ['-ss', 'poison']]);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Sam wrote three schemas by hand. An MCP server now wraps his bill tools, and the SDK writes the schemas.', 'An old tutorial imports FastMCP, and the server does not start. With the new name MCPServer, it starts.', 'The model in Claude Desktop asks for a bill of another user. The tool says no. A setting of the launcher, not the model, says who the user is.', 'Sam tests the server without the chat app: first with a check script, and then with the Inspector.', 'Claude Desktop cannot start the server with a short path. The host log shows the reason, and full paths repair it.', 'A teammate asks the same server for a payment of Sam. The tool checks who asks, and it says no.'][s] };
  }
  window.LESSON_STAGE = { id: 'w09d2', title: 'Build an MCP server', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['request', '#b79ce6'], ['result', '#efb041', 1], ['error', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.652, "beats": [{"t": 0.5, "d": 3.701, "text": "Sam has three bill tools, and he wrote each schema by hand."}, {"t": 4.951, "d": 3.056, "text": "Now an MCP server wraps his functions."}, {"t": 8.757, "d": 3.595, "text": "The name, the docstring and the type hints become the tool."}], "rule": ["insight", "Key idea", "The model sees only the text that you write. A vague docstring makes a vague tool."]}, {"dur": 16.821, "beats": [{"t": 0.5, "d": 4.883, "text": "Sam copies a tutorial from 2025, and its first import fails."}, {"t": 6.133, "d": 4.163, "text": "The class has a new name now: MCPServer."}, {"t": 11.046, "d": 4.476, "text": "One new import line repairs the server, and the decorators stay the same."}], "rule": ["tip", "Tip", "Pin the version that you tested, so the next big change cannot surprise you."]}, {"dur": 14.724, "beats": [{"t": 0.5, "d": 3.059, "text": "The model asks for a bill that belongs to another user."}, {"t": 4.309, "d": 3.967, "text": "The tool says no, with a clear message, so the model can repair its call."}, {"t": 9.026, "d": 4.398, "text": "The launcher set the user at the start, and the model cannot change it."}], "rule": ["warn", "Rule", "The launcher or the token sets the user. The model never does."]}, {"dur": 13.322, "beats": [{"t": 0.5, "d": 3.888, "text": "Sam tests the server alone, before a chat app starts it."}, {"t": 5.138, "d": 2.842, "text": "A small script lists the tools and calls one."}, {"t": 8.729, "d": 3.293, "text": "With the Inspector, he can also call each tool by hand."}], "rule": ["tip", "Start here", "A chat app shows only that the connection failed. A test shows why."]}, {"dur": 15.832, "beats": [{"t": 0.5, "d": 4.579, "text": "Then Claude Desktop starts the server, but it does not know the folder of Sam."}, {"t": 5.829, "d": 4.08, "text": "So the short path fails, and the host log shows the reason."}, {"t": 10.659, "d": 3.873, "text": "With full paths, the server starts, and Sam gets his bill."}], "rule": ["warn", "The trap", "Run the exact start command from another folder first."]}, {"dur": 14.645, "beats": [{"t": 0.5, "d": 3.946, "text": "A teammate uses the same server from another laptop, over HTTP."}, {"t": 5.196, "d": 2.799, "text": "The teammate knows the number of a payment that Sam made."}, {"t": 8.745, "d": 4.6, "text": "The tool also checks who asks, so the number alone opens nothing."}], "rule": ["next", "Rule", "An id says which payment. The user says who asks. Check both on every call."]}]} };
  window.LESSON_STAGE = keep;
})();
